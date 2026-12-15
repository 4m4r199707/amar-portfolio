# CLAUDE.md — amar-portfolio

Personal portfolio of **Amar Kumara**. Static Next.js site, served by Nginx on his
Oracle VM and deployed by GitHub Actions (GitHub Pages is switched off).

- Live: https://buildwithamar.com
- Repo: https://github.com/4m4r199707/amar-portfolio
- Owner works on **Windows / PowerShell** (give PowerShell commands, not bash, when he runs them).

---

## 1. Current state (as of 2026-12-09)

The site was fully redesigned in a claude.ai session. Four commits sit on top of the
original `f15910d logo fixes`:

| Commit | What |
|---|---|
| `4d34ff1` | Redesign: Nothing-inspired dot-matrix theme, all sections, single next.config.js, Next 14.2.35 |
| `7c1817d` | CV download, email, LinkedIn; experience filled from CV |
| `589021f` | Content from LinkedIn: roles, internships, certifications, About |
| `1df9afa` | Projects from local repos: FinCircle scale, PR reviewer v1/v2, Risk Monitor, K8s lab |

Plus the commit that adds this file. All of it is pushed. Every push to `main` deploys
to https://buildwithamar.com (~2 min, see the Actions tab) — see section 9.

---

## 2. Stack

- **Next.js 14.2.35** (App Router), **React 18**, static export (`output: "export"`).
- Plain CSS in `app/globals.css` (only `@tailwind base` is used, for the reset —
  no Tailwind utility classes in components).
- Fonts are self-hosted via **@fontsource**: `doto` (dot-matrix display),
  `space-grotesk` (body), `space-mono` (labels). No Google Fonts requests.
- No UI libraries, no animation libraries. Animations are CSS keyframes +
  one IntersectionObserver (`Reveal`) + one canvas (`DotPortrait`).
- **One exception: `three`** (three.js), used only by `DotGlobe.jsx` and loaded with a
  dynamic `import("three")` when the Contact section nears the viewport — it must stay
  out of the first-load bundle (check `First Load JS` for `/` stays ~100 kB after a build).

```
npm install
npm run dev                      # http://localhost:3000
npm run build                    # production export → out/  (served from the domain root)
npm run lint
```

Stop `npm run dev` before `npm run build` — they share `.next/` and the build fails
with `PageNotFoundError: /_error` if both run at once.

To preview the production build:
```powershell
npm run build
cd out; python -m http.server 8090   # open http://localhost:8090/
```

---

## 3. File map

```
app/
  data/profile.js        ← ALL CONTENT LIVES HERE. Edit this, not the components.
  page.js                ← page layout; maps over the data arrays
  layout.js              ← fonts, metadata, OpenGraph (og.jpg)
  globals.css            ← the whole design system
  components/
    Nav.jsx              ← pill nav, live Bengaluru clock (IST), mobile menu
    DotPortrait.jsx      ← canvas halftone portrait, boots dot-by-dot; hover/tap shows real photo
    Reveal.jsx           ← fade-up on scroll (IntersectionObserver)
    Effects.jsx          ← red scroll-progress bar + sets --mx/--my for cursor glyph-light on cards
    CountUp.jsx          ← stat numbers count up on first view
    Scramble.jsx         ← section labels decode from ASCII glyphs on first view
    TechMarquee.jsx      ← two-row tech-logo marquee in Toolkit (pure CSS)
    LiveApps.jsx         ← "[00] Live now" cards; pings each app from the visitor's browser
    ArchButton.jsx       ← "View architecture" button + <dialog> diagram and 3 trade-offs
    RideForm.jsx         ← ride-invite form (hidden while features.ride is false)
    DotGlobe.jsx         ← 3D dot-matrix Earth in Contact: Bengaluru red beacon + label, dots
                           under the cursor turn red, drag to spin; lazy three.js, pauses off screen
  data/landMask.js       ← land/sea bitmask for DotGlobe (regenerate with scripts/gen-land-mask.mjs)
public/
  (CV removed from public/ — it contained a phone number; resume link is "")
  images/amar-portrait.jpg  ← 1000×1000 crop used by DotPortrait
  images/og.jpg          ← social share image
  images/my-profile.jpg  ← original 3024² photo (source of the crop; not loaded by the page)
  images/logo.png, favicon.ico
  images/logos/          ← company/college logos (see section 5)
  images/tech/           ← white tech icons from Simple Icons (CC0), via cdn.simpleicons.org/<slug>/white
next.config.js           ← output export, basePath "" , trailingSlash, images.unoptimized
.github/workflows/deploy.yml ← CI (lint+build on push/PR) + deploy to the VM on push to main
```

