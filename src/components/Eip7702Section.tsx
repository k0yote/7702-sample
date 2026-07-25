import { useState } from "react";

interface Eip7702SectionProps {
  onSend: () => Promise<void>;
  isSending: boolean;
}

export function Eip7702Section({ onSend, isSending }: Eip7702SectionProps) {
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleSend = async () => {
    setResult(null);
    try {
      await onSend();
      setResult({
        success: true,
        message: "バッチUserOp送信成功！アクティビティログで確認してください。",
      });
    } catch (err) {
      setResult({
        success: false,
        message: err instanceof Error ? err.message : "送信に失敗しました",
      });
    }
  };

  return (
    <div className="section">
      <div className="section__header">
        <div className="section__icon section__icon--purple">⬡</div>
        <div className="section__title">EIP-7702 — Batched UserOp</div>
      </div>

      <div className="section__subtitle">
        EOAをKernelスマートアカウントにアップグレードし、
        ガススポンサー付きのバッチトランザクションを送信します。
      </div>

      <div className="batch-preview">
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
      </div>

      <button
        className="btn btn--primary"
        onClick={handleSend}
        disabled={isSending}
      >
        {isSending ? (
          <>
            <span className="btn__spinner" />
            送信中...
          </>
        ) : (
          <>🚀 バッチ UserOp を送信</>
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
