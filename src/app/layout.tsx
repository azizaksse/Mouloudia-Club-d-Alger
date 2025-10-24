import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "مولودية الجزائر 1921 | البيت الرقمي",
  description:
    "التجربة الرقمية الحديثة لجماهير مولودية الجزائر: أخبار، نتائج مباشرة، تذاكر، وتحليلات بالعربية.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} antialiased`}>
        <div className="relative flex min-h-screen w-full justify-center bg-page-gradient px-4 py-10 sm:px-8 lg:px-12">
          <div className="relative z-10 w-full max-w-[1320px] rounded-[var(--radius-xl)] border border-white/10 bg-surface-overlay px-4 py-10 shadow-[0_35px_120px_rgba(5,40,24,0.35)] sm:px-10 lg:px-14">
            {children}
          </div>
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-24 right-10 h-64 w-64 rounded-full bg-[rgba(30,180,122,0.25)] blur-[90px]" />
            <div className="absolute -bottom-16 left-16 h-72 w-72 rounded-full bg-[rgba(255,90,110,0.18)] blur-[110px]" />
          </div>
        </div>
      </body>
    </html>
  );
}
