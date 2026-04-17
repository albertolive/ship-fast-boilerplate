# ship-fast-boilerplate

Minimal Next.js 16 + Tailwind 4 landing page for validating product ideas fast. Pairs with [opportunity-radar](https://github.com/albertolive/opportunity-radar) — when the radar opens an issue with a new opportunity, you click **Use this template**, edit one JSON file, deploy. Live in under an hour.

## Why this exists

Most SaaS boilerplates ship auth + databases + payments + dashboards. For validation-stage landing pages, that's 90% dead weight. This one has:

- No auth, no database
- One file to edit per idea: `content/opportunity.json`
- Resend audience for email capture (3k emails/mo free)
- Dynamic Open Graph image from the same JSON
- Next.js 16 + React 19 + Tailwind 4 + Turbopack

~15 files total. `pnpm install && pnpm dev` to start. `vercel --prod` to ship.

## Use this template

Click **Use this template** on GitHub, or:

```bash
gh repo create my-next-idea --template albertolive/ship-fast-boilerplate --public
cd my-next-idea
pnpm install
cp .env.example .env.local   # fill in RESEND_API_KEY + RESEND_AUDIENCE_ID
pnpm dev
```

## Customize per landing page

Edit [`content/opportunity.json`](./content/opportunity.json):

```json
{
  "name": "Focus Timer Pro",
  "tagline": "A Pomodoro timer that actually helps you focus",
  "description": "Meta description for SEO, ~160 chars.",
  "problem": { "headline": "...", "points": ["..."] },
  "solution": { "headline": "...", "points": ["..."] },
  "features": [{ "title": "...", "body": "..." }],
  "faq": [{ "q": "...", "a": "..." }],
  "cta": { "primary": "Join the waitlist", "placeholder": "you@example.com", "success": "You're in." },
  "accentColor": "#6366f1",
  "twitter": "@yourhandle"
}
```

All components (Hero, Problem/Solution, Features, FAQ, OG image, page title) read from this file. The `accentColor` drives the CTA button, hero gradient, and OG image. **No other files need editing for a new landing page.**

## Deploy

```bash
vercel --prod
```

Set env vars in the Vercel dashboard:
- `RESEND_API_KEY` (from https://resend.com/api-keys)
- `RESEND_AUDIENCE_ID` (from https://resend.com/audiences)
- `NEXT_PUBLIC_SITE_URL` (e.g., `https://my-idea.vercel.app`) — used for metadata

Without Resend env vars the waitlist route runs in "stub" mode: accepts submissions but does not persist. Useful for preview deploys.

## Project layout

```
├── content/
│   └── opportunity.json          # ← the only file you edit per idea
├── src/
│   ├── app/
│   │   ├── layout.tsx            # metadata + font + accent colour
│   │   ├── page.tsx              # composes landing sections
│   │   ├── opengraph-image.tsx   # dynamic OG from opportunity.json
│   │   ├── thanks/page.tsx       # post-signup confirmation
│   │   └── api/waitlist/route.ts # POST → Resend audience
│   ├── components/
│   │   ├── Hero.tsx
│   │   ├── ProblemSolution.tsx
│   │   ├── Features.tsx
│   │   ├── FAQ.tsx
│   │   └── WaitlistForm.tsx
│   └── lib/
│       ├── opportunity.ts        # type + loader for opportunity.json
│       └── resend.ts             # Resend client
├── .env.example
└── package.json
```

## Scripts

```bash
pnpm dev         # Next dev server on localhost:3000
pnpm build       # production build
pnpm typecheck   # tsc --noEmit
pnpm lint        # eslint
```

## Extend it

- **More visual polish** → `pnpm dlx shadcn@latest init` to add shadcn/ui components; copy Magic UI (https://magicui.design) animations.
- **Analytics** → `pnpm add @vercel/analytics` then `<Analytics />` in `layout.tsx`.
- **Error tracking** → `pnpm dlx @sentry/wizard@latest -i nextjs`.
- **Validated** (≥50 waitlist signups in 7 days)? → add auth/DB/Stripe at that point. Don't speculate before.

## License

MIT.
