import type { Metadata } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";

const atkinsonHyperlegible = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-atkinson",
});

export const metadata: Metadata = {
  title: "Dictum | Radiology worklist",
  description: "A local prototype for managing radiology studies and dictation drafts.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${atkinsonHyperlegible.variable} min-w-[320px]`}
      data-theme="dark"
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
