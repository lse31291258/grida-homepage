import type { Metadata, Viewport } from "next";
import { Gothic_A1, Nanum_Pen_Script, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

// 한글 글꼴은 용량이 커서 미리 불러오지 않습니다(preload: false).
const head = Gothic_A1({ weight: ["500", "700", "800"], variable: "--f-head", preload: false, display: "swap" });
const body = Noto_Sans_KR({ weight: ["400", "500", "700"], variable: "--f-body", preload: false, display: "swap" });
const pen = Nanum_Pen_Script({ weight: "400", variable: "--f-pen", preload: false, display: "swap" });

export const metadata: Metadata = {
  title: "그리다 | 홈페이지 제작",
  description: "기획부터 디자인, 개발, 오픈 뒤 관리까지. 우리 회사에 꼭 맞는 홈페이지를 그리다가 그려드립니다.",
  openGraph: {
    title: "그리다 | 홈페이지 제작",
    description: "홈페이지, 그리다가 그려드립니다. 무료 견적과 카카오톡 상담을 받아보세요.",
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1d3fd0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${head.variable} ${body.variable} ${pen.variable}`}>
      <body>{children}</body>
    </html>
  );
}
