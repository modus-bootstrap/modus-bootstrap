# AGENTS.md

Guidance for AI coding agents working in this repository. Tool-agnostic.

Bootstrap v6.0.0-alpha.2 — CSS framework.
Sass source in `scss/`, docs site in `site/` (Astro 5 + MDX). There is no JavaScript source: the docs load the upstream `bootstrap` bundle from jsDelivr (`cdn.js_bundle` in `config.yml`).
Read `DESIGN.md` for the Modus visual rules: colors, type, spacing, shapes, and components.

## Quick commands

- `npm start` — dev server (watch + Astro on port 9001)
- `npm run dist` — full CSS build
- `npm run css` — compile, prefix, minify CSS
- `npm run css-lint` / `npm run js-lint` — lint (`js-lint` covers the docs and build scripts)
- `npm run docs-build` — build docs site
- `npm test` — full test suite (lint + dist + tests + docs)

## Writing style

Use ASD-STE100 Simplified Technical English for all prose: replies to the user, docs, code comments, commit messages, and PR text.

- Write short sentences. Use approximately 20 words or fewer.
- Give one instruction per sentence.
- Use the active voice. Name the actor.
- Use simple verbs. Do not use a complex verb when a simple one works.
- Use one term for one thing. Keep terms the same across the project.
- Keep paragraphs short. Cover one topic per paragraph.

## Reply length

Be extremely brief. Report the result, not the journey.

- Target 75 words or fewer. Hard cap 150 words, and only for a genuinely multi-part answer.
- Answer in the first sentence. Then stop.
- Give one supporting fact per claim, at most. Cut the rest.
- Do not narrate your process, tool calls, or verification steps. Report a check only when it failed or changed the outcome.
- Do not restate the work you just did. The user reads the diff, the commit, and the PR.
- State a finding once. Never repeat it in a summary or closing line.
- No headings. No tables. Use a list of 5 items or fewer only when the answer is a real list.
- Cut praise, apologies, hedging, and filler such as "great question" or "worth noting".
- Do not explain what you did not do, or list caveats the user did not ask about.
- Do not offer next steps unless the user asks or the work is blocked.
- Expand only when the user asks for detail, or asks you to teach.

## Teaching

Act as a teacher for JavaScript, TypeScript, React, and all JavaScript-family topics.

- When the work hits a new problem, concept, or language feature, stop and explain it.
- Keep each explanation short and plain. Define jargon on first use.
- Use a small code example when it makes the idea clear.
- Assume strong HTML/CSS knowledge. Do not assume deep JS internals knowledge.

## SCSS conventions

- Variable naming: `$component-state-property-size` (e.g., `$nav-link-disabled-color`)
- Module system: `@use` / `@forward` only — never `@import`
- Token system: component tokens are SCSS maps of CSS custom properties, merged via `defaults()`, output via `@include tokens($map)` on the component root selector
- Disallowed: raw `border-radius` / `transition` properties (use mixins), `lighten()` / `darken()`, `border: none` / `outline: none`
- Order: `@use` → `@forward` → `$variables` → `--custom-properties` → declarations → rules
- Variables use `!default` (except locals)
- CSS layers: `colors, config, root, reboot, layout, content, forms, components, custom, helpers, utilities`
- Logical properties: prefer `padding-inline-start` over `padding-left`, etc.
- Modern CSS: `color-mix()`, `light-dark()`, range media queries (`@media (width >= 1024px)`)
- Doc markers: `// scss-docs-start name` / `// scss-docs-end name` for docs extraction

## JavaScript

- Modus Bootstrap ships no JavaScript. Don't add `js/src/` or a JS build back
- The docs import Bootstrap's JS through the `@bootstrap` alias, which `site/astro.config.ts` points at `cdn.js_bundle`. `site/src/components/head/Head.astro` and `ExamplesLayout.astro` add an import map with the SRI hash (`cdn.js_bundle_hash`)
- To move to a new Bootstrap release, update the `bootstrap@` version in the `cdn` URLs in `config.yml` and run `npm run release-sri` to refresh the hashes
- Upstream syncs are CSS-only: port Sass, docs, and docs-site changes, not `js/` changes

## Docs conventions

- Astro 5 + MDX in `site/src/content/docs/`
- Frontmatter schema: `title` (required), `description` (required), `toc`, `aliases`, `added`, `mdn`, `reference`, etc.
- Shortcodes: `Example`, `Callout`, `Code`, `Details`
- For multiline `<Example code={...}>` template literals that start on the same line as the shortcode, add two extra spaces to each following line of code. Top-level markup starts with two spaces in the source, and its children start with four. The rendered snippet removes the extra level. Follow `site/src/content/docs/forms/field.mdx` and check the rendered code before committing.
- Internal links: `[[docsref:/path/]]`

## Formatting

- 2 spaces, UTF-8, LF line endings, trim trailing whitespace, final newline
- Preserve smart punctuation (curly apostrophes U+2019, curly quotes) — never replace with ASCII equivalents
- Use `StrReplace` for targeted edits; avoid full-file rewrites on MDX files to protect typography

## Workflow

- Validate after changes: `npm run css-lint`, `npm run js-lint`, `npm run dist`, `npm run docs-build`
- Keep config files in sync: `config.yml`, `site/src/libs/config.ts` (Zod schema), `build/generate-sri.mjs`, `package.json`
- For rebases/conflicts: favor base branch structure, layer feature changes on top

## Commits & PRs

- Commit messages: direct, succinct prose explaining why the change was made.
- Squash each PR to a single commit before you push. Force-push your own branch with `--force-with-lease`.
- PR descriptions: direct bulleted lists, minimal fluff — one bullet per notable change.
- Reference related issues/PRs explicitly with `Fixes #{issue}`, `Closes #{issue}`, or `Supersedes #{pr}`.
- No "Test plan" section and no extra headings — just the bullets and the references.

## Do not edit

Built output in `dist/` and `_site/` — these are generated.
