import { AXES, type AxisId } from "@/data/axes";
import { isValidTypeCode, type TypeCode } from "@/data/types";
import type { ScoringResult } from "./scoring";

export interface ResultQueryData {
  type: TypeCode;
  sec: TypeCode;
  pct: Record<AxisId, number>;
}

export type RawSearchParams =
  | URLSearchParams
  | Record<string, string | string[] | undefined>
  | string;

export type ParseResultParamsResponse =
  | { ok: true; data: ResultQueryData }
  | { ok: false; error: string };

const INTEGER_PATTERN = /^\d+$/;

function isScoringResult(
  input: ScoringResult | ResultQueryData
): input is ScoringResult {
  return "axes" in input;
}

export function serializeResultToQuery(
  result: ScoringResult | ResultQueryData
): string {
  const params = new URLSearchParams();

  if (isScoringResult(result)) {
    params.set("type", result.type);
    params.set("sec", result.secondaryType);
    for (const axis of AXES) {
      params.set(axis.queryKey, String(result.axes[axis.id].pctA));
    }
  } else {
    params.set("type", result.type);
    params.set("sec", result.sec);
    for (const axis of AXES) {
      params.set(axis.queryKey, String(result.pct[axis.id]));
    }
  }

  return params.toString();
}

export function buildResultUrl(
  result: ScoringResult | ResultQueryData
): string {
  return `/result?${serializeResultToQuery(result)}`;
}

function readSingleParam(
  input: RawSearchParams,
  key: string
): { found: true; value: string } | { found: false; reason: string } {
  if (typeof input === "string") {
    const query = input.startsWith("?") ? input.slice(1) : input;
    const searchParams = new URLSearchParams(query);
    return readSingleParam(searchParams, key);
  }

  if (input instanceof URLSearchParams) {
    const allValues = input.getAll(key);
    if (allValues.length === 0) {
      return { found: false, reason: `필수 파라미터(${key})가 누락되었습니다.` };
    }
    if (allValues.length > 1) {
      return { found: false, reason: `파라미터(${key})가 중복되었습니다.` };
    }
    return { found: true, value: allValues[0] };
  }

  const raw = input[key];
  if (raw === undefined) {
    return { found: false, reason: `필수 파라미터(${key})가 누락되었습니다.` };
  }
  if (Array.isArray(raw)) {
    return { found: false, reason: `파라미터(${key})가 중복되었습니다.` };
  }
  return { found: true, value: raw };
}

function parsePercentage(raw: string): number | null {
  if (!INTEGER_PATTERN.test(raw)) {
    return null;
  }
  const num = Number(raw);
  if (!Number.isInteger(num) || num < 0 || num > 100) {
    return null;
  }
  return num;
}

export function parseResultParams(
  input: RawSearchParams
): ParseResultParamsResponse {
  const typeParam = readSingleParam(input, "type");
  if (!typeParam.found) {
    return { ok: false, error: typeParam.reason };
  }
  if (!isValidTypeCode(typeParam.value)) {
    return { ok: false, error: "유효하지 않은 유형 코드(type)입니다." };
  }

  const secParam = readSingleParam(input, "sec");
  if (!secParam.found) {
    return { ok: false, error: secParam.reason };
  }
  if (!isValidTypeCode(secParam.value)) {
    return { ok: false, error: "유효하지 않은 보조 유형 코드(sec)입니다." };
  }
  if (secParam.value === typeParam.value) {
    return {
      ok: false,
      error: "보조 유형(sec)은 기본 유형(type)과 달라야 합니다.",
    };
  }

  const pct = {} as Record<AxisId, number>;

  for (const axis of AXES) {
    const axisParam = readSingleParam(input, axis.queryKey);
    if (!axisParam.found) {
      return { ok: false, error: axisParam.reason };
    }
    const parsed = parsePercentage(axisParam.value);
    if (parsed === null) {
      return {
        ok: false,
        error: `축 백분율(${axis.queryKey})은 0~100 사이의 정수여야 합니다.`,
      };
    }
    pct[axis.id] = parsed;
  }

  return {
    ok: true,
    data: {
      type: typeParam.value,
      sec: secParam.value,
      pct,
    },
  };
}
