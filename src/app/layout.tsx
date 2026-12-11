import type { Metadata } from "next";
import { Fira_Code, Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-instrument",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fira-code",
});

export const metadata: Metadata = {
  title: "My first LLM call in Next.js",
  description: "A text box, a button and an answer from Claude streamed word by word.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${instrumentSerif.variable} ${firaCode.variable} scheme-light`}
    >
      <body className="min-h-dvh bg-canvas bg-[radial-gradient(ellipse_at_top,rgba(47,52,55,0.04),transparent_55%)] font-sans text-base leading-[1.6] text-ink selection:bg-ink/10">
        {children}
      </body>
    </html>
  );
}
