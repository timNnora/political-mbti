"use client";

interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const safeTotal = Math.max(1, total);
  const clampedCurrent = Math.max(1, Math.min(safeTotal, current));
  const percent = Math.round((clampedCurrent / safeTotal) * 100);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
        <span className="tabular-nums text-slate-700 font-semibold">
          {clampedCurrent} <span className="font-normal text-slate-400">/ {safeTotal}</span>
        </span>
        <span className="tabular-nums">{percent}%</span>
      </div>
      <div
        role="progressbar"
        aria-label="테스트 진행률"
        aria-valuemin={1}
        aria-valuemax={safeTotal}
        aria-valuenow={clampedCurrent}
        className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
      >
        <div
          className="h-full rounded-full bg-slate-900 transition-all duration-300 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
