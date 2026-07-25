import { useState } from "react";
import { shortenAddress } from "../config";

interface AccountCardProps {
  eoaAddress: string;
  smartAccountAddress: string;
  balance: string;
}

export function AccountCard({
  eoaAddress,
  smartAccountAddress,
  balance,
}: AccountCardProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API might not be available
    }
  };

  return (
    <div className="account-card">
      <div className="account-card__avatar">⬡</div>

      <div className="account-card__balance">{balance} ETH</div>
      <div className="account-card__balance-label">Sepolia Testnet</div>

      <div className="address-display" style={{ marginBottom: "8px" }}>
        <div>
          <div
            style={{
              fontSize: "0.6875rem",
              color: "var(--color-text-muted)",
              marginBottom: "2px",
            }}
          >
            EOA
          </div>
          <div className="address-display__text">
            {shortenAddress(eoaAddress)}
          </div>
        </div>
        <button
          className="address-display__copy"
          onClick={() => handleCopy(eoaAddress, "eoa")}
          title="Copy EOA address"
        >
          {copiedField === "eoa" ? "✓" : "📋"}
        </button>
      </div>

      <div className="address-display">
        <div>
          <div
            style={{
              fontSize: "0.6875rem",
              color: "var(--color-text-muted)",
              marginBottom: "2px",
            }}
          >
            Smart Account (Kernel)
          </div>
          <div className="address-display__text">
            {shortenAddress(smartAccountAddress)}
          </div>
        </div>
        <button
          className="address-display__copy"
          onClick={() => handleCopy(smartAccountAddress, "smart")}
          title="Copy Smart Account address"
        >
          {copiedField === "smart" ? "✓" : "📋"}
        </button>
      </div>

      <div className="account-card__badges">
        <span className="status-badge status-badge--success">
          ✓ EIP-7702 Upgraded
        </span>
        <span className="status-badge status-badge--info">Kernel v3.3</span>
      </div>
    </div>
  );
}
