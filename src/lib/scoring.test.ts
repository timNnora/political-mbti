import { describe, expect, it } from "vitest";
import { AXES, type AxisId, type LikertValue } from "@/data/axes";
import {
  ALL_QUESTIONS,
  QUESTIONS,
  QUESTIONS_BY_ID,
  ROUND_ROBIN_ORDER,
  type QuestionId,
} from "@/data/questions";
import { POLITICAL_TYPES, TYPE_GROUPS } from "@/data/types";
import {
  calculateResult,
  isBalancedPercentage,
  type AnswersMap,
} from "./scoring";
import {
  buildResultUrl,
  parseResultParams,
  serializeResultToQuery,
} from "./urlParams";

function makeUniformAnswers(value: LikertValue): AnswersMap {
  const answers: AnswersMap = {};
  for (const question of ALL_QUESTIONS) {
    answers[question.id] = value;
  }
  return answers;
}

function makeDirectionalAnswers(
  preferPoleA: Record<AxisId, boolean>
): AnswersMap {
  const answers: AnswersMap = {};
  for (const question of ALL_QUESTIONS) {
    const wantPoleA = preferPoleA[question.axis];
    if (wantPoleA) {
      answers[question.id] = question.direction === 1 ? 6 : 1;
    } else {
      answers[question.id] = question.direction === 1 ? 1 : 6;
    }
  }
  return answers;
}

describe("SPEC 데이터 무결성 검증", () => {
  it("4개 축, 4개 그룹, 16개 유형, 24개 문항이 누락 없이 정의되어 있다", () => {
    expect(AXES).toHaveLength(4);
    expect(Object.keys(TYPE_GROUPS)).toHaveLength(4);
    expect(POLITICAL_TYPES).toHaveLength(16);
    expect(ALL_QUESTIONS).toHaveLength(24);
    expect(QUESTIONS).toHaveLength(24);
  });

  it("QUESTIONS는 SPEC.md에 명시된 라운드 로빈 교차 출제 순서와 정확히 일치한다", () => {
    const expectedOrder: QuestionId[] = [
      "Q1",
      "Q7",
      "Q13",
      "Q19",
      "Q2",
      "Q8",
      "Q14",
      "Q20",
      "Q3",
      "Q9",
      "Q15",
      "Q21",
      "Q4",
      "Q10",
      "Q16",
      "Q22",
      "Q5",
      "Q11",
      "Q17",
      "Q23",
      "Q6",
      "Q12",
      "Q18",
      "Q24",
    ];
    expect(ROUND_ROBIN_ORDER).toEqual(expectedOrder);
    expect(QUESTIONS.map((q) => q.id)).toEqual(expectedOrder);
  });

  it("각 축의 타이브레이커 문항이 Q2, Q8, Q13, Q20으로 일치한다", () => {
    expect(AXES.map((axis) => axis.tiebreakerId)).toEqual([
      "Q2",
      "Q8",
      "Q13",
      "Q20",
    ]);
    const tiebreakerIds = ALL_QUESTIONS.filter((q) => q.isTiebreaker).map(
      (q) => q.id
    );
    expect(tiebreakerIds).toEqual(["Q2", "Q8", "Q13", "Q20"]);
  });
});

