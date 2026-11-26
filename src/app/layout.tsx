import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "정치 성향 MBTI 테스트",
  description:
    "24개의 한국 사회 이슈 문항으로 나의 정치 성향을 4개 축, 16개 유형으로 알아보는 테스트",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${notoSansKR.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-100 text-slate-900 font-sans break-keep">
        <div className="min-h-dvh w-full flex justify-center sm:items-center sm:px-4 sm:py-8">
          <div className="w-full max-w-[480px] min-h-dvh sm:min-h-[680px] bg-white sm:rounded-3xl sm:border sm:border-slate-200/80 sm:shadow-sm flex flex-col overflow-x-clip">
            <main className="flex-1 flex flex-col px-5 py-6 sm:px-7 sm:py-8">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
