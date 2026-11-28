"use client";

import { Braces, Check, ChevronDown, Copy, RotateCcw, SlidersHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Prompt } from "../lib/prompts";

const fieldClass = "w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-base text-zinc-100 placeholder:text-zinc-500";

export function PromptBuilder({ template, variables }: Pick<Prompt, "template" | "variables">) {
  const [defaults] = useState(() => Object.fromEntries(variables.map((variable) =>
    [variable.key, variable.type === "select" ? variable.options[0] ?? "" : ""],
  )));
  const [values, setValues] = useState(defaults);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const parts = template.split(/\{\{([^{}]+)\}\}/g).map((part, index) => {
    const variable = index % 2 ? variables.find(({ key }) => key === part) : undefined;
    if (!variable) return { text: index % 2 ? `{{${part}}}` : part, style: "" };

    const value = values[variable.key];
    return value.trim()
      ? { text: value, style: "rounded bg-(--accent-soft) text-(--accent)" }
      : { text: `[${variable.label}]`, style: "text-(--accent)/70" };
  });

  function clearCopyStatus() {
    clearTimeout(copyTimer.current);
    setCopyStatus("idle");
  }

  async function copyPrompt() {
    clearCopyStatus();
    try {
      await navigator.clipboard.writeText(parts.map(({ text }) => text).join(""));
      clearTimeout(copyTimer.current);
      setCopyStatus("copied");
      copyTimer.current = setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <section aria-labelledby="inputs-heading" className="min-w-0 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 sm:p-6">
        <h2 id="inputs-heading" className="flex items-center gap-2 text-lg font-semibold">
          <SlidersHorizontal className="size-5 text-(--accent)" aria-hidden="true" /> Prompt inputs
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {variables.map((variable) => {
            const id = `input-${variable.key}`;
            const control = {
              id,
              value: values[variable.key],
              onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
                setValues((current) => ({ ...current, [variable.key]: event.target.value }));
                clearCopyStatus();
              },
            };
            return (
              <div key={variable.key} className={variable.type === "textarea" ? "min-w-0 sm:col-span-2" : "min-w-0"}>
                <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-zinc-300">{variable.label}</label>
                {variable.type === "select" ? (
                  <div className="relative">
                    <select {...control} className={`${fieldClass} appearance-none pr-9`}>
                      {variable.options.map((option) => <option key={option}>{option}</option>)}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-zinc-400" aria-hidden="true" />
                  </div>
                ) : variable.type === "textarea" ? (
                  <textarea {...control} placeholder={variable.placeholder} rows={5} className={`${fieldClass} resize-y`} />
                ) : (
                  <input {...control} type="text" placeholder={variable.placeholder} className={fieldClass} />
                )}
              </div>
            );
          })}
        </div>
      </section>
      <section aria-labelledby="preview-heading" className="min-w-0 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 sm:p-6 lg:sticky lg:top-5">
        <h2 id="preview-heading" className="flex items-center gap-2 text-lg font-semibold">
          <Braces className="size-5 text-(--accent)" aria-hidden="true" /> Live preview
        </h2>
        <p className="mt-5 rounded-xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-sm leading-7 wrap-anywhere whitespace-pre-wrap text-zinc-300">
          {parts.map(({ text, style }, index) => <span key={index} className={style}>{text}</span>)}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={copyPrompt} className="inline-flex items-center gap-2 rounded-lg bg-(--accent) px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:brightness-110">
            {copyStatus === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copyStatus === "copied" ? "Copied!" : "Copy Prompt"}
          </button>
          <button type="button" onClick={() => { setValues(defaults); clearCopyStatus(); }} className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 px-4 py-2.5 text-sm font-semibold text-zinc-300 hover:bg-zinc-800">
            <RotateCcw size={16} aria-hidden="true" /> Reset
          </button>
        </div>
        <div role="status">
          {copyStatus === "copied" && <span className="sr-only">Prompt copied to clipboard.</span>}
          {copyStatus === "error" && <p className="mt-3 text-sm text-zinc-300">Clipboard access failed. Select and copy the preview text manually.</p>}
        </div>
      </section>
    </div>
  );
}
