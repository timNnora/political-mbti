import type { AxisConfig, PoleCode } from "@/data/axes";
import { isBalancedPercentage } from "@/lib/scoring";

interface AxisBarProps {
  axis: AxisConfig;
  pctA: number;
  dominantPoleCode: PoleCode;
  accentBarBg: string;
}

export function AxisBar({
  axis,
  pctA,
  dominantPoleCode,
  accentBarBg,
}: AxisBarProps) {
  const clampedPctA = Math.max(0, Math.min(100, Math.round(pctA)));
  const pctB = 100 - clampedPctA;
  const isBalanced = isBalancedPercentage(clampedPctA);
  const isPoleADominant = dominantPoleCode === axis.poleA.code;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-700 break-keep">
          {axis.name}
        </span>
        {isBalanced && (
          <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 break-keep">
            밸런스
          </span>
        )}
      </div>

      <div className="flex items-baseline justify-between gap-2 text-xs">
        <div
          className={[
            "flex items-baseline gap-1.5 break-keep",
            isPoleADominant
              ? "font-bold text-slate-900"
              : "font-medium text-slate-500",
          ].join(" ")}
        >
          <span>
            {axis.poleA.shortLabel} {axis.poleA.code}
          </span>
          <span className="tabular-nums">{clampedPctA}%</span>
        </div>

        <div
          className={[
            "flex items-baseline gap-1.5 text-right break-keep",
            !isPoleADominant
              ? "font-bold text-slate-900"
              : "font-medium text-slate-500",
          ].join(" ")}
        >
          <span className="tabular-nums">{pctB}%</span>
          <span>
            {axis.poleB.shortLabel} {axis.poleB.code}
          </span>
        </div>
      </div>

      <div
        role="img"
        aria-label={`${axis.name}: ${axis.poleA.shortLabel} ${clampedPctA}%, ${axis.poleB.shortLabel} ${pctB}%${isBalanced ? " (밸런스 구간)" : ""}`}
        className="relative flex h-3 w-full overflow-hidden rounded-full bg-slate-100"
      >
        <div
          className={[
            "h-full transition-all duration-300",
            isPoleADominant ? accentBarBg : "bg-slate-300/80",
          ].join(" ")}
          style={{ width: `${clampedPctA}%` }}
        />
        <div
          className={[
            "h-full transition-all duration-300",
            !isPoleADominant ? accentBarBg : "bg-slate-300/80",
          ].join(" ")}
          style={{ width: `${pctB}%` }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-white/90"
        />
      </div>

      <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
        <span className="break-keep">{axis.poleA.label}</span>
        <span className="text-right break-keep">{axis.poleB.label}</span>
      </div>
    </div>
  );
}
