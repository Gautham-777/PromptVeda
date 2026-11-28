const configuredUrl = process.env.SITE_URL?.trim();

export const siteUrl = new URL(new URL(configuredUrl || "http://localhost:3000").origin);
export const hasPublicSiteUrl = Boolean(configuredUrl);
