<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# sagarshah.dev

Sagar Shah's portfolio, version 3, live at sagarshah.dev. It is one static page and its sections are anchors, so add no routes, API handlers, server actions or middleware.

Next.js 16, React 19, TypeScript, Tailwind CSS v4 and npm. Node 22.18 or newer, because the check scripts import `.ts` files directly.

## Commands

| Command | What to know |
|---|---|
| `npm run verify` | Run it before you call anything done. No CI does it for you. |
| `npm run lh:mobile`, `npm run lh:desktop` | Lighthouse, only after `npm run build` and `npm start`. If `/tokens` answers 200 you are on the dev server, and every number is wrong. Each build deletes the reports in `.next/lighthouse`. |
| `npm run icons:generate` | Rebuilds the icons in `public/` and `src/app/` after a change of colour or font. `verify` does not run it. |

- There is no test framework. The tests are small `node:assert` scripts in `scripts/`.
- `check-duration` fails on purpose from November 2027. Then update the "decade" copy and the limits in the script, never `src/lib/duration.ts`.
- Prettier runs in the editor only. Don't format the whole repo.

## Styles

Read [DESIGN.md](DESIGN.md) before you change how something looks.

- Colours, type, corners, shadows and borders live in `src/design/tokens.ts`. Sections read them from there and never write their own; `npm run verify` fails if they do.
- Layout classes (grid, flex, gap, columns) are written by hand in the section files, on purpose.
- No hex, `oklch()` or bracket values such as `p-[13px]` in any `.ts` or `.tsx` under `src/`. Take the nearest Tailwind step.
- There is no `tailwind.config`. The theme is `@theme` in `src/app/globals.css`, and a value Tailwind lacks gets a name there. A new text, tracking or shadow name also goes into `src/lib/cn.ts`, or it can be dropped without an error.
- A key added, renamed or removed in `typography` or `components` changes in `tokens.ts` and in DESIGN.md's front matter together.
- Typefaces are in `src/app/fonts.ts`.
- Sections take turns, grey and white, through `Section`'s `surface`, and neighbours never match. Don't trim their padding. Only Hero and Contact set their own.
- White sections stay plain, apart from Work's stages and About's prints. Never put a box inside a box. Work is the one exception: its windows stand on a stage.
- Work's stages and their movement are in `src/app/work.css`. Read the comment at its top before you change anything that moves there.
- The page is light only, so no `dark:` classes. The footer is the one dark surface and has its own tokens.

## Words

- All copy lives in `src/content/*.ts`, typed with `as const satisfies`. Copy written into a component never reaches `/llms.txt` or the search data.
- Content never imports from `src/components/`. It stores a string such as `icon: "github"`, and the component picks the icon.
- The footer finds its icons by the link's label. Rename one together with `BRAND_GLYPHS` in `site-footer.tsx`, or the icon disappears.
- A new section needs an entry in `SECTION_IDS`, that id on its component, and a link to it in `src/content/`.

## Keep it light

- Add no UI, animation or state library.
- Exactly three files are client components: `mobile-nav.tsx`, `copy-button.tsx` and `global-error.tsx`. Build everything else with plain HTML and CSS.
- Everything that moves sits behind `motion-safe:` or a reduced-motion query. The general switch misses delays and motion tied to scrolling.
- The first screen's headline and the sentence under it never start invisible. Fading them in delays the largest paint.
- Import pictures from `src/assets/`. `public/` is only for the app icons and the resume.
- Below the first screen, never use `loading="eager"` or `preload`, and keep the aspect class that sizes each `shot-defer` box.

## Traps

- **Don't delete or shorten code comments.** They hold measured contrast, browser quirks and "never do this" rules that stand nowhere else.
- Some comments name a `PHASE` file. That build journal is gone, from the git history too, so don't look for it.
- `NOW` from `src/lib/now.ts` is the only `new Date()` allowed. A second clock can differ between server and browser.
- `duration.ts` and `first-sentence.ts` in `src/lib/` import nothing, because their checks load them in plain Node.
- Keep `role="list"` on every list, and add it to new ones. Safari with VoiceOver needs it.
- `lucide-react` has no GitHub or X logo, and its `X` is the close cross. Use `src/components/icons/brand/`.
- `robots`, `sitemap`, the manifest and the social image are code in `src/app/`. Never add `robots.txt` or `sitemap.xml` to `public/`.
- Treat `next.config.ts` as frozen. Its comments give the reasons.
- `GOOGLE_ANALYTICS_ID` is the only environment variable. It is read on the server and never becomes `NEXT_PUBLIC_`.
- `cacheComponents` is off. For caching, read `node_modules/next/dist/docs/01-app/02-guides/caching-without-cache-components.md`.
- Write project text outside the `nextjs-agent-rules` markers. A Next.js update may overwrite what is between them.

## Still in the old look

The 404 and error pages, the social image and the icons. Each gets its own session: don't fix them in passing, and don't copy their style.