### Deploy config gotchas
- `basePath` is `""` (site lives at the domain root). It's still exposed as
  `process.env.NEXT_PUBLIC_BASE_PATH`; keep using it for raw asset URLs (see `links.resume`)
  so a future sub-path move only needs next.config.js changed.
- There must be only ONE next config file. `next.config.mjs` was deleted on purpose.

---

## 4. Design system (Nothing Phone–inspired)

Keep any new section consistent with these rules:

- **Palette:** black `#000`, cards `#111`, borders `#222`/`#333`, text `#f2f2f2`, muted `#8a8a8a`,
  ONE accent: red `#ff2a1f` (`var(--red)`). Don't introduce other colours.
- **Type:** `var(--dot)` Doto 900 for big display words (name, company names, section
  accents, stat values); `var(--sans)` Space Grotesk for reading text; `var(--mono)`
  Space Mono, uppercase + letter-spacing for labels, chips, buttons.
- **Doto's "." renders as a cross.** Never put a period in Doto text — use
  `<i className="pixel" />` (a red square full stop) instead.
- **Section header:** `<Label n="07">Title</Label>` → `[07] TITLE ----` dotted rule.
- **Cards / widgets:** `border-radius: 22px`, `1px solid var(--line)`, `background: var(--card)`.
- **Chips/tags:** `.tags > span` (mono, 11px, pill).
- **Live dot:** `<span className="dot-live" />` (blinking red).
- **Glyph lights:** `.glyph.g1–g4` bars around the portrait frame pulse in sequence.
- Motion respects `prefers-reduced-motion` (global rule at the bottom of globals.css): no
  counters/scramble (JS checks it), marquee becomes a static wrapped list, no progress bar.
- Motion vocabulary (keep new effects in this family): dot-matrix lighting up around the
  cursor on cards, ASCII decode on labels, count-up on numbers, marquees, red hairline progress,
  3D tilt toward the cursor (`.project`, `.la-card`, `.glyph-frame` via --rx/--ry from
  Effects.jsx; mouse only, off for reduced motion), and the DotGlobe.
  CSS + IntersectionObserver + one rAF only; no animation libraries.
- Breakpoints: 960px (hero stacks, 2-col stats), 720px (mobile nav, 1-col projects), 420px.
- Projects grid: first card spans 2 columns; the last card auto-spans 2 if it would be alone.

### DotPortrait tuning (if the photo changes)
`app/components/DotPortrait.jsx`: grid is 64 cols (46 on small screens); luminance is
auto-levelled (4th–97th percentile) then gamma 0.8; pixels with `r>150 && r>1.7g && r>1.8b`
render as red dots. The source image must be a square crop centred on the person.

---

## 5. Content model (`app/data/profile.js`)

