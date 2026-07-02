-- ================================================================
-- 4 mock briefs for testing — run in Supabase SQL Editor
-- Set is_published = false or delete when replacing with real data
-- ================================================================

-- 1. Lunchclub — Onboarding (Full App, Advanced)
INSERT INTO briefs (title, company_name, company_description, teaser, problem_statement, what_to_design, brief_type, difficulty, category, color, screens, resources, is_published)
VALUES (
  'Redesign the onboarding flow',
  'Lunchclub',
  'Lunchclub is an AI-powered networking platform (YC W20) that matches professionals for 1:1 video calls. Users sign up, fill in their background, and the algorithm matches them with one relevant person per week. Core user: mid-career professional trying to grow their network without cold LinkedIn DMs.',
  'Lunchclub drops 40% of new signups before they ever get their first AI-match. The flow asks too much, too soon — and the product''s value isn''t visible until the very end. Fix the first-run experience.',
  'Lunchclub''s onboarding is 8 steps long. Users are asked to connect LinkedIn, fill in professional background, set availability, select 12 interest tags, write a bio, and upload a photo — before seeing any evidence the product works. Internal data shows 40% drop-off, most abandonment at the interest tags step (step 4). The core value — a good AI match — isn''t demonstrated until after all 8 steps are complete.',
  'Redesign the Lunchclub onboarding from signup to first match confirmation. Platform: web, desktop-first. Target: reduce perceived effort so users see value before finishing setup. Deliverables: all onboarding steps, loading/transition states, error states, and the "your first match is ready" reveal. Out of scope: post-match scheduling flow.',
  'full-app', 'advanced', 'Product Design', '#4ECDC4',
  '[{"label": "Step 1: Signup", "url": "https://placehold.co/800x500/4ecdc4/000?text=Lunchclub+Signup"},{"label": "Step 4: Interest tags (most abandoned)", "url": "https://placehold.co/800x500/4ecdc4/000?text=Interest+Tags+Step"},{"label": "Dashboard after onboarding", "url": "https://placehold.co/800x500/4ecdc4/000?text=Post-onboarding+Dashboard"}]',
  '[{"name": "Lunchclub website", "type": "Link", "url": "https://lunchclub.com"},{"name": "YC company listing", "type": "Link", "url": "https://www.ycombinator.com/companies/lunchclub"}]',
  true
);

-- 2. Brex — Expense submission (Fix a Flow, Intermediate)
INSERT INTO briefs (title, company_name, company_description, teaser, problem_statement, what_to_design, brief_type, difficulty, category, color, screens, resources, is_published)
VALUES (
  'Fix the expense submission flow',
  'Brex',
  'Brex (YC W17) is a corporate card and spend management platform for startups and SMBs. Their core users are finance teams and employees who submit expenses. The product has grown from a simple corporate card to a full spend management suite — and the expense submission flow hasn''t kept up with that growth.',
  'Brex employees abandon expense reports halfway through. The submission flow spans 9 steps across 3 different screens, with a context switch mid-flow that loses users. Get it under 4 steps on a single screen.',
  'Brex''s expense submission requires users to: (1) navigate to the expenses tab, (2) find the right transaction, (3) click into the transaction, (4) switch to a separate "submit" modal, (5) add receipt image, (6) add memo, (7) select category, (8) add merchant details, (9) submit for approval. The context switch from the transaction view to the submission modal causes a ~30% abandonment. Finance teams report that employees frequently submit incomplete expenses or skip the receipt upload entirely because the flow feels too heavy.',
  'Redesign the Brex expense submission flow. Consolidate the 9-step process into a single, focused submission panel. Platform: web (desktop and tablet). Deliverables: the full submission flow from transaction selection to submitted confirmation, receipt upload interaction, form validation states, and empty state for no pending expenses. Out of scope: the approval workflow on the finance team side.',
  'one-pager', 'intermediate', 'Product Design', '#FF6B6B',
  '[{"label": "Current transaction list view", "url": "https://placehold.co/800x500/ff6b6b/000?text=Brex+Transaction+List"},{"label": "Expense submission modal", "url": "https://placehold.co/800x500/ff6b6b/000?text=Submission+Modal"},{"label": "Submitted confirmation", "url": "https://placehold.co/800x500/ff6b6b/000?text=Confirmation+State"}]',
  '[{"name": "Brex website", "type": "Link", "url": "https://brex.com"},{"name": "YC company listing", "type": "Link", "url": "https://www.ycombinator.com/companies/brex"}]',
  true
);

