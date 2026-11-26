import {
  AXES,
  LIKERT_CENTER,
  type AxisConfig,
  type AxisId,
  type LikertValue,
  type PoleCode,
} from "@/data/axes";
import {
  ALL_QUESTIONS,
  QUESTIONS_BY_ID,
  type Question,
  type QuestionId,
} from "@/data/questions";
import type { TypeCode } from "@/data/types";

export const BALANCE_MIN_PCT = 45;
export const BALANCE_MAX_PCT = 55;

export type AnswersMap = Partial<Record<QuestionId, LikertValue | number>>;

export interface AxisScoreResult {
  axis: AxisId;
  rawScore: number;
  maxPossible: number;
  normalized: number;
  pctA: number;
  pctB: number;
  dominantPole: PoleCode;
  isBalanced: boolean;
  tiebreakerUsed: boolean;
}

export interface ScoringResult {
  type: TypeCode;
  secondaryType: TypeCode;
  axes: Record<AxisId, AxisScoreResult>;
}

const MAX_DEVIATION = 2.5; // |1 - 3.5| === |6 - 3.5|

export function isValidLikertValue(value: unknown): value is LikertValue {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 6
  );
}

export function isBalancedPercentage(pctA: number): boolean {
  return pctA >= BALANCE_MIN_PCT && pctA <= BALANCE_MAX_PCT;
}

export function scoreAxis(
  axisConfig: AxisConfig,
  answers: AnswersMap,
  axisQuestions?: readonly Question[]
): AxisScoreResult {
  const questions =
    axisQuestions ??
    ALL_QUESTIONS.filter((question) => question.axis === axisConfig.id);

  let rawScore = 0;
  let maxPossible = 0;

  for (const question of questions) {
    const answer = answers[question.id];
    if (!isValidLikertValue(answer)) {
      throw new Error(
        `문항 ${question.id}의 응답이 유효하지 않습니다 (1~6 정수 필요).`
      );
    }
    rawScore += (answer - LIKERT_CENTER) * question.direction * question.weight;
    maxPossible += MAX_DEVIATION * question.weight;
  }

  const normalized = maxPossible === 0 ? 0 : rawScore / maxPossible;
  const pctA = Math.round(((normalized + 1) / 2) * 100);
  const pctB = 100 - pctA;

  let dominantPole: PoleCode;
  let tiebreakerUsed = false;

  if (rawScore > 0) {
    dominantPole = axisConfig.poleA.code;
  } else if (rawScore < 0) {
    dominantPole = axisConfig.poleB.code;
  } else {
    tiebreakerUsed = true;
    const tiebreakerQuestion =
      QUESTIONS_BY_ID[axisConfig.tiebreakerId as QuestionId];
    const tiebreakerAnswer = answers[tiebreakerQuestion.id];

    if (!isValidLikertValue(tiebreakerAnswer)) {
      throw new Error(
        `타이브레이커 문항 ${tiebreakerQuestion.id}의 응답이 유효하지 않습니다.`
      );
    }

    const tiebreakerScore =
      (tiebreakerAnswer - LIKERT_CENTER) * tiebreakerQuestion.direction;
    dominantPole =
      tiebreakerScore > 0 ? axisConfig.poleA.code : axisConfig.poleB.code;
  }

  return {
    axis: axisConfig.id,
    rawScore,
    maxPossible,
    normalized,
    pctA,
    pctB,
    dominantPole,
    isBalanced: isBalancedPercentage(pctA),
    tiebreakerUsed,
  };
}

export function calculateSecondaryType(
  axisResults: Record<AxisId, AxisScoreResult>
): TypeCode {
  let closestAxis: AxisConfig = AXES[0];
  let minDistance = Math.abs(axisResults[AXES[0].id].normalized);

  for (let i = 1; i < AXES.length; i += 1) {
    const candidate = AXES[i];
    const distance = Math.abs(axisResults[candidate.id].normalized);
    if (distance < minDistance) {
      minDistance = distance;
      closestAxis = candidate;
    }
  }

  const secondaryLetters = AXES.map((axisConfig) => {
    const currentPole = axisResults[axisConfig.id].dominantPole;
    if (axisConfig.id !== closestAxis.id) {
      return currentPole;
    }
    return currentPole === axisConfig.poleA.code
      ? axisConfig.poleB.code
      : axisConfig.poleA.code;
  });

  return secondaryLetters.join("") as TypeCode;
}

export function calculateResult(answers: AnswersMap): ScoringResult {
  const axisResults = {} as Record<AxisId, AxisScoreResult>;

  for (const axisConfig of AXES) {
    axisResults[axisConfig.id] = scoreAxis(axisConfig, answers);
  }

  const type = AXES.map(
    (axisConfig) => axisResults[axisConfig.id].dominantPole
  ).join("") as TypeCode;

  const secondaryType = calculateSecondaryType(axisResults);

  return {
    type,
    secondaryType,
    axes: axisResults,
  };
}