Exports: `features`, `profile`, `stats`, `about`, `experience`, `projects`, `stack`, `offline`,
`liveApps` (production apps for "[00] Live now" — ONLY list things actually deployed and
reachable; each card shows real ping status, so a dead app shows "Unreachable"),
`recognitions` (awards shown under Experience), `architectures` (diagram data keyed by
`projects[].arch`: stages → nodes {t, s, hot}, a pipeline line, 3 tradeoffs {h, d}; FinCircle's
comes from Expense Tracker docs/TECHNICAL_OVERVIEW.md, PEAQ ones are pattern-level only), `techIcons` (Toolkit item → icon slug), `techMarquee` (two rows; `icon: null` → ✦ + text,
used for OpenAI/Azure/Oracle which Simple Icons doesn't carry), `techIconSrc(slug)`.

- `profile.links` — github, site, linkedin, email, resume. Any empty string hides its button.
- `projects[].href` — empty string → card is not a link and shows no "Visit". Cards are
  divs; the Visit link is a stretched link (::after covers the card) so the "View architecture"
  button can sit inside without nesting interactive elements.
- `projects[].arch` — key into `architectures`; adds the "View architecture" button.
- `projects[].status` — free text badge; `LIVE` gets the blinking dot.
- `experience[]` — `points` and `tags` may be empty arrays. `logo: { src, h }` (h = px height
  in the strip) or `null` → company name shown as a Doto wordmark. Logos live in
  `public/images/logos/` and are forced white by CSS (`.logo-img`). Sources: Tredence and
  Contriver/DSATM from their own sites; Infosys and Intel SVGs from Wikimedia Commons;
  Contriver/DSATM PNGs were pre-whitened (shadow and DSATM's affiliation line removed).
  CSSI Global has no logo (no official site found).

### Where the content came from
- **LinkedIn** (linkedin.com/in/amar-kumara): headline, About, role titles/dates,
  internships (Intel, CSSI), Contriver, certifications.
- **CV** (`public/Amar_Kumara_CV.pdf`): Infosys Java/Spring/JMS details, HealthEM.AI
  security details (SAS tokens, App Insights, Sanofi/Eli Lilly POCs).
- **Local repos** (`D:\Ai Learn\...`):
  - `Expense Tracker` → FinCircle: 107 commits (Jul–Dec 2026), ~69K lines TS, npm-workspaces
    monorepo (api / web / telegram-bot / shared Zod), React 19 + Vite, Express, Postgres 16,
    Claude (Haiku default, switchable provider), grammy bot, Docker Compose, nginx,
    Oracle free-tier VM, nightly rclone backups to Google Drive. See its
    `docs/TECHNICAL_OVERVIEW.md` and `docs/FEATURES_AND_USAGE.md` for more detail.
  - `pr-review-agent` → the LIVE reviewer at review.buildwithamar.com (Node/Express + React,
    3 Claude agents: security, quality, explanation). Its own UI calls itself "v2" — so the
    site avoids version numbers and says "live: Node; in progress: Python rebuild".
  - `ai-code-reviewer` → the Python/FastAPI rebuild (Sonnet 4.5 + Haiku 4.5 via asyncio).
    NOT deployed yet; described on the card as "in progress".
  - `Recomendations` → Project Risk Monitor (FastAPI, background scoring, pgvector,
    gemini-embedding-001 @256 dims, Gemini 2.5 Flash, TOP_K=3, live dashboard).
  - `Desktop\Amar Learning\my-fullstack-app` → Kubernetes CI/CD lab.

---

## 6. Open items — need Amar's answer before changing

1. **Latency claim — decided: 75%** (20s → under 5s). Site fixed. The CV and LinkedIn
   still say 95%; Amar updates those himself.
2. **2018 internship:** LinkedIn says *Intel Corporation, Jun–Aug 2018*; CV says
   *DSU Innovation Lab, Jul–Aug 2018*. Site uses Intel.
3. **SSO:** CV says Okta; LinkedIn says Entra ID. Site uses Entra ID.
4. **Degree name:** LinkedIn "Information Technology"; CV "Information Science and
   Engineering". Site uses ISE.
5. **Tredence titles:** LinkedIn splits Senior SDE (Mar 2022–Mar 2025) and Associate
   Manager (Apr 2025–now); CV merges them. Site follows LinkedIn.
6. **CV hidden on purpose.** `links.resume = ""` and the PDF is not in the repo (phone number). To re-enable: add a redacted PDF to `public/` and set `resume` back to `${base}/Amar_Kumara_CV.pdf`.
   Note: the old CV (with phone number) is still in git history, commit `7c1817d`.
7. **LinkedIn says FinCircle is ~27K lines;** the repo is ~69K. Update LinkedIn.
8. **Security (not this repo):** `Desktop\Amar Learning\expenses\deploy_key*.txt` and
   `my-fullstack-app\kubeconfig*` are plaintext secrets. Make sure they were never
   committed anywhere; rotate them if unsure.

## 7. Ideas not yet built (optional)
- Short case-study pages per project (`app/projects/[slug]/page.js`) with an
  architecture diagram — FinCircle's TECHNICAL_OVERVIEW has the material.
- Screenshots or short screen recordings on the FinCircle and PR-reviewer cards.
- A "Writing / Notes" section if he starts building in public.

## 7b. Content decisions (2026-12-15, from an external portfolio review)
- **Tredence work is described at pattern level only.** Product names PEAQ / PEAQ IQ /
  PEAQ Assist are OK. Do NOT publish internal system names (e.g. the enterprise LLM
  orchestrator's name), table names, or specific security controls/VAPT findings.
- PEAQ scale is **450+** active projects (stat, Experience bullet, meta description).
- Project cards: FinCircle, AI Code Reviewer, PEAQ IQ (ENTERPRISE), PEAQ Assist (PROD),
  Project Risk Monitor. WiFi Hotspot Radar and the Kubernetes CI/CD lab were removed on purpose.
- Recognitions: VP Group Excellence Award (Eli Lilly — GenAI, Jan 2025); Pat on the Back ×5
  (Apr 2023, Feb 2024, Jun 2024, Sep 2025, Dec 2026); Hackfest 2024. Source: Amar's
  Recognitions PDF (on his work laptop, not in this repo) + the Dec 2026 award he told us.
- Contact's 4th button is "See live apps" (#live) instead of a link to this same site.

## 8. Conventions for future edits
- Content change → edit `app/data/profile.js` only.
- After any change: `npm run lint` and `npm run build` must both pass before pushing.
- Check mobile (390px) as well as desktop — the hero portrait moves above the text below 960px.
- Don't invent facts, titles or numbers about Amar; if unsure, ask.

## 9. Hosting and deploy (since 2026-12-09)

**Where it runs:** Oracle VM `68.233.97.202` (Ubuntu, Nginx). DNS at Namecheap:
`@`, `www`, `expenses`, `review` are all A records → that VM.

| Host | What | Nginx file | Cert |
|---|---|---|---|
| buildwithamar.com | this portfolio (static) | `sites-enabled/buildwithamar.com` | `live/buildwithamar.com` |
| www. / http:// | 301 → https://buildwithamar.com | same file | same |
| review.buildwithamar.com | PR Review Agent (proxy :3000, /api → :4000) | `sites-enabled/review.buildwithamar.com` | `live/review.buildwithamar.com` |
| expenses.buildwithamar.com | FinCircle | `sites-enabled/expenses.buildwithamar.com` | own |

Backups of the old root config: `/home/ubuntu/buildwithamar.com.nginx.bak-*`.

**Pipeline** (`.github/workflows/deploy.yml`):
- Every push and PR: `npm ci` → `npm run lint` → `npm run build`.
- Push to `main` (or manual "Run workflow"): rsync `out/` to
  `/var/www/portfolio/releases/<UTC timestamp>-<sha>/`, then atomically repoint
  `/var/www/portfolio/current` (Nginx's root) at it, keep the last 5 releases, and
  smoke-test that https://buildwithamar.com contains "Amar Kumara".
- Runs as VM user `portfolio-deploy` (no sudo, owns only `/var/www/portfolio`).
  Repo secrets: `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`; repo variables: `DEPLOY_HOST`, `DEPLOY_USER`.
  The private key exists only in the GitHub secret; to rotate, generate a new pair, replace
  `/home/portfolio-deploy/.ssh/authorized_keys` and the secret.
- **Rollback:** re-run the workflow on an older commit, or on the VM
  `sudo -u portfolio-deploy ln -sfn releases/<older> /var/www/portfolio/current` (no reload needed).

GitHub Pages is disabled for this repo; don't re-add a `CNAME` file or the Pages workflow.
The "AI Security Code Reviewer" card links to `https://review.buildwithamar.com`.

## 10. In progress — paused 2026-12-09 (resume here)

**Ride-invite form → Telegram** (code is pushed but HIDDEN: `features.ride = false` in profile.js):
- Done: `app/components/RideForm.jsx`, "[06] Ride with me" section + nav link; endpoint
  `server/ride-notify/server.mjs` running on the VM as docker container `portfolio-ride`
  (node:20-alpine, user 1000, read-only, 127.0.0.1:4100, code at `/opt/portfolio-ride`,
  secrets dir `/etc/portfolio-ride/`). Nginx `location /api/ride` (rate limit zone in
  `/etc/nginx/conf.d/portfolio-ride.conf`). Health: `https://buildwithamar.com/api/ride/health`.
- Waiting on Amar: create bot with @BotFather, save token to `/etc/portfolio-ride/bot_token`
  (PowerShell one-liner was given; token must never be pasted in chat or committed),
  then press Start on the bot.
- Then: read chat id via the bot's getUpdates ON THE VM (don't print the token), write
  `/etc/portfolio-ride/chat_id` (owner 1000:1000, mode 600), send a test, then set
  `features.ride = true` and push `main` to deploy.
- Updating server code is manual (not in CI): copy server.mjs to `/opt/portfolio-ride/`, then
  `sudo docker restart portfolio-ride`.

**Photography page:** not started. Amar chose "link to Instagram + a few hand-picked shots".
Need his Instagram handle and the photo files (strip GPS/EXIF before publishing).
