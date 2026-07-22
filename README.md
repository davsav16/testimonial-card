# Testimonial Card

A production-minded implementation of the **Testimonial Card** challenge from
[GreatFrontend](https://www.greatfrontend.com/projects/s/typescript-implementation-with-next-js-and-tailwind-0e1054b7). The brief is a single card, but
it's built the way a component would be built inside a real design system —
clear layers, reusable primitives, server-first data, and accessibility treated
as a requirement rather than a nice-to-have.

The goal of this repo isn't just "make the card look right." It's to show the
*thinking* behind a component: where logic lives, why the boundaries are drawn
where they are, and how each stretch goal was reasoned through.

---

## Stack

| Concern        | Choice                                    | Why |
| -------------- | ----------------------------------------- | --- |
| Framework      | **Next.js 16** (App Router)               | Server Components by default — data renders on the server for fast, complete, SEO-friendly first paint |
| Language       | **TypeScript** (strict)                   | Typed data contracts from the data layer all the way to the component props |
| Styling        | **Tailwind CSS v4**                       | CSS-first config (`@theme` in `globals.css`), no `tailwind.config.js` |
| Fonts          | **`next/font` (Noto Sans)**               | Self-hosted, zero layout shift, no request to Google at runtime |
| Images         | **`next/image`**                          | Automatic resize + modern-format (WebP/AVIF) delivery |
| Caching        | **Cache Components (`use cache`)**         | The data layer is cached at the source, so the landing page is effectively static |

---

## Architecture & decisions

The whole point of this repo is the **separation of concerns**. Nothing here is
accidental; each folder answers a different question.

```
app/
  page.tsx                       # Server Component — awaits data, maps cards
  layout.tsx                     # Root layout: fonts, metadata, page shell
  components/
    LayoutContainer.tsx          # The gradient page shell
    TestimonialCard/             # The feature component (Server Component)
    ExpandableText/              # A reusable interactive primitive (Client Component)
lib/
  testimonials/                  # Feature-scoped data-access layer (DAL)
    types.ts                     # The Testimonial contract
    data.ts                      # Seed data (swap for a real source later)
    api.ts                       # getTestimonial() — the cached async "API" seam
  utils/
    truncate.ts                  # Generic, framework-agnostic helper
```

### 1. A data-access layer instead of fetching in the component

Data is never fetched inside a component. Instead there's a **data-access layer**
under `lib/testimonials/` that exposes an async `getTestimonial()` function. The
page is a Server Component that simply `await`s it:

```tsx
const { testimonials } = await getTestimonial();
```

Why this matters:

- **It's a seam, not a shortcut.** Today `getTestimonial()` returns seed data;
  tomorrow it can `fetch` a CMS or hit a database, and **not a single caller
  changes.** The component depends on the *contract* (`Testimonial`), never the
  source.
- **Server-first.** Because the page renders on the server, the testimonials are
  in the initial HTML — great for SEO and perceived speed, with no client-side
  loading spinner for the primary content.
- **Cached at the source.** `getTestimonial()` is marked with `use cache`, so a
  marketing landing page serves this content essentially statically.

### 2. Feature-scoped vs. generic utilities

There's a deliberate split between **feature code** and **generic code**:

- `lib/testimonials/` is everything that only makes sense for testimonials — the
  type, the data, the API. It lives *with* its feature.
- `lib/utils/` is for genuinely reusable primitives. `truncate()` doesn't know
  anything about testimonials; it's a pure string helper with an options-object
  signature (`truncate({ value, maxLength })`) so call sites read clearly and new
  options can be added without breaking existing calls.

This is the same instinct a design system runs on: **shared primitives at the
bottom, feature-specific code at the edges.**

### 3. Server components by default, client islands only where needed

`TestimonialCard` is a **Server Component** — it ships zero JavaScript. The one
piece that genuinely needs interactivity, the "Read more / Read less" disclosure,
is isolated into `ExpandableText`, a small **Client Component island**. The
expensive default (server rendering) is the norm; the client bundle only grows
for the behavior that actually requires it.

`ExpandableText` is also built as a **reusable primitive**, not a one-off: it
takes `text`, `maxLength`, and an `expandable` flag, so the same component powers
both a hard-truncated label and an animated expand/collapse.

---

## Stretch goals — how they were reasoned through

The challenge lists three stretch goals. Each was treated as a design problem,
not a checkbox.

### Handle long strings
- Names are truncated at a fixed length with an ellipsis via the `truncate()`
  util.
- Long testimonial content collapses behind a **"Read more" disclosure** with a
  smooth open/close animation done with the pure-CSS `grid-template-rows: 0fr → 1fr`
  technique — **no JavaScript height measurement.**
- `wrap-break-word` guards against pathological unbroken tokens so nothing
  overflows the fixed-width card.

### Performance
- Server-rendered + cached content for a fast, complete first paint.
- `next/image` for automatic image optimization; `next/font` for self-hosted,
  layout-shift-free type.
- Client JavaScript limited to the single interactive island.

### Accessibility & semantics
- Semantic structure: `<figure>` / `<blockquote>` for the quote and `<cite>` for
  the author.
- Meaningful `alt` text derived from the person's name.
- The disclosure is **correct for assistive tech**: the collapsed text is removed
  from the accessibility tree (`inert` + `aria-hidden`) so screen readers don't
  read hidden content, `aria-expanded` reflects the true state, and `aria-controls`
  links the toggle to the region it controls.
- Animations respect `prefers-reduced-motion`.

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # eslint
npx tsc --noEmit  # type-check
```

---

## Where it would go next

Because the boundaries are already in place, the obvious extensions are cheap:

- **Real data** — replace the seed array in `lib/testimonials/data.ts` with a
  CMS/DB call inside `getTestimonial()`. No component changes.
- **Pagination / "see more"** — the `getTestimonial()` contract can grow a `page`
  argument and return `hasMore`, driving a client-side load-more island with its
  own pending state.
- **Grapheme-safe truncation** — `truncate()` currently counts UTF-16 code units;
  swapping to `Intl.Segmenter` would make it emoji-safe.
