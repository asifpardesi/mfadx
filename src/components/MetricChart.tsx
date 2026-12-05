import type { CaseStudyChartPoint } from "@/lib/content";

interface MetricChartProps {
  data: CaseStudyChartPoint[];
}

export function MetricChart({ data }: MetricChartProps) {
  if (!data.length) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-bold text-navy dark:text-white">
          Before vs. After Performance Snapshot
        </h3>
        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-slate-400" /> Before
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald" /> After
          </span>
        </div>
      </div>

      <div className="space-y-5">
        {data.map((point) => {
          const maxVal = Math.max(point.beforeValue, point.afterValue, 1);
          const beforePct = Math.max(6, Math.round((point.beforeValue / maxVal) * 100));
          const afterPct = Math.max(6, Math.round((point.afterValue / maxVal) * 100));

          return (
            <div key={point.label}>
              <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                <span>{point.label}</span>
                <span className="font-semibold text-emerald">
                  {point.beforeValue}
                  {point.unit || ""} → {point.afterValue}
                  {point.unit || ""}
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-slate-400 transition-all"
                    style={{ width: `${beforePct}%` }}
                  />
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald transition-all"
                    style={{ width: `${afterPct}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