describe("채점 로직 (src/lib/scoring.ts)", () => {
  it("전부 1점 응답 시 모든 축이 0점(50%, 밸런스)이 되어 타이브레이커로 MTAI를 반환한다", () => {
    const result = calculateResult(makeUniformAnswers(1));

    // 각 축은 +1 문항 3개, -1 문항 3개로 동일 응답 시 rawScore = 0
    // 타이브레이커: Q2(-1)->+2.5(M), Q8(-1)->+2.5(T), Q13(+1)->-2.5(A), Q20(-1)->+2.5(I)
    expect(result.type).toBe("MTAI");
    for (const axis of AXES) {
      const axisScore = result.axes[axis.id];
      expect(axisScore.rawScore).toBe(0);
      expect(axisScore.normalized).toBe(0);
      expect(axisScore.pctA).toBe(50);
      expect(axisScore.pctB).toBe(50);
      expect(axisScore.isBalanced).toBe(true);
      expect(axisScore.tiebreakerUsed).toBe(true);
    }
  });

  it("전부 6점 응답 시 모든 축이 0점(50%, 밸런스)이 되어 타이브레이커로 WPLR을 반환한다", () => {
    const result = calculateResult(makeUniformAnswers(6));

    // 타이브레이커: Q2(-1)->-2.5(W), Q8(-1)->-2.5(P), Q13(+1)->+2.5(L), Q20(-1)->-2.5(R)
    expect(result.type).toBe("WPLR");
    for (const axis of AXES) {
      const axisScore = result.axes[axis.id];
      expect(axisScore.rawScore).toBe(0);
      expect(axisScore.normalized).toBe(0);
      expect(axisScore.pctA).toBe(50);
      expect(axisScore.pctB).toBe(50);
      expect(axisScore.isBalanced).toBe(true);
      expect(axisScore.tiebreakerUsed).toBe(true);
    }
  });

  it("방향별 극단값: 모든 축 극성 A 최대(100%)이면 MTLI, 극성 B 최대(0%)이면 WPAR이다", () => {
    const allPoleA = calculateResult(
      makeDirectionalAnswers({
        econ: true,
        social: true,
        state: true,
        style: true,
      })
    );
    expect(allPoleA.type).toBe("MTLI");
    for (const axis of AXES) {
      expect(allPoleA.axes[axis.id].rawScore).toBe(15);
      expect(allPoleA.axes[axis.id].normalized).toBe(1);
      expect(allPoleA.axes[axis.id].pctA).toBe(100);
      expect(allPoleA.axes[axis.id].pctB).toBe(0);
      expect(allPoleA.axes[axis.id].isBalanced).toBe(false);
      expect(allPoleA.axes[axis.id].tiebreakerUsed).toBe(false);
    }

    const allPoleB = calculateResult(
      makeDirectionalAnswers({
        econ: false,
        social: false,
        state: false,
        style: false,
      })
    );
    expect(allPoleB.type).toBe("WPAR");
    for (const axis of AXES) {
      expect(allPoleB.axes[axis.id].rawScore).toBe(-15);
      expect(allPoleB.axes[axis.id].normalized).toBe(-1);
      expect(allPoleB.axes[axis.id].pctA).toBe(0);
      expect(allPoleB.axes[axis.id].pctB).toBe(100);
      expect(allPoleB.axes[axis.id].isBalanced).toBe(false);
      expect(allPoleB.axes[axis.id].tiebreakerUsed).toBe(false);
    }
  });

  it("정확히 0점인 축에서 타이브레이커 문항(Q2, Q8, Q13, Q20)의 부호에 따라 극성이 결정된다", () => {
    // econ(Q1~Q6)만 0점으로 만들고 타이브레이커 Q2(-1)를 변경해 M vs W 판정 검증
    // Q1(+1)=4(+0.5), Q2(-1)=3(+0.5) => +1.0; Q3(+1)=3(-0.5), Q4(-1)=4(-0.5) => -1.0; Q5(+1)=4(+0.5), Q6(-1)=4(-0.5) => 0
    // 합계 rawScore = 0, Q2=3 -> (3-3.5)*(-1) = +0.5 > 0 => M
    const answersForM: AnswersMap = {
      ...makeDirectionalAnswers({
        econ: true,
        social: true,
        state: true,
        style: true,
      }),
      Q1: 4,
      Q2: 3,
      Q3: 3,
      Q4: 4,
      Q5: 4,
      Q6: 4,
    };
    const resM = calculateResult(answersForM);
    expect(resM.axes.econ.rawScore).toBe(0);
    expect(resM.axes.econ.tiebreakerUsed).toBe(true);
    expect(resM.axes.econ.dominantPole).toBe("M");
    expect(resM.type).toBe("MTLI");

    // Q2=4 -> (4-3.5)*(-1) = -0.5 < 0 => W (합계 0 유지 위해 Q1=4(+0.5), Q2=4(-0.5), Q3=4(+0.5), Q4=4(-0.5), Q5=4(+0.5), Q6=4(-0.5))
    const answersForW: AnswersMap = {
      ...answersForM,
      Q1: 4,
      Q2: 4,
      Q3: 4,
      Q4: 4,
      Q5: 4,
      Q6: 4,
    };
    const resW = calculateResult(answersForW);
    expect(resW.axes.econ.rawScore).toBe(0);
    expect(resW.axes.econ.tiebreakerUsed).toBe(true);
    expect(resW.axes.econ.dominantPole).toBe("W");
    expect(resW.type).toBe("WTLI");

    // state(Q13~Q18) 타이브레이커 Q13(+1): Q13=4(+0.5) vs Q13=3(-0.5)
    const answersForL: AnswersMap = {
      ...makeDirectionalAnswers({
        econ: true,
        social: true,
        state: true,
        style: true,
      }),
      Q13: 4, // +0.5
      Q14: 4, // -0.5
      Q15: 4, // +0.5
      Q16: 4, // -0.5
      Q17: 4, // +0.5
      Q18: 4, // -0.5
    };
    const resL = calculateResult(answersForL);
    expect(resL.axes.state.rawScore).toBe(0);
    expect(resL.axes.state.tiebreakerUsed).toBe(true);
    expect(resL.axes.state.dominantPole).toBe("L");

    const answersForA: AnswersMap = {
      ...answersForL,
      Q13: 3, // -0.5
      Q14: 3, // +0.5
      Q15: 3, // -0.5
      Q16: 3, // +0.5
      Q17: 3, // -0.5
      Q18: 3, // +0.5
    };
    const resA = calculateResult(answersForA);
    expect(resA.axes.state.rawScore).toBe(0);
    expect(resA.axes.state.tiebreakerUsed).toBe(true);
    expect(resA.axes.state.dominantPole).toBe("A");
  });

  it("밸런스 구간(45 <= pctA <= 55) 경계값을 정확히 판정한다", () => {
    expect(isBalancedPercentage(44)).toBe(false);
    expect(isBalancedPercentage(45)).toBe(true);
    expect(isBalancedPercentage(50)).toBe(true);
    expect(isBalancedPercentage(55)).toBe(true);
    expect(isBalancedPercentage(56)).toBe(false);

    // 실제 채점 결과로 밸런스(53%)와 비밸런스(57%) 경계 확인
    // rawScore = +1.0 => normalized = 1/15 => pctA = Math.round(((1/15 + 1)/2)*100) = Math.round(53.33) = 53 (balanced)
    // rawScore = +2.0 => normalized = 2/15 => pctA = Math.round(((2/15 + 1)/2)*100) = Math.round(56.67) = 57 (not balanced)
    const base = makeDirectionalAnswers({
      econ: true,
      social: true,
      state: true,
      style: true,
    });

    const balancedEcon: AnswersMap = {
      ...base,
      Q1: 5, // +1.5
      Q2: 4, // -0.5
      Q3: 4, // +0.5
      Q4: 4, // -0.5
      Q5: 4, // +0.5
      Q6: 4, // -0.5
      // 합계 = +1.0 -> pctA = 53%
    };
    const balancedResult = calculateResult(balancedEcon);
    expect(balancedResult.axes.econ.rawScore).toBe(1);
    expect(balancedResult.axes.econ.pctA).toBe(53);
    expect(balancedResult.axes.econ.isBalanced).toBe(true);

    const nonBalancedEcon: AnswersMap = {
      ...balancedEcon,
      Q1: 6, // +2.5 (기존 +1.5 대비 +1.0 증가 -> 합계 +2.0 -> pctA = 57%)
    };
    const nonBalancedResult = calculateResult(nonBalancedEcon);
    expect(nonBalancedResult.axes.econ.rawScore).toBe(2);
    expect(nonBalancedResult.axes.econ.pctA).toBe(57);
    expect(nonBalancedResult.axes.econ.isBalanced).toBe(false);
  });

  it("보조 유형(secondaryType)은 Math.abs(normalized)가 가장 작은 축 1개만 반전시킨다", () => {
    // econ: +1.0 (M, |norm|=1/15 -> 가장 중앙에 가까움!)
    // social: -7.0 (P, |norm|=7/15)
    // state: +5.0 (L, |norm|=5/15)
    // style: -4.0 (R, |norm|=4/15)
    // 기본 유형: MPLR, 보조 유형: WPLR (econ만 M->W 반전)
    const answers: AnswersMap = {
      // econ: +1.0 (M, 53%)
      Q1: 5,
      Q2: 4,
      Q3: 4,
      Q4: 4,
      Q5: 4,
      Q6: 4,
      // social: -7.0 (P, 27%) => Q7(+1)=2(-1.5), Q8(-1)=5(-1.5), Q9(+1)=2(-1.5), Q10(-1)=5(-1.5), Q11(+1)=3(-0.5), Q12(-1)=4(-0.5)
      Q7: 2,
      Q8: 5,
      Q9: 2,
      Q10: 5,
      Q11: 3,
      Q12: 4,
      // state: +5.0 (L, 67%) => Q13(+1)=5(+1.5), Q14(-1)=2(+1.5), Q15(+1)=4(+0.5), Q16(-1)=3(+0.5), Q17(+1)=4(+0.5), Q18(-1)=3(+0.5)
      Q13: 5,
      Q14: 2,
      Q15: 4,
      Q16: 3,
      Q17: 4,
      Q18: 3,
      // style: -4.0 (R, 37%) => Q19(+1)=2(-1.5), Q20(-1)=4(-0.5), Q21(+1)=3(-0.5), Q22(-1)=4(-0.5), Q23(+1)=3(-0.5), Q24(-1)=4(-0.5)
      Q19: 2,
      Q20: 4,
      Q21: 3,
      Q22: 4,
      Q23: 3,
      Q24: 4,
    };

    const result = calculateResult(answers);
    expect(result.type).toBe("MPLR");
    expect(result.secondaryType).toBe("WPLR");
    expect(result.axes.econ.pctA).toBe(53);
    expect(result.axes.social.pctA).toBe(27);
    expect(result.axes.state.pctA).toBe(67);
    expect(result.axes.style.pctA).toBe(37);

    // 이번엔 style 축을 가장 중앙에 가깝게(+1.0) 설정 -> style만 I->R 반전 확인
    const styleClosestAnswers: AnswersMap = {
      ...makeDirectionalAnswers({
        econ: true,
        social: false,
        state: true,
        style: true,
      }),
      Q19: 5, // +1.5
      Q20: 4, // -0.5
      Q21: 4, // +0.5
      Q22: 4, // -0.5
      Q23: 4, // +0.5
      Q24: 4, // -0.5
      // style rawScore = +1.0 (I), 나머지 축은 ±15.0
    };
    const styleClosestResult = calculateResult(styleClosestAnswers);
    expect(styleClosestResult.type).toBe("MPLI");
    expect(styleClosestResult.secondaryType).toBe("MPLR");
  });

  it("응답이 누락되거나 1~6 범위를 벗어나면 오류를 발생시킨다", () => {
    const incomplete = makeUniformAnswers(3);
    delete incomplete.Q10;
    expect(() => calculateResult(incomplete)).toThrow(/Q10/);

    const outOfRange = makeUniformAnswers(3);
    outOfRange[QUESTIONS_BY_ID.Q1.id] = 7;
    expect(() => calculateResult(outOfRange)).toThrow(/Q1/);
  });
});

