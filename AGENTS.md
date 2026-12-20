# craveytrain.com

Personal website for Mike Cravey. Blog posts, now page system with archives, colophon history, and uses page. Built with Eleventy.

## Goal

Semantic HTML first. Every page is complete, readable, and navigable with no CSS and no JavaScript. Style gets built on top of that markup over time, tag selectors first.

## Tech Stack

- Eleventy 3.0 (ESM config; `type: "module"` in package.json)
- No CSS or JavaScript yet. CSS, when added: plain CSS with custom properties, no preprocessor.
- No TypeScript
- No build step beyond Eleventy

## Commands

- `npm run dev`, Eleventy dev server with live reload
- `npm run build`, production build to `_site/`
- `npm run lint`, ESLint autofix
- `npm run format`, Prettier write

Pre-commit hook (husky + lint-staged) runs ESLint and Prettier on staged files.

## Principles

1. **Small as possible**. Minimize code footprint. Every line should earn its place.
2. **No unnecessary code**. If it's not used, delete it. No "just in case" retention.
3. **Style the defaults**. Tag selectors first. HTML elements should look right without classes.
4. **Components on top**. Classes exist for variations and compositions, not base styling.

These principles apply to CSS, markup, and configuration. When in doubt, remove.

```css
/* Good: tag selector first, class for variation */
blockquote {
	/* base styles */
}
blockquote.pull {
	/* pull-quote variant */
}

/* Avoid: class doing work the tag should do */
.quote {
	/* redundant with blockquote */
}
```

## Markup

- Choose the element for what the content is. A `<div>` or `<span>` needs a job, such as carrying a microformat.
- Classes are for microformats and for style variations, never for base styling.
- One `<h1>` per page, and no skipped heading levels.
- A set of links is a list.
- A title with a tagline is an `<hgroup>`.
- A date is a `<time>` with a date-only `datetime` (`YYYY-MM-DD`).
- The same content is marked up the same way everywhere. A post in a list is the same on the home page, the posts index, and a tag page: title, excerpt, tags, date.

## Microformats

Microformat classes (`h-*`, `p-*`, `u-*`, `dt-*`, `e-*`) and `rel="me"` links are load-bearing: other sites and tools read them. Don't rename, move, or drop them when changing markup or adding style.

## Accessibility

- Real landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`.
- Decorative elements carry `aria-hidden="true"`. Anything meaningful has a text name.
- Light and dark follow the OS preference.
- No skip link while the header is only the site title and a few links.

## Key Decisions

- Static pages over client-side JavaScript: tag pages are built, not filtered in the browser
- `site/now/` holds only dated entries (`YYYY-MM-DD.md`, no front matter); anything else placed there gets published as an entry

## Preview Server

After completing work in a worktree, start the dev server so Mike can review before merging.

1. **Install dependencies first.** Worktrees don't share `node_modules` with the main checkout, so each worktree needs its own install.
2. **Then start the server.**

```
cd <worktree-path> && npm install && npm run dev &
```

Eleventy auto-increments the port if 8080 is taken, so this is safe to run alongside the main checkout's dev server. The actual port is printed in the output. Capture it and include it in your Discord message and Dock PR comment.

## Testing

Manual browser review. No automated tests. Lint runs in the pre-commit hook and in CI (`npm run lint:ci`).

## Boundaries

**Never:**

- Break existing `/posts/<slug>/` URLs. The permalink structure is load-bearing for external links.
- Change any other public URL without asking.
- Add a build step beyond Eleventy (no bundler, no preprocessor)
- Add TypeScript or a CSS preprocessor
- Push directly to `main`. Use a feature branch and PR.

**Stay within:** Eleventy. No framework migration.
