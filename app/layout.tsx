import type { Metadata } from "next";
import Link from "next/link";
import { Aperture } from "lucide-react";
import { siteUrl } from "../lib/site-url";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: "PromptVeda | AI Prompt Library", template: "%s | PromptVeda" },
  description: "Customize AI prompts for filmmaking and academic work with PromptVeda.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased">
        <header className="border-b border-zinc-800">
          <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
            <Link href="/" className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-white">
              <span className="rounded-lg border border-zinc-700 bg-zinc-900 p-2">
                <Aperture size={19} aria-hidden="true" />
              </span>
              PromptVeda
            </Link>
            <Link href="/" className="text-sm font-medium text-zinc-400 hover:text-white">Prompt library</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
