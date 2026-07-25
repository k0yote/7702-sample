import { useWallet } from "./hooks/useWallet";
import { ConnectForm } from "./components/ConnectForm";
import { AccountCard } from "./components/AccountCard";
import { Eip7702Section } from "./components/Eip7702Section";
import { Eip5792Section } from "./components/Eip5792Section";
import { ActivityLog } from "./components/ActivityLog";

export default function App() {
  const {
    isConnecting,
    isConnected,
    eoaAddress,
    smartAccountAddress,
    balance,
    error,
    isSending7702,
    isSending5792,
    activities,
    connect,
    disconnect,
    sendBatchUserOp,
    sendCalls5792,
  } = useWallet();

  return (
    <div className="wallet-container">
      <div className="wallet-frame">
        {/* --- Header --- */}
        <header className="wallet-header">
          <div className="wallet-header__logo">
            <div className="wallet-header__logo-icon">⬡</div>
            ZeroDev 7702
          </div>
          {isConnected ? (
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span className="network-badge">Sepolia</span>
              <button
                className="btn btn--ghost"
                onClick={disconnect}
                title="Disconnect"
              >
                ✕
              </button>
            </div>
          ) : (
            <span className="network-badge network-badge--disconnected">
              未接続
            </span>
          )}
        </header>

        {/* --- Body --- */}
        <div className="wallet-body">
          {!isConnected ? (
            /* --- Connect Screen --- */
            <div className="section">
              <div className="section__header">
                <div className="section__icon section__icon--purple">🔗</div>
                <div className="section__title">ウォレットに接続</div>
              </div>
              <ConnectForm
                onConnect={connect}
                isConnecting={isConnecting}
                error={error}
              />
            </div>
          ) : (
            /* --- Connected Screen --- */
            <>
              {/* Account Card */}
              {eoaAddress && smartAccountAddress && (
                <div className="section">
                  <AccountCard
                    eoaAddress={eoaAddress}
                    smartAccountAddress={smartAccountAddress}
                    balance={balance}
                  />
                </div>
              )}

              {/* EIP-7702 Section */}
              <Eip7702Section
                onSend={sendBatchUserOp}
                isSending={isSending7702}
              />

              {/* EIP-5792 Section */}
              <Eip5792Section
                onSendCalls={sendCalls5792}
                isSending={isSending5792}
              />

              {/* Activity Log */}
              <ActivityLog activities={activities} />
            </>
          )}
        </div>

        {/* --- Footer --- */}
        <footer className="wallet-footer">
          Powered by{" "}
          <a
            href="https://zerodev.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            ZeroDev
          </a>{" "}
          · EIP-7702 · EIP-5792
        </footer>
      </div>
    </div>
  );
}
