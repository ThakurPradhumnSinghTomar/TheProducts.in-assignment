// InsightCard.tsx
export function InsightCard({
  severity,
  title,
  reason,
  causedBy = [],
  actions = [],
}: any) {
  const severityStyles = {
    low: "bg-blue-500/10 text-blue-300 border border-blue-500/20",
    medium: "bg-yellow-500/10 text-yellow-300 border border-yellow-500/20",
    high: "bg-red-500/10 text-red-300 border border-red-500/20",
  };

  const formatMetricValue = (value: any) => {
    if (
      typeof value === "number" &&
      value >= 0 &&
      value <= 1
    ) {
      return `${(value * 100).toFixed(1)}%`;
    }

    if (
      typeof value === "number" &&
      Math.abs(value) < 0.000001 &&
      value !== 0
    ) {
      return value.toExponential(2);
    }

    return value;
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="mb-5 flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold leading-tight text-white">
          {title}
        </h3>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
            //@ts-ignore
            severityStyles[severity] || severityStyles.low
          }`}
        >
          {severity}
        </span>
      </div>

      {/* Reason */}
      <p className="mb-6 leading-7 text-gray-400">
        {reason}
      </p>

      {/* Caused By */}
      {causedBy.length > 0 && (
        <div className="mb-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Caused By
          </p>

          <div className="space-y-3">
            {causedBy.map((item: any, index: any) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-2xl border border-white/5 bg-black/20 px-4 py-3"
              >
                <span className="text-sm font-medium capitalize text-gray-400">
                  {item.metric.replace(/([A-Z])/g, " $1").trim()}
                </span>

                <span className="text-sm font-semibold text-white">
                  {formatMetricValue(item.value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      {actions.length > 0 && (
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Recommended Actions
          </p>

          <div className="space-y-3">
            {actions.map((action: any, index: any) => (
              <div
                key={index}
                className="rounded-2xl border border-white/5 bg-black/20 px-4 py-3 text-sm leading-6 text-gray-300"
              >
                <span className="mr-2 text-white">•</span>
                {action}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}