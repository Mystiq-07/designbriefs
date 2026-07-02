# RealBrief — Project Context for Claude

## What this project is

**RealBrief** (branded as "Designbriefs" in the UI) is a paid design challenge platform for Indian designers. Designers pay to unlock real briefs from YC-backed companies, build case studies, and grow their portfolios.

- Live at: `http://localhost:3000` via `pnpm dev`
- Stack: Next.js 15 (App Router) + TypeScript + Tailwind CSS + shadcn/ui + Supabase + Framer Motion
- Payments: Razorpay (keys not yet filled in `.env.local`)
- Admin: `/admin` — gated to `mohankumar29632@gmail.com`

---

## Design system

The entire UI follows a strict **neo-brutalist** style. Never deviate from these rules:

- **Font**: `font-mono` everywhere — no sans-serif, no serif
- **Background**: `#FFFAF0` (warm off-white) as primary page bg; `white` for card surfaces
- **Borders**: `border-4 border-black` on cards/sections; `border-2 border-black` on buttons/tags
- **Corners**: `rounded-none` always — zero border radius
- **Shadows**: `shadow-[6px_6px_0px_0px_rgba(0,0,0)]` on hover; `shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]` for featured cards
- **Hover**: `-translate-y-1` lift + shadow on cards
- **Accent colors**:
  - Red `#FF6B6B` — advanced difficulty, CTA highlights
  - Yellow `#FFD166` — intermediate difficulty
  - Teal `#4ECDC4` — beginner difficulty
- **Headings**: `font-black font-mono uppercase` with tight `leading-none`
- **Labels/tags**: `font-mono text-xs uppercase tracking-widest`
- **Pricing**: Always in Indian Rupees (₹), amounts in paise in env vars (69900 = ₹699)

---

## Pricing model

| Plan | Price | What's included |
|---|---|---|
| Subscription | ₹399/mo | Showcase gallery, resources library, community feed — no briefs |
| One brief | ₹499 | Single brief, yours forever |
| Best value bundle | ₹599 one-time | 2 briefs + 2 months subscription |

Brief unlock price shown throughout UI: **₹699** (individual brief price from env var).

---

## App structure

```
app/
  page.tsx              — Homepage (hero, brief types, featured briefs, how-it-works, pricing)
  briefs/
    page.tsx            — Browse all briefs (fetches from Supabase, shows lock icon)
    [id]/               — Individual brief detail page
    full-app/           — Filtered view
    one-pager/          — Filtered view
    replicate/          — Filtered view
  dashboard/            — User dashboard (purchased briefs, submissions)
  account/              — Account settings + portfolio management
  admin/                — Admin dashboard (brief CRUD, content management)
  showcase/             — Community gallery of completed work
  resources/            — Curated design resources
  how-it-works/         — Explainer page
  (auth)/sign-in        — Sign in
  (auth)/sign-up        — Sign up

components/
  site-header.tsx       — Sticky nav, auth state, mobile menu (Framer Motion animated)
  site-footer.tsx       — Footer
  layout.tsx            — Main layout wrapper
  hero-cards.tsx        — Rotating brief preview cards on homepage hero (auto-cycles every 3.5s)
  reveal.tsx            — Framer Motion scroll-reveal wrappers: Reveal, RevealGroup, RevealItem
  BriefDetailClient.tsx — Client-side brief detail interactions
  auth-layout.tsx       — Wrapper for auth pages

lib/
  supabase/client.ts    — Browser Supabase client
  supabase/server.ts    — Server Supabase client (uses @supabase/ssr)
```

---

## Supabase schema (key tables)

- **briefs** — `id, title, company_name, company_logo_url, estimated_time, reference_url, brief_type, difficulty, category, color, is_published, created_at`
  - 8-section brief content (all locked): `the_company, the_user, the_problem, why_it_matters, your_task, constraints, what_good_looks_like, out_of_scope`
  - Media: `screens` (jsonb `[{label, url}]`), `resources` (jsonb `[{name, type, url}]`)
- **purchases** — `user_id, brief_id, status` (status = "completed" means unlocked)
- **submissions** — `brief_id, user_id, title, description, design_url, case_study_url`
- **profiles** — `id (= auth.users.id), username, full_name, bio, portfolio_url, avatar_url`

`brief_type` values: `replicate` | `one-pager` | `full-app`
`difficulty` values: `beginner` | `intermediate` | `advanced`

---

## Env vars (`.env.local`)

```
NEXT_PUBLIC_SUPABASE_URL=         # set
NEXT_PUBLIC_SUPABASE_ANON_KEY=    # set
SUPABASE_SERVICE_ROLE_KEY=        # set
ADMIN_EMAIL=mohankumar29632@gmail.com
NEXT_PUBLIC_RAZORPAY_KEY_ID=      # NOT set yet
RAZORPAY_KEY_SECRET=              # NOT set yet
NEXT_PUBLIC_BRIEF_PRICE=69900
NEXT_PUBLIC_SUBSCRIPTION_PRICE=39900
```

---

## What was last worked on

1. **Brief structure refactor** — Removed `teaser`, `company_description`, `problem_statement`, `what_to_design`. Replaced with 8-section structure: `the_company`, `the_user`, `the_problem`, `why_it_matters`, `your_task`, `constraints`, `what_good_looks_like`, `out_of_scope`. Also added `estimated_time` and `reference_url`.
2. **`migration-brief-structure.sql`** — Run this in Supabase SQL Editor to apply the schema changes to the live database.
3. **`BriefDetailClient.tsx`** — Detail page now renders all 8 sections when unlocked. Locked preview shows sections 01, 03, 05 blurred.
4. **`app/admin/page.tsx`** — New Brief form updated with all 8 labeled fields and placeholder copy.
5. **Homepage (`app/page.tsx`)** — Hero, brief type cards, featured briefs, how-it-works, pricing
6. **SiteHeader (`components/site-header.tsx`)** — Sticky nav, Supabase auth state, animated mobile menu

---

## Known gaps / next things to build

- Razorpay payment integration (keys not configured — payments blocked)
- Brief unlock flow (`/briefs/[id]` purchase button → Razorpay → webhook → insert into `purchases`)
- Admin dashboard (`/admin`) — needs brief creation/editing UI
- Dashboard (`/dashboard`) — user's unlocked briefs and submission tracking
- Showcase page — community gallery of submitted work
- Supabase RLS policies need to cover `purchases` table