describe("URL 파라미터 직렬화 및 유효성 검증 (src/lib/urlParams.ts)", () => {
  it("채점 결과를 SPEC 형식 URL 쿼리로 직렬화하고 다시 동일하게 파싱한다", () => {
    const sample = {
      type: "MPLR" as const,
      sec: "WPLR" as const,
      pct: { econ: 53, social: 27, state: 67, style: 37 },
    };

    const query = serializeResultToQuery(sample);
    expect(query).toBe("type=MPLR&sec=WPLR&m=53&t=27&l=67&i=37");
    expect(buildResultUrl(sample)).toBe(
      "/result?type=MPLR&sec=WPLR&m=53&t=27&l=67&i=37"
    );

    const parsedFromString = parseResultParams(query);
    expect(parsedFromString).toEqual({ ok: true, data: sample });

    const parsedFromRecord = parseResultParams({
      type: "MPLR",
      sec: "WPLR",
      m: "53",
      t: "27",
      l: "67",
      i: "37",
    });
    expect(parsedFromRecord).toEqual({ ok: true, data: sample });
  });

  it("ScoringResult 객체를 직접 직렬화할 수 있다", () => {
    const result = calculateResult(makeUniformAnswers(6));
    const query = serializeResultToQuery(result);
    expect(query).toBe("type=WPLR&sec=MPLR&m=50&t=50&l=50&i=50");

    const parsed = parseResultParams(new URLSearchParams(query));
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.data.type).toBe("WPLR");
      expect(parsed.data.sec).toBe("MPLR");
      expect(parsed.data.pct).toEqual({
        econ: 50,
        social: 50,
        state: 50,
        style: 50,
      });
    }
  });

  it("잘못되거나 누락된 URL 쿼리는 예외를 던지지 않고 실패 결과(ok: false)를 반환한다", () => {
    const invalidCases: Array<[string, Record<string, string | string[] | undefined> | string]> = [
      ["빈 쿼리", ""],
      ["type 누락", "sec=WPLR&m=53&t=27&l=67&i=37"],
      ["sec 누락", "type=MPLR&m=53&t=27&l=67&i=37"],
      ["축 파라미터 누락", "type=MPLR&sec=WPLR&m=53&t=27&l=67"],
      ["존재하지 않는 유형 코드", "type=XXXX&sec=WPLR&m=53&t=27&l=67&i=37"],
      ["소문자 유형 코드", "type=mplr&sec=WPLR&m=53&t=27&l=67&i=37"],
      ["type과 sec가 동일", "type=MPLR&sec=MPLR&m=53&t=27&l=67&i=37"],
      ["백분율 음수(-1)", "type=MPLR&sec=WPLR&m=-1&t=27&l=67&i=37"],
      ["백분율 초과(101)", "type=MPLR&sec=WPLR&m=101&t=27&l=67&i=37"],
      ["백분율 소수(53.5)", "type=MPLR&sec=WPLR&m=53.5&t=27&l=67&i=37"],
      ["백분율 문자열(abc)", "type=MPLR&sec=WPLR&m=abc&t=27&l=67&i=37"],
      ["백분율 빈 문자열", "type=MPLR&sec=WPLR&m=&t=27&l=67&i=37"],
      [
        "중복 파라미터(배열)",
        {
          type: "MPLR",
          sec: "WPLR",
          m: ["53", "60"],
          t: "27",
          l: "67",
          i: "37",
        },
      ],
    ];

    for (const [label, input] of invalidCases) {
      const res = parseResultParams(input);
      expect(res.ok, label).toBe(false);
    }
  });
});
