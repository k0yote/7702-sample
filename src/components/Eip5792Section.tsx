import { useState } from "react";

interface Eip5792SectionProps {
  onSendCalls: () => Promise<void>;
  isSending: boolean;
}

export function Eip5792Section({ onSendCalls, isSending }: Eip5792SectionProps) {
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleSend = async () => {
    setResult(null);
    try {
      await onSendCalls();
      setResult({
        success: true,
        message:
          "EIP-5792 sendCalls 成功！アクティビティログで確認してください。",
      });
    } catch (err) {
      setResult({
        success: false,
        message: err instanceof Error ? err.message : "sendCalls に失敗しました",
      });
    }
  };

  return (
    <div className="section">
      <div className="section__header">
        <div className="section__icon section__icon--blue">⚡</div>
        <div className="section__title">EIP-5792 — sendCalls</div>
      </div>

      <div className="section__subtitle">
        EIP-5792の<code>wallet_sendCalls</code>に準拠したバッチトランザクション。
        Capabilities APIでウォレットの機能を検出します。
      </div>

      <div className="capability-list">
        <span className="capability-tag">✓ atomicBatch</span>
        <span className="capability-tag">✓ paymasterService</span>
        <span className="capability-tag">✓ auxiliaryFunds</span>
      </div>

      <div className="batch-preview" style={{ marginTop: "12px" }}>
        <div className="batch-preview__item">
          <span className="batch-preview__item-number">1</span>
          <span className="batch-preview__item-detail">
            → 0x0000...0000 (0 ETH, 0x)
          </span>
        </div>
        <div className="batch-preview__item">
          <span className="batch-preview__item-number">2</span>
          <span className="batch-preview__item-detail">
            → 0x0000...0000 (0 ETH, 0x)
          </span>
        </div>
        <div className="batch-preview__item">
          <span className="batch-preview__item-number">3</span>
          <span className="batch-preview__item-detail">
            → 0x0000...0000 (0 ETH, 0x)
          </span>
        </div>
      </div>

      <button
        className="btn btn--secondary"
        onClick={handleSend}
        disabled={isSending}
      >
        {isSending ? (
          <>
            <span className="btn__spinner" />
            送信中...
          </>
        ) : (
          <>⚡ sendCalls を実行</>
        )}
      </button>

      {result && (
        <div
          className={`result-box ${
            result.success ? "" : "result-box--error"
          }`}
        >
          <div className="result-box__label">
            {result.success ? "✅ Success" : "❌ Error"}
          </div>
          <div className="result-box__value">{result.message}</div>
        </div>
      )}
    </div>
  );
}
