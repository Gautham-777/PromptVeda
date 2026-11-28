import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PromptBuilder } from "../../../components/prompt-builder";
import { ProWaitlist } from "../../../components/pro-waitlist";
import { prompts } from "../../../lib/prompts";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return prompts.map(({ slug }) => ({ slug }));
}

async function getPrompt(params: PageProps["params"]) {
  const { slug } = await params;
  const prompt = prompts.find((item) => item.slug === slug);
  if (!prompt) notFound();
  return prompt;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { title, description, slug } = await getPrompt(params);
  const url = `/prompts/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: "PromptVeda" },
  };
}

export default async function PromptPage({ params }: PageProps) {
  const prompt = await getPrompt(params);
  return (
    <main data-audience={prompt.audience} className="theme hero-glow">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <Link href={prompt.audience === "student" ? "/?audience=student" : "/"} className="text-sm font-medium text-zinc-300 hover:text-(--accent)">
          Back to prompt library
        </Link>
        <div className="mt-7 mb-8">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-md bg-(--accent-soft) px-2 py-1 text-xs font-medium text-(--accent)">{prompt.category}</span>
            {prompt.isPro && <span className="rounded-md border border-amber-400/30 px-2 py-1 text-xs font-semibold text-amber-300">PRO</span>}
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">{prompt.title}</h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-zinc-300">{prompt.description}</p>
        </div>
        <PromptBuilder key={prompt.slug} template={prompt.template} variables={prompt.variables} />
        <section aria-labelledby="comparison-heading" className="mt-8">
          <h2 id="comparison-heading" className="mb-4 text-2xl font-semibold tracking-tight">Before vs. After</h2>
          <div className="grid overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 sm:grid-cols-2">
            <article className="p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-zinc-300">Basic Prompt</h3>
              <p className="mt-3 whitespace-pre-wrap text-base leading-relaxed text-zinc-300">{prompt.beforeExample}</p>
            </article>
            <article className="border-t border-zinc-800 bg-(--accent-soft) p-5 sm:border-t-0 sm:border-l sm:p-6">
              <h3 className="text-sm font-semibold text-(--accent)">Crafted Result</h3>
              <p className="mt-3 whitespace-pre-wrap text-base leading-relaxed text-zinc-100">{prompt.afterExample}</p>
            </article>
          </div>
        </section>
        {prompt.isPro && <ProWaitlist />}
      </div>
    </main>
  );
}
