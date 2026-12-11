import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PANDAeCe — Education Growth Marketing",
  description: "PANDAeCe helps education brands grow student admissions through performance marketing, lead generation, and marketing automation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
