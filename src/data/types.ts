export type GroupCode = "MT" | "MP" | "WT" | "WP";

export type TypeCode =
  | "MTLI"
  | "MTLR"
  | "MTAI"
  | "MTAR"
  | "MPLI"
  | "MPLR"
  | "MPAI"
  | "MPAR"
  | "WTLI"
  | "WTLR"
  | "WTAI"
  | "WTAR"
  | "WPLI"
  | "WPLR"
  | "WPAI"
  | "WPAR";

export interface GroupTheme {
  cardBg: string;
  cardBorder: string;
  badgeBg: string;
  badgeText: string;
  accentText: string;
  barBg: string;
}

export interface TypeGroupInfo {
  code: GroupCode;
  name: string;
  palette: string;
  theme: GroupTheme;
}

export interface PoliticalTypeInfo {
  code: TypeCode;
  group: GroupCode;
  alias: string;
  description: string;
}

export const TYPE_GROUPS: Record<GroupCode, TypeGroupInfo> = {
  MT: {
    code: "MT",
    name: "안정 성장형",
    palette: "slate / indigo",
    theme: {
      cardBg: "bg-slate-50",
      cardBorder: "border-indigo-200",
      badgeBg: "bg-indigo-100",
      badgeText: "text-indigo-800",
      accentText: "text-indigo-900",
      barBg: "bg-indigo-600",
    },
  },
  MP: {
    code: "MP",
    name: "자율 혁신형",
    palette: "amber / orange",
    theme: {
      cardBg: "bg-amber-50",
      cardBorder: "border-amber-200",
      badgeBg: "bg-orange-100",
      badgeText: "text-orange-800",
      accentText: "text-amber-900",
      barBg: "bg-orange-500",
    },
  },
  WT: {
    code: "WT",
    name: "공동체 안정형",
    palette: "emerald / teal",
    theme: {
      cardBg: "bg-emerald-50",
      cardBorder: "border-emerald-200",
      badgeBg: "bg-teal-100",
      badgeText: "text-teal-800",
      accentText: "text-emerald-900",
      barBg: "bg-teal-600",
    },
  },
  WP: {
    code: "WP",
    name: "연대 개혁형",
    palette: "sky / violet",
    theme: {
      cardBg: "bg-sky-50",
      cardBorder: "border-sky-200",
      badgeBg: "bg-violet-100",
      badgeText: "text-violet-800",
      accentText: "text-sky-900",
      barBg: "bg-violet-600",
    },
  },
};

export const POLITICAL_TYPES: readonly PoliticalTypeInfo[] = [
  {
    code: "MTLI",
    group: "MT",
    alias: "고전적 자유 수호자",
    description:
      "시장 자율과 개인의 재산·표현의 자유를 일관되게 중시하며, 국가 개입과 급격한 사회 변화를 모두 경계합니다.",
  },
  {
    code: "MTLR",
    group: "MT",
    alias: "합리적 시장 중재자",
    description:
      "자유 시장과 기존 질서를 기본으로 삼되, 상황에 따라 규제나 복지 절충안을 수용하는 유연한 성향입니다.",
  },
  {
    code: "MTAI",
    group: "MT",
    alias: "원칙적 질서 설계자",
    description:
      "엄격한 법 집행, 공동체 규범, 자유 경쟁의 원칙을 강조하며 타협보다 기준의 일관성을 우선합니다.",
  },
  {
    code: "MTAR",
    group: "MT",
    alias: "안정 지향 현실 관리자",
    description:
      "치안·안보와 경제 성장을 핵심 과제로 보며, 이념 논쟁보다 실질적 성과와 행정 효율을 중시합니다.",
  },
  {
    code: "MPLI",
    group: "MP",
    alias: "독립적 자율 개척자",
    description:
      "경제 활동과 개인 생활 양식 모두에서 국가 간섭을 최소화해야 한다는 원칙을 뚜렷하게 유지합니다.",
  },
  {
    code: "MPLR",
    group: "MP",
    alias: "유연한 혁신 전략가",
    description:
      "시장 활력과 문화적 다양성을 지지하며, 낡은 제도를 현실에 맞게 단계적으로 개선하는 데 관심이 큽니다.",
  },
  {
    code: "MPAI",
    group: "MP",
    alias: "체계적 변화 추진가",
    description:
      "사회적 관습은 적극적으로 바꾸되, 명확한 법적 기준과 공정한 경쟁 규칙을 국가가 단단히 관리해야 한다고 봅니다.",
  },
  {
    code: "MPAR",
    group: "MP",
    alias: "실용적 성장 조정자",
    description:
      "기술 발전, 산업 전환, 사회 변화에 열려 있으며 국가의 전략적 지원과 효율적 시스템 운영을 긍정적으로 평가합니다.",
  },
  {
    code: "WTLI",
    group: "WT",
    alias: "자율 공동체 수호자",
    description:
      "국가의 과도한 통제는 경계하지만, 지역 사회와 공동체 차원의 상호부조와 분배 정의를 중요한 원칙으로 여깁니다.",
  },
  {
    code: "WTLR",
    group: "WT",
    alias: "생활 밀착 균형가",
    description:
      "개인의 일상적 자유와 익숙한 사회 질서를 존중하면서도, 서민 생활을 뒷받침하는 실용적 복지 정책을 지지합니다.",
  },
  {
    code: "WTAI",
    group: "WT",
    alias: "공동체 규범 보호자",
    description:
      "강한 사회 안전망과 엄격한 법질서가 함께 작동해야 공동체가 유지된다고 보며, 국가의 책임과 기준을 중시합니다.",
  },
  {
    code: "WTAR",
    group: "WT",
    alias: "민생 중심 안정가",
    description:
      "이념적 대립보다 물가·고용·치안 등 체감 가능한 민생 안정을 우선하며, 정부의 적극적인 조정 역할을 기대합니다.",
  },
  {
    code: "WPLI",
    group: "WP",
    alias: "자율적 연대 개혁가",
    description:
      "권위적 통제와 경제적 불평등을 모두 비판하며, 인권·표현의 자유·사회적 연대의 원칙을 일관되게 강조합니다.",
  },
  {
    code: "WPLR",
    group: "WP",
    alias: "유연한 공존 조정자",
    description:
      "복지 확대와 다양성 존중을 지향하되, 사회적 갈등을 줄이는 합의와 점진적 제도 개선을 선호합니다.",
  },
  {
    code: "WPAI",
    group: "WP",
    alias: "구조 개혁 원칙가",
    description:
      "뿌리 깊은 불평등과 차별을 해소하려면 국가의 강력한 공공 개입과 명확한 규제·제도 정비가 필요하다고 봅니다.",
  },
  {
    code: "WPAR",
    group: "WP",
    alias: "체계적 공공 설계자",
    description:
      "공공 부문의 역할 확대와 사회 변화를 지지하며, 정책의 실현 가능성과 지속 가능한 재원·운영 설계를 중시합니다.",
  },
] as const;

export const POLITICAL_TYPE_MAP: Record<TypeCode, PoliticalTypeInfo> =
  POLITICAL_TYPES.reduce(
    (acc, item) => {
      acc[item.code] = item;
      return acc;
    },
    {} as Record<TypeCode, PoliticalTypeInfo>
  );

export function isValidTypeCode(value: string): value is TypeCode {
  return Object.prototype.hasOwnProperty.call(POLITICAL_TYPE_MAP, value);
}
