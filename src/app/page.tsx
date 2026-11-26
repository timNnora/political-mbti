import Link from "next/link";
import { AXES } from "@/data/axes";

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-8">
      <div className="flex flex-col gap-6 pt-2 sm:pt-4">
        <div className="flex flex-col gap-3">
          <span className="inline-flex w-fit items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 break-keep">
            4개 평가 축 · 16가지 정치 성향 유형
          </span>
          <h1 className="text-[28px] font-bold leading-tight tracking-tight text-slate-900 break-keep">
            정치 성향 MBTI 테스트
          </h1>
          <p className="text-[15px] leading-relaxed text-slate-600 break-keep">
            24개의 한국 사회 핵심 이슈 문항을 통해 나의 경제·사회·국가·정치
            태도를 4개 축으로 분석하고 16가지 유형 중 내 성향을 알아보세요.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3.5">
            <p className="text-xs font-medium text-slate-500 break-keep">
              예상 소요 시간
            </p>
            <p className="mt-1 text-base font-bold text-slate-900 break-keep">
              약 3분
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3.5">
            <p className="text-xs font-medium text-slate-500 break-keep">
              문항 구성
            </p>
            <p className="mt-1 text-base font-bold text-slate-900 break-keep">
              총 24문항
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500 break-keep">
            4가지 분석 축
          </p>
          <ul className="grid grid-cols-2 gap-2.5">
            {AXES.map((axis) => (
              <li
                key={axis.id}
                className="rounded-xl bg-slate-50 px-3 py-2.5 text-xs"
              >
                <p className="font-semibold text-slate-800 break-keep">
                  {axis.name}
                </p>
                <p className="mt-1 text-slate-500 break-keep">
                  {axis.poleA.shortLabel}({axis.poleA.code}) ·{" "}
                  {axis.poleB.shortLabel}({axis.poleB.code})
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-3 pb-1">
        <Link
          href="/test"
          className="flex min-h-[54px] w-full items-center justify-center rounded-2xl bg-slate-900 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-slate-800 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 break-keep"
        >
          테스트 시작하기
        </Link>
        <p className="text-center text-xs leading-relaxed text-slate-500 break-keep">
          이 테스트는 개인정보나 응답 기록을 서버에 저장하지 않습니다.
        </p>
      </div>
    </div>
  );
}
