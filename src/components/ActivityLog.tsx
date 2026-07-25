import type { ActivityEntry } from "../hooks/useWallet";
import { getExplorerUserOpUrl } from "../config";

interface ActivityLogProps {
  activities: ActivityEntry[];
}

const statusIcons: Record<string, string> = {
  pending: "⏳",
  success: "✅",
  error: "❌",
};

const typeLabels: Record<string, string> = {
  "7702": "EIP-7702",
  "5792": "EIP-5792",
};

export function ActivityLog({ activities }: ActivityLogProps) {
  if (activities.length === 0) {
    return (
      <div className="section">
        <div className="section__header">
          <div className="section__icon section__icon--green">📋</div>
          <div className="section__title">Activity</div>
        </div>
        <div className="empty-state">
          <div className="empty-state__icon">📭</div>
          <div>まだトランザクションがありません</div>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="section__header">
        <div className="section__icon section__icon--green">📋</div>
        <div className="section__title">
          Activity
          <span
            style={{
              marginLeft: "8px",
              fontSize: "0.6875rem",
              color: "var(--color-text-muted)",
              fontWeight: 400,
            }}
          >
            ({activities.length})
          </span>
        </div>
      </div>

      <div className="activity-list">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <span className="activity-item__icon">
              {statusIcons[activity.status]}
            </span>
            <div className="activity-item__content">
              <div className="activity-item__type">
                <span
                  className={`status-badge ${
                    activity.type === "7702"
                      ? "status-badge--info"
                      : "status-badge--success"
                  }`}
                  style={{ marginRight: "6px" }}
                >
                  {typeLabels[activity.type]}
                </span>
                {activity.label}
              </div>
              {activity.hash && (
                <div className="activity-item__hash">{activity.hash}</div>
              )}
              {activity.error && (
                <div
                  className="activity-item__hash"
                  style={{ color: "var(--color-error)" }}
                >
                  {activity.error}
                </div>
              )}
            </div>
            {activity.hash && (
              <a
                className="activity-item__link"
                href={getExplorerUserOpUrl(activity.hash)}
                target="_blank"
                rel="noopener noreferrer"
                title="View on JiffyScan"
              >
                ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
