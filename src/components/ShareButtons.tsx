"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { clearTestProgress } from "@/lib/testStorage";

const TOAST_DURATION_MS = 2400;

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // 카카오톡 인앱 브라우저 등 Clipboard API 권한이 제한된 경우 폴백 진행
    }
  }

  if (typeof document === "undefined") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "0";
  textarea.style.width = "1px";
  textarea.style.height = "1px";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";

  try {
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    if (textarea.parentNode) {
      textarea.parentNode.removeChild(textarea);
    }
  }
}

export function ShareButtons() {
  const router = useRouter();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setToastMessage(message);
    timerRef.current = setTimeout(() => {
      setToastMessage(null);
      timerRef.current = null;
    }, TOAST_DURATION_MS);
  };

  const handleCopyLink = async () => {
    const currentUrl =
      typeof window !== "undefined" ? window.location.href : "";
    if (!currentUrl) {
      showToast("링크를 확인할 수 없습니다.");
      return;
    }

    const copied = await copyTextWithFallback(currentUrl);
    if (copied) {
      showToast("결과 링크가 복사되었습니다!");
    } else {
      showToast("자동 복사에 실패했습니다. 주소창의 링크를 직접 복사해 주세요.");
    }
  };

  const handleRestart = () => {
    clearTestProgress();
    router.push("/test");
  };

  return (
    <div className="flex flex-col gap-2.5">
      <button
        type="button"
        onClick={handleCopyLink}
        className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 text-[15px] font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 break-keep"
      >
        결과 링크 복사
      </button>

      <button
        type="button"
        onClick={handleRestart}
        className="flex min-h-[52px] w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-[15px] font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 break-keep"
      >
        테스트 다시하기
      </button>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 w-[calc(100%-2.5rem)] max-w-[420px] -translate-x-1/2 rounded-2xl bg-slate-900/95 px-4 py-3 text-center text-sm font-medium text-white shadow-lg backdrop-blur-sm break-keep"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
