export type AxisId = "econ" | "social" | "state" | "style";

export type AxisQueryKey = "m" | "t" | "l" | "i";

export type EconPole = "M" | "W";
export type SocialPole = "T" | "P";
export type StatePole = "L" | "A";
export type StylePole = "I" | "R";

export type PoleCode =
  | EconPole
  | SocialPole
  | StatePole
  | StylePole;

export interface AxisPoleInfo<TCode extends PoleCode = PoleCode> {
  code: TCode;
  shortLabel: string;
  label: string;
}

export interface AxisConfig<TId extends AxisId = AxisId> {
  id: TId;
  name: string;
  queryKey: AxisQueryKey;
  tiebreakerId: string;
  poleA: AxisPoleInfo;
  poleB: AxisPoleInfo;
}

export const AXES: readonly AxisConfig[] = [
  {
    id: "econ",
    name: "경제·분배관",
    queryKey: "m",
    tiebreakerId: "Q2",
    poleA: {
      code: "M",
      shortLabel: "시장",
      label: "시장·자율 경쟁",
    },
    poleB: {
      code: "W",
      shortLabel: "복지",
      label: "복지·공공 분배",
    },
  },
  {
    id: "social",
    name: "사회·문화관",
    queryKey: "t",
    tiebreakerId: "Q8",
    poleA: {
      code: "T",
      shortLabel: "전통",
      label: "전통·기존 규범",
    },
    poleB: {
      code: "P",
      shortLabel: "변화",
      label: "변화·다양성",
    },
  },
  {
    id: "state",
    name: "국가·자유관",
    queryKey: "l",
    tiebreakerId: "Q13",
    poleA: {
      code: "L",
      shortLabel: "자유",
      label: "개인 자유·작은 정부",
    },
    poleB: {
      code: "A",
      shortLabel: "질서",
      label: "법질서·국가 통제",
    },
  },
  {
    id: "style",
    name: "정치 태도",
    queryKey: "i",
    tiebreakerId: "Q20",
    poleA: {
      code: "I",
      shortLabel: "원칙",
      label: "원칙·신념 일관성",
    },
    poleB: {
      code: "R",
      shortLabel: "실용",
      label: "실용·타협과 결과",
    },
  },
] as const;

export const AXIS_MAP: Record<AxisId, AxisConfig> = {
  econ: AXES[0],
  social: AXES[1],
  state: AXES[2],
  style: AXES[3],
};

export type LikertValue = 1 | 2 | 3 | 4 | 5 | 6;

export interface LikertOption {
  value: LikertValue;
  label: string;
}

export const LIKERT_CENTER = 3.5;

export const LIKERT_OPTIONS: readonly LikertOption[] = [
  { value: 1, label: "전혀 동의하지 않음" },
  { value: 2, label: "동의하지 않음" },
  { value: 3, label: "약간 동의하지 않음" },
  { value: 4, label: "약간 동의함" },
  { value: 5, label: "동의함" },
  { value: 6, label: "매우 동의함" },
] as const;
