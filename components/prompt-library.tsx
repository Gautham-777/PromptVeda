"use client";

import { Clapperboard, GraduationCap, LibraryBig, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Audience, Prompt } from "../lib/prompts";

const audiences = [
  { value: "filmmaker", label: "Filmmaker Studio", icon: Clapperboard },
  { value: "student", label: "Student Hub", icon: GraduationCap },
] as const;

export function PromptLibrary({ prompts, initialAudience }: { prompts: Prompt[]; initialAudience: Audience }) {
  const [audience, setAudience] = useState<Audience>(initialAudience);
  const [category, setCategory] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const audiencePrompts = prompts.filter((prompt) => prompt.audience === audience);
  const categories = [...new Set(audiencePrompts.map((prompt) => prompt.category))];
  const query = search.trim().toLowerCase();
  const visiblePrompts = audiencePrompts.filter((prompt) =>
    (category === null || prompt.category === category) &&
    [prompt.title, prompt.description, prompt.category, ...prompt.targetModels].some((value) =>
      value.toLowerCase().includes(query),
    ),
  );

  function switchAudience(nextAudience: Audience) {
    if (nextAudience === audience) return;
    setAudience(nextAudience);
    setCategory(null);
    const url = new URL(window.location.href);
    if (nextAudience === "student") url.searchParams.set("audience", "student");
    else url.searchParams.delete("audience");
    window.history.replaceState(null, "", url);
  }

  return (
    <main className="theme" data-audience={audience}>
      <section className="hero-glow border-b border-zinc-800 px-5 py-14 text-center sm:py-20">
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          Build a better <span className="text-(--accent)">AI prompt.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          {audience === "filmmaker"
            ? "Shape cinematic shots and plan production with prompts you can customize."
            : "Explore free prompts for exam prep, research, and academic writing."}
        </p>
        <div role="group" aria-label="Audience" className="mt-8 inline-flex max-w-full gap-1 rounded-xl border border-zinc-800 bg-zinc-950 p-1">
          {audiences.map(({ value, label, icon: Icon }) => (
            <button key={value} type="button" aria-pressed={audience === value} onClick={() => switchAudience(value)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-transparent px-2.5 py-2.5 text-sm font-medium text-zinc-400 hover:text-white aria-pressed:border-(--accent-border) aria-pressed:bg-(--accent-soft) aria-pressed:text-(--accent) sm:px-4">
              <Icon className="size-4 shrink-0" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </section>
      <section aria-labelledby="library-heading" className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="library-heading" className="flex items-center gap-2.5 text-2xl font-semibold tracking-tight">
            <LibraryBig className="size-5 text-(--accent)" aria-hidden="true" /> Prompt library
          </h2>
          <label className="flex w-full items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-3 focus-within:border-(--accent) sm:w-64">
            <Search className="size-4 shrink-0 text-zinc-400" aria-hidden="true" />
            <span className="sr-only">Search prompts</span>
            <input type="search" placeholder="Search prompts…" value={search} onChange={(event) => setSearch(event.target.value)}
              className="w-full min-w-0 py-2.5 text-sm text-white outline-none placeholder:text-zinc-400" />
          </label>
        </div>
        <div className="my-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {[null, ...categories].map((value) => (
            <button key={value ?? "all"} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}
              className="rounded-full border border-zinc-800 px-3.5 py-1.5 text-sm text-zinc-300 hover:border-zinc-600 aria-pressed:border-(--accent-border) aria-pressed:bg-(--accent-soft) aria-pressed:text-(--accent)">
              {value ?? "All"}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{visiblePrompts.length} prompts found</p>
        {visiblePrompts.length ? (
          <ul className="grid gap-4 sm:grid-cols-2">
            {visiblePrompts.map((prompt) => (
              <li key={prompt.id}>
                <Link href={`/prompts/${prompt.slug}`} className="group flex h-full flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-5 transition-colors hover:border-(--accent-border) sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-(--accent-soft) px-2 py-1 text-xs font-medium text-(--accent)">{prompt.category}</span>
                    {prompt.isPro && <span className="rounded-md border border-amber-400/30 px-2 py-0.5 text-xs font-semibold text-amber-300">PRO</span>}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-white group-hover:text-(--accent)">{prompt.title}</h3>
                  <p className="mt-2 mb-5 grow text-base leading-relaxed text-zinc-300">{prompt.description}</p>
                  <ul aria-label="Target models" className="flex flex-wrap gap-1.5">
                    {prompt.targetModels.map((model) => (
                      <li key={model} className="rounded-full border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300">{model}</li>
                    ))}
                  </ul>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-dashed border-zinc-800 p-9 text-center text-zinc-300">
            No prompts match your filters.
          </p>
        )}
      </section>
    </main>
  );
}
