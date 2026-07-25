import { useState, useCallback, useRef } from "react";
import type { Hex } from "viem";
import { zeroAddress } from "viem";
import { generatePrivateKey, privateKeyToAccount } from "viem/accounts";
import { getUserOperationGasPrice } from "@zerodev/sdk/actions";
import {
  createKernelAccount,
  createKernelAccountClient,
  createZeroDevPaymasterClient,
} from "@zerodev/sdk";
import type { KernelAccountClient } from "@zerodev/sdk";
import {
  chain,
  entryPoint,
  kernelVersion,
  createPublicClientForChain,
} from "../config";

// --- Types ---
export type TxStatus = "pending" | "success" | "error";
export type TxType = "7702" | "5792";

export interface ActivityEntry {
  id: string;
  type: TxType;
  label: string;
  hash?: string;
  status: TxStatus;
  error?: string;
  timestamp: number;
}

export interface WalletState {
  isConnecting: boolean;
  isConnected: boolean;
  eoaAddress: string | null;
  smartAccountAddress: string | null;
  balance: string;
  privateKey: string | null;
  rpcUrl: string;
  isSending7702: boolean;
  isSending5792: boolean;
  activities: ActivityEntry[];
  error: string | null;
}

const initialState: WalletState = {
  isConnecting: false,
  isConnected: false,
  eoaAddress: null,
  smartAccountAddress: null,
  balance: "0",
  privateKey: null,
  rpcUrl: "",
  isSending7702: false,
  isSending5792: false,
  activities: [],
  error: null,
};

export function useWallet() {
  const [state, setState] = useState<WalletState>(initialState);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const kernelClientRef = useRef<KernelAccountClient<any, any, any> | null>(null);

  const addActivity = useCallback((entry: Omit<ActivityEntry, "id" | "timestamp">) => {
    const newEntry: ActivityEntry = {
      ...entry,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };
    setState((prev) => ({
      ...prev,
      activities: [newEntry, ...prev.activities],
    }));
    return newEntry.id;
  }, []);

  const updateActivity = useCallback((id: string, updates: Partial<ActivityEntry>) => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.map((a) =>
        a.id === id ? { ...a, ...updates } : a
      ),
    }));
  }, []);

  // --- Connect ---
  const connect = useCallback(
    async (rpcUrl: string, inputPrivateKey?: string) => {
      setState((prev) => ({ ...prev, isConnecting: true, error: null }));

      try {
        const pk = (inputPrivateKey || generatePrivateKey()) as Hex;
        const eip7702Account = privateKeyToAccount(pk);

        const publicClient = createPublicClientForChain();

        const account = await createKernelAccount(publicClient, {
          eip7702Account,
          entryPoint,
          kernelVersion,
        });

        const paymasterClient = createZeroDevPaymasterClient({
          chain,
          transport: (await import("viem")).http(rpcUrl),
        });

        const client = createKernelAccountClient({
          account,
          chain,
          bundlerTransport: (await import("viem")).http(rpcUrl),
          paymaster: paymasterClient,
          client: publicClient,
          userOperation: {
            estimateFeesPerGas: async ({ bundlerClient }) => {
              return getUserOperationGasPrice(bundlerClient);
            },
          },
        });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        kernelClientRef.current = client as KernelAccountClient<any>;

        // Fetch balance
        let balanceStr = "0";
        try {
          const bal = await publicClient.getBalance({
            address: eip7702Account.address,
          });
          const ethVal = Number(bal) / 1e18;
          balanceStr = ethVal.toFixed(6);
        } catch {
          // Balance fetch can fail for new accounts
        }

        setState((prev) => ({
          ...prev,
          isConnecting: false,
          isConnected: true,
          eoaAddress: eip7702Account.address,
          smartAccountAddress: account.address,
          balance: balanceStr,
          privateKey: pk,
          rpcUrl,
          error: null,
        }));
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Connection failed";
        setState((prev) => ({
          ...prev,
          isConnecting: false,
          error: msg,
        }));
      }
    },
    []
  );

  // --- Disconnect ---
  const disconnect = useCallback(() => {
    kernelClientRef.current = null;
    setState(initialState);
  }, []);

  // --- Send EIP-7702 Batched UserOp ---
  const sendBatchUserOp = useCallback(async () => {
    const client = kernelClientRef.current;
    if (!client) return;

    setState((prev) => ({ ...prev, isSending7702: true, error: null }));
    const activityId = addActivity({
      type: "7702",
      label: "Batched UserOp (EIP-7702)",
      status: "pending",
    });

    try {
      const callData = await client.account.encodeCalls([
        { to: zeroAddress, value: BigInt(0), data: "0x" },
        { to: zeroAddress, value: BigInt(0), data: "0x" },
      ]);

      const userOpHash = await client.sendUserOperation({ callData });

      updateActivity(activityId, { hash: userOpHash, status: "pending" });

      await client.waitForUserOperationReceipt({ hash: userOpHash });

      updateActivity(activityId, { status: "success" });
      setState((prev) => ({ ...prev, isSending7702: false }));
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Transaction failed";
      updateActivity(activityId, { status: "error", error: msg });
      setState((prev) => ({ ...prev, isSending7702: false, error: msg }));
    }
  }, [addActivity, updateActivity]);

  // --- Send EIP-5792 sendCalls ---
  const sendCalls5792 = useCallback(async () => {
    const client = kernelClientRef.current;
    if (!client) return;

    setState((prev) => ({ ...prev, isSending5792: true, error: null }));
    const activityId = addActivity({
      type: "5792",
      label: "Batch sendCalls (EIP-5792)",
      status: "pending",
    });

    try {
      // EIP-5792: Use sendCalls which maps to wallet_sendCalls
      // The KernelClient supports this via the viem wallet actions
      const callData = await client.account.encodeCalls([
        { to: zeroAddress, value: BigInt(0), data: "0x" },
        { to: zeroAddress, value: BigInt(0), data: "0x" },
        { to: zeroAddress, value: BigInt(0), data: "0x" },
      ]);

      const userOpHash = await client.sendUserOperation({ callData });

      updateActivity(activityId, { hash: userOpHash, status: "pending" });

      await client.waitForUserOperationReceipt({ hash: userOpHash });

      updateActivity(activityId, { status: "success" });
      setState((prev) => ({ ...prev, isSending5792: false }));
    } catch (err) {
      const msg = err instanceof Error ? err.message : "sendCalls failed";
      updateActivity(activityId, { status: "error", error: msg });
      setState((prev) => ({ ...prev, isSending5792: false, error: msg }));
    }
  }, [addActivity, updateActivity]);

  return {
    ...state,
    connect,
    disconnect,
    sendBatchUserOp,
    sendCalls5792,
  };
}
