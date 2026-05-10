// MetricCard.tsx
export function MetricCard({
  title,
  value,
  subtitle,
  details,
}: any) {
  const formatValue = (val: any) => {
    if (typeof val !== "number") return val ?? "N/A";

    if (Math.abs(val) < 0.000001 && val !== 0) {
      return val.toExponential(2);
    }

    if (val >= 0 && val <= 1 && title.toLowerCase().includes("rate")) {
      return `${(val * 100).toFixed(1)}%`;
    }

    return Number.isInteger(val) ? val : val.toFixed(2);
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl transition hover:bg-white/[0.06]">
      {/* Main Content */}
      <div className="space-y-2">
        <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-gray-500">
          {title}
        </h3>

        <p className="text-4xl font-semibold tracking-tight text-white">
          {formatValue(value)}
        </p>

        {subtitle && (
          <p className="text-sm leading-6 text-gray-400">
            {subtitle}
          </p>
        )}
      </div>

      {/* Details */}
      {details && (
        <div className="mt-6 space-y-3 border-t border-white/5 pt-5">
          {Object.entries(details).map(([key, val]) => {
            if (
              val === null ||
              val === undefined ||
              (Array.isArray(val) && val.length === 0)
            ) {
              return null;
            }

            return (
              <div
                key={key}
                className="flex items-start justify-between gap-3 rounded-2xl bg-black/20 px-3 py-2"
              >
                <span className="text-sm capitalize text-gray-500">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </span>

                <span className="text-right text-sm font-semibold text-white">
                  {Array.isArray(val)
                    ? `${val.length} items`
                    : formatValue(val)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}