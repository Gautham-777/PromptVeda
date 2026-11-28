"use client";

import { Check, Mail } from "lucide-react";
import { useActionState, useState } from "react";
import { joinWaitlist } from "../app/actions/join-waitlist";

type WaitlistState = Awaited<ReturnType<typeof joinWaitlist>> | null;

export function ProWaitlist() {
  const [email, setEmail] = useState("");
  const [result, submit, pending] = useActionState<WaitlistState, FormData>(
    async (_previous, formData) => {
      const value = formData.get("email");
      return joinWaitlist(typeof value === "string" ? value : "");
    },
    null,
  );

  return (
    <section aria-labelledby="waitlist-heading" className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-amber-400/25 bg-amber-400/5 p-5 sm:p-6">
      <div>
        <h2 id="waitlist-heading" className="flex items-center gap-2 text-lg font-semibold text-amber-300">
          <Mail size={18} aria-hidden="true" /> Join the Pro Waitlist
        </h2>
        <p className="mt-1 text-base text-zinc-300">Get launch updates for Filmmaker Studio Pro.</p>
      </div>
      <div role="status">
        {result?.ok && <p className="flex items-center gap-2 text-base font-medium text-amber-300"><Check size={18} aria-hidden="true" /> You're on the list!</p>}
      </div>
      {!result?.ok && (
        <form action={submit} aria-busy={pending} className="flex w-full max-w-full flex-wrap items-center gap-2 sm:w-auto">
          <label htmlFor="waitlist-email" className="sr-only">Email address</label>
          <input id="waitlist-email" name="email" type="email" autoComplete="email" required maxLength={254}
            value={email} onChange={(event) => setEmail(event.target.value)} readOnly={pending} placeholder="Email address"
            className="min-w-0 flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-base sm:w-56" />
          <button type="submit" disabled={pending} className="rounded-lg bg-amber-300 px-4 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-200 disabled:opacity-60">
            {pending ? "Joining…" : "Join waitlist"}
          </button>
          {result && !pending && <p role="alert" className="w-full text-sm text-red-300">{result.message}</p>}
        </form>
      )}
    </section>
  );
}
