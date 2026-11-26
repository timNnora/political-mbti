"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { LikertScale } from "@/components/LikertScale";
import { ProgressBar } from "@/components/ProgressBar";
import type { LikertValue } from "@/data/axes";
import { QUESTIONS, type QuestionId } from "@/data/questions";
import { calculateResult } from "@/lib/scoring";
import {
  clearTestProgress,
  getServerTestProgressSnapshot,
  getTestProgressSnapshot,
  subscribeTestProgress,
  updateTestProgress,
} from "@/lib/testStorage";
import { buildResultUrl } from "@/lib/urlParams";

const AUTO_ADVANCE_DELAY_MS = 180;

export default function TestPage() {
  const router = useRouter();
  const progress = useSyncExternalStore(
    subscribeTestProgress,
    getTestProgressSnapshot,
    getServerTestProgressSnapshot
  );

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [openDescriptionQuestionId, setOpenDescriptionQuestionId] =
    useState<QuestionId | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { answers, currentIndex } = progress;
  const totalQuestions = QUESTIONS.length;
  const currentQuestion = QUESTIONS[currentIndex];
  const selectedValue = answers[currentQuestion.id];
  const isFirstQuestion = currentIndex === 0;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const isDescriptionOpen = openDescriptionQuestionId === currentQuestion.id;

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const clearPendingTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const navigateToResult = (completedAnswers: typeof answers) => {
    const firstMissingIndex = QUESTIONS.findIndex(
      (q) => completedAnswers[q.id] === undefined
    );
    if (firstMissingIndex !== -1) {
      setOpenDescriptionQuestionId(null);
      updateTestProgress({
        answers: completedAnswers,
        currentIndex: firstMissingIndex,
      });
      setIsTransitioning(false);
      return;
    }

    const result = calculateResult(completedAnswers);
    const resultUrl = buildResultUrl(result);
    clearTestProgress();
    router.push(resultUrl);
  };

  const handleSelect = (value: LikertValue) => {
    if (isTransitioning) {
      return;
    }

    clearPendingTimer();

    const nextAnswers = {
      ...answers,
      [currentQuestion.id]: value,
    };

    // 선택 즉시 시각 피드백 표시 및 sessionStorage 반영
    updateTestProgress({
      answers: nextAnswers,
      currentIndex,
    });
    setIsTransitioning(true);

    timerRef.current = setTimeout(() => {
      timerRef.current = null;

      if (!isLastQuestion) {
        setOpenDescriptionQuestionId(null);
        updateTestProgress({
          answers: nextAnswers,
          currentIndex: currentIndex + 1,
        });
        setIsTransitioning(false);
        return;
      }

      navigateToResult(nextAnswers);
    }, AUTO_ADVANCE_DELAY_MS);
  };

  const handlePrevious = () => {
    if (isFirstQuestion) {
      return;
    }
    clearPendingTimer();
    setIsTransitioning(false);
    setOpenDescriptionQuestionId(null);
    updateTestProgress({
      answers,
      currentIndex: currentIndex - 1,
    });
  };

  const handleNext = () => {
    if (isTransitioning || selectedValue === undefined) {
      return;
    }
    clearPendingTimer();
    setOpenDescriptionQuestionId(null);

    if (!isLastQuestion) {
      updateTestProgress({
        answers,
        currentIndex: currentIndex + 1,
      });
      return;
    }

    setIsTransitioning(true);
    navigateToResult(answers);
  };

  const handleToggleDescription = () => {
    setOpenDescriptionQuestionId((prev) =>
      prev === currentQuestion.id ? null : currentQuestion.id
    );
  };

  const displayNumber = String(currentIndex + 1).padStart(2, "0");

  return (
    <div className="flex flex-1 flex-col justify-between gap-5">
      <header className="sticky top-0 z-10 -mx-5 bg-white/95 px-5 pb-3 pt-1 backdrop-blur-sm sm:-mx-7 sm:px-7">
        <div className="mb-3 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-slate-900 break-keep"
          >
            <span aria-hidden="true">←</span>
            <span>처음으로</span>
          </Link>
          <span className="text-xs font-medium text-slate-400 break-keep">
            진행 내용 자동 저장 중
          </span>
        </div>
        <ProgressBar current={currentIndex + 1} total={totalQuestions} />
      </header>

      <section
        aria-live="polite"
        className="flex flex-1 flex-col justify-center gap-5 py-1"
      >
        <div className="flex flex-col gap-3">
          <span className="inline-flex w-fit items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-bold tracking-wider text-slate-700 tabular-nums">
            Q{displayNumber}
          </span>
          <h1 className="min-h-[72px] text-[19px] font-bold leading-relaxed text-slate-900 sm:text-[21px] break-keep">
            {currentQuestion.text}
          </h1>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={handleToggleDescription}
              aria-expanded={isDescriptionOpen}
              aria-controls="question-description-panel"
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 break-keep"
            >
              <span>💡 쉽게 이해하기</span>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className={[
                  "h-3.5 w-3.5 text-slate-400 transition-transform duration-150",
                  isDescriptionOpen ? "rotate-180" : "",
                ].join(" ")}
              >
                <path
                  d="M4 6L8 10L12 6"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {isDescriptionOpen && (
              <div
                id="question-description-panel"
                className="rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3 text-[13px] leading-relaxed text-slate-600 break-keep"
              >
                {currentQuestion.description}
              </div>
            )}
          </div>
        </div>

        <LikertScale
          selectedValue={selectedValue}
          onSelect={handleSelect}
          disabled={isTransitioning}
        />
      </section>

      <footer className="flex items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={isFirstQuestion}
          className={[
            "flex min-h-[48px] items-center justify-center rounded-xl border px-4 text-sm font-semibold transition break-keep",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900",
            isFirstQuestion
              ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99]",
          ].join(" ")}
        >
          이전 문항
        </button>

        {selectedValue !== undefined && (
          <button
            type="button"
            onClick={handleNext}
            disabled={isTransitioning}
            className="flex min-h-[48px] items-center justify-center rounded-xl bg-slate-100 px-4 text-sm font-semibold text-slate-800 transition hover:bg-slate-200 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:opacity-50 break-keep"
          >
            {isLastQuestion ? "결과 보기" : "다음 문항"}
          </button>
        )}
      </footer>
    </div>
  );
}
