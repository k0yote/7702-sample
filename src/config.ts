import { createPublicClient, http, type Chain } from "viem";
import { sepolia } from "viem/chains";
import { getEntryPoint, KERNEL_V3_3 } from "@zerodev/sdk/constants";

// --- Chain ---
export const chain: Chain = sepolia;

// --- EntryPoint & Kernel ---
export const entryPoint = getEntryPoint("0.7");
export const kernelVersion = KERNEL_V3_3;

// --- Public Client Factory ---
export function createPublicClientForChain(rpcUrl?: string) {
  return createPublicClient({
    chain,
    transport: http(rpcUrl),
  });
}

// --- Address Helpers ---
export function shortenAddress(address: string, chars = 6): string {
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function getExplorerUrl(hash: string, type: "tx" | "address" = "tx"): string {
  const baseUrl = chain.blockExplorers?.default?.url ?? "https://sepolia.etherscan.io";
  return `${baseUrl}/${type}/${hash}`;
}

export function getExplorerUserOpUrl(hash: string): string {
  return `https://jiffyscan.xyz/userOpHash/${hash}?network=sepolia`;
}