-- 3. Deel — Contractor onboarding (Full App, Beginner)
INSERT INTO briefs (title, company_name, company_description, teaser, problem_statement, what_to_design, brief_type, difficulty, category, color, screens, resources, is_published)
VALUES (
  'Redesign the contractor profile setup',
  'Deel',
  'Deel (YC W19) is a global payroll and compliance platform that lets companies hire contractors and full-time employees in 150+ countries. Their primary contractor users are freelancers and remote workers being onboarded by their clients. The product handles legal contracts, payment setup, and tax compliance.',
  'Deel contractors in 150+ countries struggle with a profile setup that feels like a legal compliance form rather than a welcome experience. 28% don''t complete payment details in their first session. Fix the first-time contractor setup.',
  'Deel''s contractor onboarding asks users to: complete identity verification, add banking details (varies by country), sign a contractor agreement, set up a tax profile, and add personal address — all before they can receive their first payment. The flow is structurally correct but feels like bureaucracy. The copy is legal-heavy, the progress indicators are unclear, and the system doesn''t explain why each piece of information is needed. Contractors from non-English speaking countries report the highest drop-off.',
  'Redesign the Deel contractor profile setup flow. Focus on making compliance feel human — progress clarity, contextual explanations for why each step matters, and a clear end goal. Platform: web (mobile-responsive required). Deliverables: the complete profile setup flow (4–6 steps), a progress indicator system, at least 3 different country-context states (e.g. India, US, Nigeria), and the "you''re all set" completion state. Out of scope: the payment processing itself, the client-side hiring flow.',
  'full-app', 'beginner', 'UI/UX', '#FFD166',
  '[{"label": "Contractor dashboard on first login", "url": "https://placehold.co/800x500/ffd166/000?text=Deel+First+Login"},{"label": "Banking details form", "url": "https://placehold.co/800x500/ffd166/000?text=Banking+Details"},{"label": "Contract signing step", "url": "https://placehold.co/800x500/ffd166/000?text=Contract+Signing"}]',
  '[{"name": "Deel website", "type": "Link", "url": "https://deel.com"},{"name": "YC company listing", "type": "Link", "url": "https://www.ycombinator.com/companies/deel"}]',
  true
);

-- 4. Linear — Empty state for new teams (Replicate, Beginner)
INSERT INTO briefs (title, company_name, company_description, teaser, problem_statement, what_to_design, brief_type, difficulty, category, color, screens, resources, is_published)
VALUES (
  'Design the zero-state experience',
  'Linear',
  'Linear (YC W19 alumni) is a project management tool used primarily by engineering and product teams. Known for its speed, keyboard-first UX, and opinionated design. Linear has become the de-facto standard for fast-moving startups. Their design language is minimalist, dark-mode-first, and precision-focused.',
  'Linear''s empty states for new teams are bare. A new workspace has no guidance, no orientation, no motivation to set things up. Teams either figure it out or churn. Design the zero-state experience that turns a blank workspace into an activated team.',
  'When a new team creates a Linear workspace, they land on an empty project board with a single line: "Create your first issue." There''s no context about what Linear is for, no suggested starting points, no team setup guidance. For solo users who self-discovered Linear, this works. For teams migrating from Jira or Asana, it''s disorienting. The activation rate for teams that complete their first sprint is 3x higher than teams that don''t — but the current zero-state gives no clear path to that first sprint.',
  'Design the zero-state and first-run experience for a new Linear team workspace. This includes: the empty project board state, a "get started" checklist or guided setup flow (max 3 steps), the state after the first issue is created, and the team invite flow. Match Linear''s existing design language (dark mode, mono type, minimal chrome). Deliverables: desktop web, dark mode. Out of scope: mobile, settings pages, billing.',
  'replicate', 'beginner', 'UI/UX', '#4ECDC4',
  '[{"label": "Linear empty project board", "url": "https://placehold.co/800x500/4ecdc4/000?text=Linear+Empty+Board"},{"label": "Linear issue detail (for reference)", "url": "https://placehold.co/800x500/4ecdc4/000?text=Issue+Detail+Reference"},{"label": "Linear team settings", "url": "https://placehold.co/800x500/4ecdc4/000?text=Team+Settings"}]',
  '[{"name": "Linear website", "type": "Link", "url": "https://linear.app"},{"name": "Linear changelog (for design language reference)", "type": "Link", "url": "https://linear.app/changelog"}]',
  true
);
