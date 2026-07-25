import { useState } from "react";

interface ConnectFormProps {
  onConnect: (rpcUrl: string, privateKey?: string) => Promise<void>;
  isConnecting: boolean;
  error: string | null;
}

export function ConnectForm({ onConnect, isConnecting, error }: ConnectFormProps) {
  const [rpcUrl, setRpcUrl] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [useRandom, setUseRandom] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rpcUrl.trim()) return;
    onConnect(rpcUrl.trim(), useRandom ? undefined : privateKey.trim() || undefined);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="warning-banner">
        <span>⚠️</span>
        <span>
          デモ用途のみ。プライベートキーはブラウザのメモリにのみ保持され、
          外部に送信されません。本番環境では絶対に使用しないでください。
        </span>
      </div>

      <div className="input-group">
        <label className="input-label" htmlFor="rpc-url">
          ZeroDev RPC URL
        </label>
        <input
          id="rpc-url"
          className="input-field"
          type="url"
          placeholder="https://rpc.zerodev.app/api/v3/..."
          value={rpcUrl}
          onChange={(e) => setRpcUrl(e.target.value)}
          required
          disabled={isConnecting}
        />
      </div>

      <div className="input-group" style={{ marginTop: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <label className="input-label" htmlFor="private-key">
            プライベートキー
          </label>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => setUseRandom(!useRandom)}
            style={{ marginLeft: "auto" }}
          >
            {useRandom ? "🎲 ランダム生成" : "🔑 手動入力"}
          </button>
        </div>
        {!useRandom && (
          <input
            id="private-key"
            className="input-field"
            type="password"
            placeholder="0x..."
            value={privateKey}
            onChange={(e) => setPrivateKey(e.target.value)}
            disabled={isConnecting}
          />
        )}
        {useRandom && (
          <div
            style={{
              fontSize: "0.75rem",
              color: "var(--color-text-muted)",
              padding: "8px 12px",
              background: "rgba(13, 13, 26, 0.3)",
              borderRadius: "var(--radius-sm)",
            }}
          >
            接続時に新しいEOAがランダムに生成されます
          </div>
        )}
      </div>

      {error && (
        <div
          className="result-box result-box--error"
          style={{ marginTop: "12px" }}
        >
          <div className="result-box__label">Error</div>
          <div className="result-box__value">{error}</div>
        </div>
      )}

      <button
        type="submit"
        className="btn btn--primary"
        disabled={isConnecting || !rpcUrl.trim()}
        style={{ marginTop: "16px" }}
      >
        {isConnecting ? (
          <>
            <span className="btn__spinner" />
            接続中...
          </>
        ) : (
          <>🔗 ウォレットに接続</>
        )}
      </button>
    </form>
  );
}
