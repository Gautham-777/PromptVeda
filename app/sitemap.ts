import type { MetadataRoute } from "next";
import { prompts } from "../lib/prompts";
import { siteUrl } from "../lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: new URL("/", siteUrl).href },
    ...prompts.map(({ slug }) => ({ url: new URL(`/prompts/${slug}`, siteUrl).href })),
  ];
}
