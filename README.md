# PromptVeda

Copy `.env.example` to `.env.local`. Set `SITE_URL` to the public HTTPS origin at build time so canonical URLs, Open Graph URLs, the sitemap, and crawler rules use the production domain. Without it, local URLs are used and robots.txt disallows crawling.

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from your Supabase project's Connect dialog. Apply `supabase/migrations/20261128000000_create_waitlist.sql` to that project using your migration workflow or the Supabase SQL Editor. The migration allows public signup inserts while restricting access to stored addresses.

Run `npm install` and `npm run dev` for local development. Use `npm run build` to generate a production build.
