import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dictum | Radiology worklist",
  description: "A local prototype for managing radiology studies and dictation drafts.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="min-w-[320px]">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
