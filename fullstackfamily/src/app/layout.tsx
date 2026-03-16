import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "FullstackFamily - 풀스택 개발자를 위한 학습 플랫폼",
  description: "전문 강사들과 함께하는 체계적인 풀스택 개발 교육으로 당신의 개발 목표를 달성하세요",
  keywords: ["풀스택", "개발자", "교육", "강의", "React", "Node.js", "JavaScript", "TypeScript"],
  authors: [{ name: "FullstackFamily" }],
  openGraph: {
    title: "FullstackFamily - 풀스택 개발자를 위한 학습 플랫폼",
    description: "전문 강사들과 함께하는 체계적인 풀스택 개발 교육으로 당신의 개발 목표를 달성하세요",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
