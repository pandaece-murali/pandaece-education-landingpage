import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "PANDAeCe — Education Growth Marketing",
  description: "PANDAeCe helps education brands grow student admissions through performance marketing, lead generation, and marketing automation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <Script
          src="https://crm.pandaece.com/js/external-tracking.js"
          data-tracking-id="tk_c8115cbbe8574c6eb5fee47615eb895c"
        />
      </body>
    </html>
  );
}
