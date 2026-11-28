import { PromptLibrary } from "../components/prompt-library";
import { prompts } from "../lib/prompts";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home({ searchParams }: { searchParams: Promise<{ audience?: string | string[] }> }) {
  const { audience } = await searchParams;
  return <PromptLibrary prompts={prompts} initialAudience={audience === "student" ? "student" : "filmmaker"} />;
}
