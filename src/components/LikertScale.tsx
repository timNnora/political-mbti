"use client";

import { LIKERT_OPTIONS, type LikertValue } from "@/data/axes";

interface LikertScaleProps {
  selectedValue?: LikertValue;
  onSelect: (value: LikertValue) => void;
  disabled?: boolean;
}

export function LikertScale({
  selectedValue,
  onSelect,
  disabled = false,
}: LikertScaleProps) {
  return (
    <div
      role="radiogroup"
      aria-label="문항 동의 정도 선택"
      className="flex flex-col gap-2.5"
    >
      {LIKERT_OPTIONS.map((option) => {
        const isSelected = selectedValue === option.value;

        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled}
            onClick={() => onSelect(option.value)}
            className={[
              "group flex min-h-[52px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-150 break-keep",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900",
              "active:scale-[0.99] disabled:cursor-default",
              isSelected
                ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50",
            ].join(" ")}
          >
            <span className="flex items-center gap-3">
              <span
                className={[
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-colors",
                  isSelected
                    ? "bg-white text-slate-900"
                    : "bg-slate-100 text-slate-600 group-hover:bg-slate-200",
                ].join(" ")}
              >
                {option.value}
              </span>
              <span className="text-[15px] font-medium leading-snug break-keep">
                {option.label}
              </span>
            </span>

            <span
              aria-hidden="true"
              className={[
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                isSelected
                  ? "border-white bg-white text-slate-900"
                  : "border-slate-300 bg-transparent group-hover:border-slate-400",
              ].join(" ")}
            >
              {isSelected && (
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-3.5 w-3.5"
                >
                  <path
                    d="M3.5 8.5L6.5 11.5L12.5 5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
