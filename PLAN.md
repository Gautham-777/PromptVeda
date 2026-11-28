# PromptVeda implementation plan

Build the first release with Next.js App Router, TypeScript, and Tailwind CSS. The homepage serves two audiences. **Filmmaker Studio** highlights production workflows and the Pro Waitlist. **Student Hub** offers free academic prompts without a signup requirement.

## Proposed folder structure

```text
src/
  app/
    layout.tsx                 # Shared layout and default metadata
    globals.css                # Tailwind setup and shared styles
    page.tsx                   # Homepage and audience panels
    prompts/[slug]/page.tsx    # Prompt detail, builder, and output comparison
    api/waitlist/route.ts      # Filmmaker waitlist submission endpoint
    sitemap.ts                 # Homepage and published prompt URLs
    robots.ts                  # Crawler directives and sitemap URL
  components/
    audience-switcher.tsx      # Homepage tabs and their panels
    prompt-card.tsx            # Link to an individual prompt
    prompt-builder.tsx         # Variable fields, live preview, and copy action
    output-comparison.tsx      # Before and After examples
    pro-waitlist-form.tsx       # Email field and submission feedback
  lib/
    prompts.ts                 # Typed catalog and slug lookups
    render-prompt.ts           # Shared template substitution logic
    waitlist.ts                # Server-side persistence
```

## Homepage

- Use two keyboard-accessible tabs labeled **Filmmaker Studio** and **Student Hub**. Default to Filmmaker Studio. Support `/?audience=student` so the Student Hub can be bookmarked and shared.
- Each tab shows a short introduction and relevant prompt cards. Cards link to canonical prompt detail pages. Place the Pro Waitlist in the Filmmaker Studio panel and give the Student Hub a direct path to its free prompts.

## Interactive Prompt Builder

- Store each prompt with a slug, audience, title, description, template, ordered variable definitions, and Before and After examples. Variable definitions specify a stable key, display label, field type, required status, and options where applicable.
- Generate fields from the selected template. Filmmaker prompts might ask for `[Camera Movement]`, `[Lighting]`, and `[Subject]`. Student prompts might ask for `[Topic]` and `[Academic Level]`. Use selects for fixed choices and text fields for open input.
- Update the preview as users type. Keep unresolved placeholders visible and require all mandatory fields before copying. Remove any omitted optional clause cleanly. Use the Clipboard API for **Copy Prompt**, announce success or failure, and keep the preview selectable for manual copying.

## Prompt detail pages and SEO

- Pre-render published `/prompts/[slug]` pages from the catalog with `generateStaticParams`. Return a 404 for unknown slugs. Use `generateMetadata` for a unique title, description, canonical URL, and Open Graph metadata. Include detail pages in the sitemap and link to them from the homepage.
- Render the title, description, and example content on the server. Keep the interactive builder in a client component. Show **Before** and **After** side by side on wider screens and stack them on mobile. Use the same scenario for both outputs so visitors can see what changes when they use the structured prompt.

## Filmmaker Pro Waitlist

- Ask for an email address and explain that signup is for Pro launch updates. Show submission progress, a confirmation on success, and an actionable message on failure. Keep the entered email available for retry.
- Submit to `POST /api/waitlist`. Validate and normalize the email server-side, persist it with a signup timestamp, and use a uniqueness constraint so repeat submissions are safe. Leave the storage provider open until deployment requirements are known.

## Build order and acceptance checks

1. Scaffold Next.js and Tailwind, seed the prompt catalog, and build the homepage tabs. Check keyboard navigation, mobile layout, and the Student Hub deep link.
2. Build the shared prompt detail route and interactive builder. Check variable rendering and copying for both audiences, an unknown slug, page metadata, and sitemap coverage.
3. Connect the Pro Waitlist to persistent storage. Verify successful, duplicate, invalid, and failed submissions.
