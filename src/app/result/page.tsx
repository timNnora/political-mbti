import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AxisBar } from "@/components/AxisBar";
import { ShareButtons } from "@/components/ShareButtons";
import { AXES, type PoleCode } from "@/data/axes";
import {
  isValidTypeCode,
  POLITICAL_TYPE_MAP,
  TYPE_GROUPS,
} from "@/data/types";
import { parseResultParams } from "@/lib/urlParams";

const DEFAULT_TITLE = "결과 확인 | 정치 성향 MBTI 테스트";
const DEFAULT_DESCRIPTION =
  "24개의 한국 사회 이슈 문항으로 알아보는 나의 정치 성향 유형 테스트";

export async function generateMetadata({
  searchParams,
}: PageProps<"/result">): Promise<Metadata> {
  const params = await searchParams;
  const rawType = typeof params.type === "string" ? params.type : undefined;

  if (rawType && isValidTypeCode(rawType)) {
    const typeInfo = POLITICAL_TYPE_MAP[rawType];
    const groupInfo = TYPE_GROUPS[typeInfo.group];
    const ogTitle = `나의 정치 성향은 '${typeInfo.code} - ${typeInfo.alias}'`;

    return {
      title: `${ogTitle} | 정치 성향 MBTI`,
      description: `${groupInfo.name} · ${typeInfo.description}`,
      openGraph: {
        title: ogTitle,
        description: typeInfo.description,
        type: "website",
      },
      twitter: {
        card: "summary",
        title: ogTitle,
        description: typeInfo.description,
      },
    };
  }

  return {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    openGraph: {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      type: "website",
    },
  };
}

function InvalidResultView() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-6 py-8 text-center">
      <div className="flex flex-col items-center gap-3">
        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 break-keep">
          결과 확인 불가
        </span>
        <h1 className="text-xl font-bold text-slate-900 break-keep">
          유효하지 않은 결과 링크입니다
        </h1>
        <p className="max-w-[320px] text-sm leading-relaxed text-slate-600 break-keep">
          링크 주소가 일부 누락되었거나 올바르지 않은 형식입니다. 홈 화면에서
          테스트를 새로 진행해 주세요.
        </p>
      </div>

      <div className="flex w-full flex-col gap-2.5">
        <Link
          href="/"
          className="flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-slate-800 active:scale-[0.99] break-keep"
        >
          홈으로 이동하기
        </Link>
        <Link
          href="/test"
          className="flex min-h-[52px] w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-[15px] font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-[0.99] break-keep"
        >
          테스트 바로 시작하기
        </Link>
      </div>
    </section>
  );
}

function ResultLoadingFallback() {
  return (
    <div className="flex flex-1 flex-col gap-5 py-4" aria-busy="true">
      <div className="h-44 w-full animate-pulse rounded-3xl bg-slate-100" />
      <div className="h-64 w-full animate-pulse rounded-3xl bg-slate-100" />
      <div className="h-28 w-full animate-pulse rounded-2xl bg-slate-100" />
    </div>
  );
}

async function ResultContent({
  searchParams,
}: {
  searchParams: PageProps<"/result">["searchParams"];
}) {
  const params = await searchParams;
  const parsed = parseResultParams(params);

  if (!parsed.ok) {
    return <InvalidResultView />;
  }

  const { type, sec, pct } = parsed.data;
  const typeInfo = POLITICAL_TYPE_MAP[type];
  const groupInfo = TYPE_GROUPS[typeInfo.group];
  const secondaryInfo = POLITICAL_TYPE_MAP[sec];
  const secondaryGroup = TYPE_GROUPS[secondaryInfo.group];

  return (
    <div className="flex flex-1 flex-col gap-6">
      <section
        className={[
          "flex flex-col gap-3 rounded-3xl border p-6 text-center",
          groupInfo.theme.cardBg,
          groupInfo.theme.cardBorder,
        ].join(" ")}
      >
        <div className="flex justify-center">
          <span
            className={[
              "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold break-keep",
              groupInfo.theme.badgeBg,
              groupInfo.theme.badgeText,
            ].join(" ")}
          >
            {groupInfo.code} 그룹 · {groupInfo.name}
          </span>
        </div>

        <p
          className={[
            "text-4xl font-extrabold tracking-widest tabular-nums",
            groupInfo.theme.accentText,
          ].join(" ")}
        >
          {typeInfo.code}
        </p>

        <h1 className="text-xl font-bold text-slate-900 break-keep">
          {typeInfo.alias}
        </h1>

        <p className="mt-1 text-sm leading-relaxed text-slate-700 break-keep">
          {typeInfo.description}
        </p>
      </section>

      <section className="flex flex-col gap-5 rounded-3xl border border-slate-200/80 bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 break-keep">
            4개 축 성향 분석
          </h2>
          <span className="text-[11px] font-medium text-slate-400 break-keep">
            45~55%는 밸런스 구간
          </span>
        </div>

        <div className="flex flex-col gap-5">
          {AXES.map((axis, index) => (
            <AxisBar
              key={axis.id}
              axis={axis}
              pctA={pct[axis.id]}
              dominantPoleCode={type[index] as PoleCode}
              accentBarBg={groupInfo.theme.barBg}
            />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50 p-4">
        <p className="text-xs font-semibold text-slate-500 break-keep">
          가장 가까운 또 다른 성향
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={[
              "inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-extrabold tracking-wider",
              secondaryGroup.theme.badgeBg,
              secondaryGroup.theme.badgeText,
            ].join(" ")}
          >
            {secondaryInfo.code}
          </span>
          <span className="text-[15px] font-bold text-slate-900 break-keep">
            {secondaryInfo.alias}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-slate-600 break-keep">
          {secondaryInfo.description}
        </p>
      </section>

      <section className="mt-auto flex flex-col gap-3 pt-1">
        <ShareButtons />
        <Link
          href="/"
          className="py-1 text-center text-xs font-medium text-slate-400 transition hover:text-slate-700 break-keep"
        >
          처음 화면으로 돌아가기
        </Link>
      </section>
    </div>
  );
}

export default function ResultPage({ searchParams }: PageProps<"/result">) {
  return (
    <Suspense fallback={<ResultLoadingFallback />}>
      <ResultContent searchParams={searchParams} />
    </Suspense>
  );
}
