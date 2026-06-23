import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "FIFA 월드컵 2026 — 인터랙티브 팬 사이트",
  description:
    "2026 FIFA 월드컵 인터랙티브 팬 브랜드 사이트. 미국·캐나다·멕시코 공동 개최, 48개국 104경기.",
  openGraph: {
    title: "FIFA 월드컵 2026",
    description: "사상 최대 규모의 FIFA 월드컵을 인터랙티브하게 경험하세요.",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKR.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-noto-sans-kr)] bg-slate-950">
        {children}
      </body>
    </html>
  );
}
