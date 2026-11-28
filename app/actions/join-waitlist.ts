"use server";

import { createWaitlistClient } from "../../lib/supabase/server";

type WaitlistResult = { ok: true } | { ok: false; message: string };

export async function joinWaitlist(email: string): Promise<WaitlistResult> {
  const normalized = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (normalized.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    return { ok: false, message: "Enter a valid email address." };
  }

  try {
    const supabase = await createWaitlistClient();
    const { error } = await supabase.from("waitlist").insert({ email: normalized });
    if (!error || error.code === "23505") return { ok: true };

    console.error("Waitlist insert failed", { code: error.code });
  } catch (error) {
    console.error("Waitlist request failed", { type: error instanceof Error ? error.name : "unknown" });
  }

  return { ok: false, message: "We couldn't save your signup. Please try again." };
}
