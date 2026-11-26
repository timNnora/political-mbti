import type { AxisId } from "./axes";

export type QuestionId =
  | "Q1"
  | "Q2"
  | "Q3"
  | "Q4"
  | "Q5"
  | "Q6"
  | "Q7"
  | "Q8"
  | "Q9"
  | "Q10"
  | "Q11"
  | "Q12"
  | "Q13"
  | "Q14"
  | "Q15"
  | "Q16"
  | "Q17"
  | "Q18"
  | "Q19"
  | "Q20"
  | "Q21"
  | "Q22"
  | "Q23"
  | "Q24";

export type QuestionDirection = 1 | -1;

export interface Question {
  id: QuestionId;
  axis: AxisId;
  direction: QuestionDirection;
  weight: number;
  isTiebreaker: boolean;
  text: string;
  description: string;
}

export const ALL_QUESTIONS: readonly Question[] = [
  // econ (시장 +1 / 복지 -1)
  {
    id: "Q1",
    axis: "econ",
    direction: 1,
    weight: 1.0,
    isTiebreaker: false,
    text: "기업 투자와 고용을 활성화하려면 법인세와 상속세 부담을 지금보다 낮출 필요가 있다.",
    description:
      "법인세는 기업 이익에 내는 세금, 상속세는 재산을 물려줄 때 내는 세금입니다. 세금을 낮춰 기업 투자를 늘리자는 입장과, 세수 확보·자산 격차 방지를 위해 유지하자는 입장이 맞섭니다.",
  },
  {
    id: "Q2",
    axis: "econ",
    direction: -1,
    weight: 1.0,
    isTiebreaker: true,
    text: "저출산과 노후 빈곤을 해결하기 위해서는 세금이나 사회보험료 부담이 늘더라도 보편적 복지를 확대해야 한다.",
    description:
      "보편적 복지는 소득을 따지지 않고 국민 모두(또는 특정 연령 전체)에게 혜택을 주는 방식입니다. 세금 부담이 커져도 안전망을 넓힐지, 꼭 필요한 계층에만 선별 지원할지가 핵심입니다.",
  },
  {
    id: "Q3",
    axis: "econ",
    direction: 1,
    weight: 1.0,
    isTiebreaker: false,
    text: "철도·전력·의료 등 공공성이 큰 분야라도 적자가 누적된다면 민간 경쟁 도입이나 요금 현실화를 적극 검토해야 한다.",
    description:
      "철도·전기·의료처럼 나라가 주로 관리하는 공공 서비스의 적자를 줄이기 위해 민간 참여나 요금 인상을 허용할지, 적자가 나더라도 공공이 저렴하게 유지해야 할지에 대한 질문입니다.",
  },
  {
    id: "Q4",
    axis: "econ",
    direction: -1,
    weight: 1.0,
    isTiebreaker: false,
    text: "비정규직과 플랫폼 노동자의 생계를 보호하기 위해 최저임금 인상과 노동 규제 강화를 우선해야 한다.",
    description:
      "플랫폼 노동자는 배달 라이더·대리운전기사 등 앱을 통해 일하는 종사자를 말합니다. 일하는 사람의 소득과 권리 보호를 우선할지, 자영업자·기업의 인건비 부담과 일자리 감소를 더 우려할지의 문제입니다.",
  },
  {
    id: "Q5",
    axis: "econ",
    direction: 1,
    weight: 1.0,
    isTiebreaker: false,
    text: "부동산 시장을 안정시키려면 다주택자 규제 강화보다 민간 공급 확대와 재건축 규제 완화에 집중해야 한다.",
    description:
      "집값을 잡기 위해 낡은 아파트를 새로 짓기 쉽게 풀어 공급을 늘리는 방법과, 집을 여러 채 가진 사람에게 세금·대출 규제를 강하게 두어 투기를 막는 방법 중 어느 쪽을 우선할지 묻습니다.",
  },
  {
    id: "Q6",
    axis: "econ",
    direction: -1,
    weight: 1.0,
    isTiebreaker: false,
    text: "자산 격차 확대를 막기 위해 고가 부동산이나 금융투자 소득에 대한 과세를 지금보다 강화해야 한다.",
    description:
      "비싼 집을 보유하거나 주식·펀드 등으로 큰 수익을 냈을 때 세금을 더 걷어 빈부격차를 줄이자는 입장과, 투자 위축과 이중 과세를 우려해 세금 부담을 낮추자는 입장이 나뉩니다.",
  },

  // social (전통 +1 / 변화 -1)
  {
    id: "Q7",
    axis: "social",
    direction: 1,
    weight: 1.0,
    isTiebreaker: false,
    text: "사회의 기본 단위인 전통적 혼인·가족 제도를 정책적으로 우선 보호하고 장려해야 한다.",
    description:
      "법률상 결혼으로 이루어진 전통적인 가족 형태를 사회 안정의 중심으로 보고, 주거·세제·출산 지원 같은 정책 혜택을 여기에 우선 집중해야 하는지에 대한 질문입니다.",
  },
  {
    id: "Q8",
    axis: "social",
    direction: -1,
    weight: 1.0,
    isTiebreaker: true,
    text: "법률상 혼인 관계가 아니더라도 동거·비혼 출산 등 다양한 가족 형태에 동등한 법적 권리를 부여해야 한다.",
    description:
      "혼인신고를 하지 않고 함께 사는 커플이나 결혼 없이 아이를 키우는 가정에도 세금 감면, 의료 보호자 자격, 복지 혜택 등을 법적 부부와 똑같이 인정할지에 대한 질문입니다.",
  },
  {
    id: "Q9",
    axis: "social",
    direction: 1,
    weight: 1.0,
    isTiebreaker: false,
    text: "학교 교육에서는 학생 자율성 확대보다 교권 확립과 공동체 규율·예절 교육을 우선 회복해야 한다.",
    description:
      "학교 현장에서 교사의 지도 권한과 규칙·질서를 바로 세우는 것이 먼저인지, 학생의 인권과 개성·자율적인 선택을 존중하는 방향이 먼저인지에 대한 질문입니다.",
  },
  {
    id: "Q10",
    axis: "social",
    direction: -1,
    weight: 1.0,
    isTiebreaker: false,
    text: "성별·출신·성적 지향 등에 따른 불이익을 막기 위해 포괄적 차별금지법 같은 제도적 장치가 필요하다.",
    description:
      "포괄적 차별금지법은 성별·장애·나이·출신·성적 지향 등 다양한 이유로 고용이나 일상에서 차별받지 않도록 법으로 금지하는 제도입니다. 소수자 보호에 필수라는 의견과 역차별·표현의 자유 위축을 우려하는 의견이 있습니다.",
  },
  {
    id: "Q11",
    axis: "social",
    direction: 1,
    weight: 1.0,
    isTiebreaker: false,
    text: "외국인 노동자와 이민자 유입이 늘더라도 한국 사회의 기존 문화와 생활 규범을 따르는 방향이 우선되어야 한다.",
    description:
      "다문화 사회로 갈 때 이주민이 한국의 언어와 생활 방식에 맞추는 '동화'를 강조할지, 서로 다른 문화를 그대로 존중하고 공존하는 '다문화주의'를 강조할지에 대한 질문입니다.",
  },
  {
    id: "Q12",
    axis: "social",
    direction: -1,
    weight: 1.0,
    isTiebreaker: false,
    text: "채용이나 공직 진출에서 구조적 격차가 남아 있는 분야에는 일정 기간 할당제나 적극적 우대 조치를 유지해야 한다.",
    description:
      "할당제는 특정 성별·지역·장애인 등 비율이 적은 집단에 일정 몫을 배정해 기회를 보장하는 제도입니다. 기울어진 출발선을 보완한다는 의견과 공정한 실력 경쟁에 어긋난다는 의견이 맞섭니다.",
  },

  // state (자유 +1 / 질서 -1)
  {
    id: "Q13",
    axis: "state",
    direction: 1,
    weight: 1.0,
    isTiebreaker: true,
    text: "온라인 허위 정보나 과격한 발언이 문제가 되더라도, 국가 기관이 게시물을 직접 차단·처벌하는 규제는 최소화해야 한다.",
    description:
      "가짜뉴스나 혐오 표현을 정부가 직접 삭제·처벌할 권한을 가지면 피해 예방에는 도움이 되지만, 자칫 정부 비판까지 검열하는 수단이 될 수 있다는 우려 사이에서 어느 쪽을 더 중시하는지 묻습니다.",
  },
  {
    id: "Q14",
    axis: "state",
    direction: -1,
    weight: 1.0,
    isTiebreaker: false,
    text: "강력 범죄 예방과 시민 안전을 위해서라면 공공장소 CCTV 확대나 경찰의 수사·검문 권한 강화를 수용할 수 있다.",
    description:
      "범죄를 막고 치안을 높이기 위해 감시 카메라 확대나 경찰 권한 강화를 받아들일 수 있는지, 아니면 개인의 사생활 침해와 공권력 남용 위험을 더 경계해야 하는지에 대한 질문입니다.",
  },
  {
    id: "Q15",
    axis: "state",
    direction: 1,
    weight: 1.0,
    isTiebreaker: false,
    text: "집회와 시위로 교통 체증이나 소음 불편이 생기더라도, 공권력이 이를 사전에 제한하는 기준은 최대한 좁혀야 한다.",
    description:
      "시민이 목소리를 내는 집회·시위의 자유를 최대한 보장해야 하는지, 주변 시민의 통행권과 일상생활 보호를 위해 장소·시간 제한을 엄격히 둘 수 있는지에 대한 질문입니다.",
  },
  {
    id: "Q16",
    axis: "state",
    direction: -1,
    weight: 1.0,
    isTiebreaker: false,
    text: "감염병 대유행이나 대형 재난·안보 위기 상황에서는 개인의 이동권·사생활이 일부 제한되더라도 정부의 신속한 통제가 우선이다.",
    description:
      "감염병 유행 당시의 동선 추적·영업 제한처럼 큰 위기가 닥쳤을 때 공동체 안전을 위해 정부가 빠르게 통제하는 것이 맞는지, 위기 때라도 개인의 기본권 제한은 최소화해야 하는지 묻습니다.",
  },
  {
    id: "Q17",
    axis: "state",
    direction: 1,
    weight: 1.0,
    isTiebreaker: false,
    text: "성인이 스스로 선택하는 소비와 생활 방식(주류·흡연·게임·성인 콘텐츠 등)에 국가가 개입하는 규제는 줄여야 한다.",
    description:
      "다른 사람에게 직접 피해를 주지 않는 성인의 기호·여가 영역은 개인의 자유에 맡겨야 하는지, 국민 건강이나 사회적 부작용을 줄이기 위해 국가가 적극적으로 규제해도 되는지 묻습니다.",
  },
  {
    id: "Q18",
    axis: "state",
    direction: -1,
    weight: 1.0,
    isTiebreaker: false,
    text: "사회적 신뢰를 지키기 위해 불법 점거·무허가 시위·중대 범죄에는 어떤 명분이 있더라도 예외 없이 엄격한 공권력을 집행해야 한다.",
    description:
      "억울한 사정이나 사회적 명분이 있더라도 법을 어긴 행동에는 예외 없이 엄격하게 대응해야 질서가 선다는 입장과, 상황과 배경을 고려해 대화와 유연한 대처를 우선해야 한다는 입장을 비교합니다.",
  },

  // style (원칙 +1 / 실용 -1)
  {
    id: "Q19",
    axis: "style",
    direction: 1,
    weight: 1.0,
    isTiebreaker: false,
    text: "지지율이 떨어지거나 반발이 크더라도 정치인은 자신이 옳다고 믿는 핵심 가치와 공약을 타협 없이 지켜야 한다.",
    description:
      "여론의 반발이 있더라도 처음 내세운 소신과 원칙을 끝까지 밀고 가는 정치인이 신뢰할 만한지, 민심과 현실 상황에 맞춰 유연하게 방향을 수정하는 정치인이 나은지에 대한 질문입니다.",
  },
  {
    id: "Q20",
    axis: "style",
    direction: -1,
    weight: 1.0,
    isTiebreaker: true,
    text: "이상적인 정책이 대립 끝에 표류하는 것보다, 반대 측과 일부 타협하더라도 당장 실행 가능한 절충안을 만드는 편이 낫다.",
    description:
      "원하는 바를 100% 얻지 못하더라도 반대 진영과 합의해 절반이라도 당장 바꾸는 것이 나은지, 어설픈 타협보다는 시간이 걸려도 제대로 된 원안을 지키는 것이 나은지 묻습니다.",
  },
  {
    id: "Q21",
    axis: "style",
    direction: 1,
    weight: 1.0,
    isTiebreaker: false,
    text: "뿌리 깊은 사회 문제를 풀려면 기존 제도를 조금씩 손보는 것보다 원칙을 바로 세우는 과감한 구조 개혁이 필요하다.",
    description:
      "큰 부작용이나 갈등이 따르더라도 판을 크게 바꾸는 근본 개혁이 필요한지, 충격을 줄이면서 현실적으로 가능한 부분부터 조금씩 개선해 나가는 점진적 접근이 나은지 묻습니다.",
  },
  {
    id: "Q22",
    axis: "style",
    direction: -1,
    weight: 1.0,
    isTiebreaker: false,
    text: "정책을 평가할 때는 어떤 이념이나 명분에서 출발했는지보다 실제 민생 지표와 비용 대비 효과가 개선되었는지가 중요하다.",
    description:
      "정책을 평가할 때 '정의롭고 올바른 방향인가'라는 명분보다, '실제로 돈이 덜 들고 삶이 나아졌는가'라는 체감 성과와 효율을 더 중요하게 보는지 묻습니다.",
  },
  {
    id: "Q23",
    axis: "style",
    direction: 1,
    weight: 1.0,
    isTiebreaker: false,
    text: "업무 능력이나 추진력이 뛰어난 인사라도 도덕적 흠결이나 원칙 위반이 드러났다면 공직을 맡겨서는 안 된다.",
    description:
      "장관이나 고위 공직자를 뽑을 때 일 잘하는 실무 능력과 성과가 아무리 뛰어나도 도덕성 기준을 엄격히 적용해야 하는지, 일정 수준의 흠결보다 실제 업무 능력을 더 비중 있게 볼 수 있는지 묻습니다.",
  },
  {
    id: "Q24",
    axis: "style",
    direction: -1,
    weight: 1.0,
    isTiebreaker: false,
    text: "외교나 경제 위기 대응에서는 기존 원칙을 고수하기보다 국익과 현실 여건에 따라 입장을 유연하게 바꿀 수 있어야 한다.",
    description:
      "다른 나라와의 관계나 경제 위기 상황에서 가치·동맹·약속 같은 일관된 원칙을 지키는 것이 중요한지, 그때그때 우리나라에 실질적 이익이 되는 쪽으로 전략을 유연하게 바꾸는 것이 중요한지 묻습니다.",
  },
] as const;

export const QUESTIONS_BY_ID: Record<QuestionId, Question> =
  ALL_QUESTIONS.reduce(
    (acc, question) => {
      acc[question.id] = question;
      return acc;
    },
    {} as Record<QuestionId, Question>
  );

export const ROUND_ROBIN_ORDER: readonly QuestionId[] = [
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
] as const;

/**
 * 라운드 로빈 교차 출제 순서가 적용된 24문항 배열
 */
export const QUESTIONS: readonly Question[] = ROUND_ROBIN_ORDER.map(
  (id) => QUESTIONS_BY_ID[id]
);
