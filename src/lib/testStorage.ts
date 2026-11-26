import type { LikertValue } from "@/data/axes";
import {
  QUESTIONS,
  QUESTIONS_BY_ID,
  type QuestionId,
} from "@/data/questions";
import { isValidLikertValue } from "./scoring";

export const TEST_STORAGE_KEY = "political-mbti:test-progress";

export interface StoredTestProgress {
  answers: Partial<Record<QuestionId, LikertValue>>;
  currentIndex: number;
}

const SERVER_SNAPSHOT: StoredTestProgress = Object.freeze({
  answers: Object.freeze({}),
  currentIndex: 0,
});

let clientSnapshot: StoredTestProgress | null = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function clampIndex(index: unknown): number {
  if (typeof index !== "number" || !Number.isInteger(index)) {
    return 0;
  }
  return Math.max(0, Math.min(QUESTIONS.length - 1, index));
}

function sanitizeStoredProgress(raw: unknown): StoredTestProgress {
  if (!raw || typeof raw !== "object") {
    return { answers: {}, currentIndex: 0 };
  }

  const record = raw as Record<string, unknown>;
  const sanitizedAnswers: Partial<Record<QuestionId, LikertValue>> = {};

  if (record.answers && typeof record.answers === "object") {
    for (const [key, value] of Object.entries(
      record.answers as Record<string, unknown>
    )) {
      if (
        Object.prototype.hasOwnProperty.call(QUESTIONS_BY_ID, key) &&
        isValidLikertValue(value)
      ) {
        sanitizedAnswers[key as QuestionId] = value;
      }
    }
  }

  return {
    answers: sanitizedAnswers,
    currentIndex: clampIndex(record.currentIndex),
  };
}

function readFromSessionStorage(): StoredTestProgress {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }

  try {
    const raw = window.sessionStorage.getItem(TEST_STORAGE_KEY);
    if (!raw) {
      return { answers: {}, currentIndex: 0 };
    }
    return sanitizeStoredProgress(JSON.parse(raw));
  } catch {
    return { answers: {}, currentIndex: 0 };
  }
}

export function getServerTestProgressSnapshot(): StoredTestProgress {
  return SERVER_SNAPSHOT;
}

export function getTestProgressSnapshot(): StoredTestProgress {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }
  if (clientSnapshot === null) {
    clientSnapshot = readFromSessionStorage();
  }
  return clientSnapshot;
}

export function subscribeTestProgress(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function updateTestProgress(next: StoredTestProgress): void {
  const sanitized: StoredTestProgress = {
    answers: { ...next.answers },
    currentIndex: clampIndex(next.currentIndex),
  };
  clientSnapshot = sanitized;

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(
        TEST_STORAGE_KEY,
        JSON.stringify(sanitized)
      );
    } catch {
      // 프라이빗 브라우징 등 sessionStorage 접근 불가 환경 무시
    }
  }

  notifyListeners();
}

export function clearTestProgress(): void {
  clientSnapshot = { answers: {}, currentIndex: 0 };

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.removeItem(TEST_STORAGE_KEY);
    } catch {
      // sessionStorage 접근 불가 환경 무시
    }
  }

  notifyListeners();
}
