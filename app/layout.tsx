import type { Metadata } from "next";
import Footer from "./_components/Footer";
import Header from "./_components/Header";
// 글씨체 Pretendard: 화면에 필요한 글자만 나눠서 불러오는 버전
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "STUDIO TAMA — Space and Visual",
    template: "%s — STUDIO TAMA",
  },
  description:
    "Studio TAMA is a Seoul-based interior and spatial branding studio that reveals ideas through bold visuals and the language of space.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-paper pt-16 font-sans md:pt-20 text-ink">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
