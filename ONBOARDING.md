# Made Clear Studios website: onboarding

> **Who this is for:** anyone joining Olly in developing **madeclearstudios.com**. It covers how the site is built, how we work together without treading on each other, what's been done so far, and what's open.
> *Written 1 December 2026. The repo's `CLAUDE.md` is the detailed, always-current reference; read it too.*

---

## 1. The site in one minute

| | |
|---|---|
| **Live site** | https://madeclearstudios.com |
| **Repo** | `madeclearstudios/MadeClearStudiosWebsite` (GitHub organisation `madeclearstudios`) |
| **Built with** | [Eleventy](https://www.11ty.dev/) (Nunjucks templates), plain CSS and JS. Moved from Webflow in autumn 2026 |
| **Hosting** | Netlify. `main` is the live site; every pull request gets its own **deploy preview** |
| **Content** | JSON files in `content/`, edited in **[Pages CMS](https://app.pagescms.org)** or the **Brain's Website section** |
| **Who decides what goes live** | Olly (GitHub `olly-mcs`) |

**What the site is for:** Made Clear is an **award-winning medtech and healthcare content agency, with deep roots in cardiology**. The site sells that to marketing teams at medical device and healthcare companies. It does this through case studies, service pages, KOL (key opinion leader) work, insights, and a page aimed at people comparing agencies (`/medical-device-marketing-agency`).

---

## 2. Getting set up

```bash
git clone https://github.com/madeclearstudios/MadeClearStudiosWebsite.git
cd MadeClearStudiosWebsite
npm install
npm start          # local preview at http://localhost:8080
npm run build      # production build into _site/ (run before every commit; it must pass)
```

You'll need **write access to the repo**; ask Olly. If you use **Claude Code**, open it in the repo folder. It reads `CLAUDE.md` automatically and follows the same rules as below.

---

## 3. How we work together

### The golden rules

1. **Never commit or push straight to `main`.** `main` deploys to the live site within a minute.
2. **Start a branch from the latest `main`** each time, named for the job: `fix/kol-nav-links`, `content/new-case-study`, `design/footer-spacing`.
3. **Open a pull request into `main`.** Say what changed, why, and which pages to check.
4. **Check the Netlify deploy preview** linked on the pull request, on desktop **and** phone.
5. **Olly merges** (squash merge) once he's happy and the Netlify checks are green. No second reviewer needed.
6. **Keep pull requests small and about one thing.** They're quicker to check, and less likely to clash with someone else's work.

> **Exception:** Lizzie's pull requests (`LizzieMCS`) merge themselves once their Netlify preview passes (`.github/workflows/auto-merge-lizzie.yml`). If you should get the same, Olly can add you.

### Staying in step with each other

- **Pull often.** Content edits from Pages CMS and the Brain land on `main` all the time, so always branch from a fresh `main`: `git checkout main && git pull`.
- **Say what you're picking up** before you start, e.g. "I'm doing the footer", so you don't both edit `src/css/site.css` or the same template at once. The files that clash most are `src/css/site.css`, `src/css/case-look.css`, `eleventy.config.js` and `.pages.yml`.
- **If your branch falls behind**, merge `main` into it (`git merge origin/main`) and re-check the preview before asking for a merge.
- **Update `CLAUDE.md`** in the same pull request whenever you change how something works or where it lives. It's the shared memory for people and for Claude.

### Three ways content reaches the site

| Route | Who | Lands on `main` | Notes |
|---|---|---|---|
| **Pages CMS** (app.pagescms.org) | Editors, Olly, Mike | Directly, as "(via Pages CMS)" commits | The forms are defined in `.pages.yml` |
| **The Brain's Website section** | Olly, Mike | Directly, as `made-clear-website-cms[bot]` commits ("Brain: update …") | Edits case study fields and uploads images from the Brain |
| **Code pull requests** | Developers (you, Olly, Claude) | After review and merge | Templates, styles, scripts, structure |

**If you add a content field**, add it to `.pages.yml` in the same pull request, so it shows up in the editor.

---

## 4. Where things live

The full table is in `CLAUDE.md` ("Where things live"). The essentials:

| What | Where |
|---|---|
| Pages | `src/*.njk`: `index`, `about`, `services`, `case-studies`, `kol-hub`, `insights`, `contact`, `medical-device-marketing-agency`, legal pages |
| Case study page | `src/case-study.njk` (+ `src/js/case-study-nav.js`) |
| Micro case study page | `src/micro-case-study.njk`, body in `src/_includes/service/micro.njk` |
| Service pages | `src/service.njk`, body in `src/_includes/service/` |
| Insight page | `src/insight.njk` |
| Navigation and MENU panel | `src/_includes/nav.njk`, `src/js/site-menu.js` |
| Footer | `src/_includes/footer.njk`; partner banner `partner-banner.njk` |
| Work rails (draggable project cards) | `src/_includes/work-rail.njk`, `src/js/work-rail.js` |
| Styles | `src/css/site.css` (ours), `src/css/case-look.css` (the new look on case, service and home pages), `src/css/made-clear-wip.webflow.css` (Webflow export: don't edit) |
| Content | `content/<collection>/<slug>.json`, read by `src/_data/*.js` via `lib/content.js` |
| Order of items | `content/ordering.json`, set by drag and drop in Pages CMS → **Ordering** |
| Redirects | `src/_redirects` (add one whenever a page or slug is renamed) |
| Build-time images, SEO, filters | `eleventy.config.js` |

### Content collections

**Collections:** case studies, micro case studies, insights, KOLs (experts), clients, client logos, services and service categories, FAQs, sectors.

**Flags on items:**
- `draft: true` keeps an item off the site.
- `hidden: true` (service pages, micro case studies) keeps a page live at its address for review, but out of search and unlinked, with a yellow review banner.

---

## 5. The design system ("the new look")

The site moved to a bolder look in November 2026. Match it in anything new:

- **Bold panels:** a 2px black outline with a hard black shadow that lifts on hover. They're used for project cards (`.work-tile`), Featured work rows, insight rows (`.panel-row`), FAQ boxes and testimonials.
- **Colour:** black, white and Made Clear yellow. Text on solid yellow is always black.
- **Typefaces:** Borna for headings (sentence case, with a key word on a yellow highlight block). Clearface Std Bold for intros and testimonial quotes.
- **Buttons:** outlined, square, with a hard shadow that shifts on hover. The yellow MENU button follows the same style.
- **Type scale:** use the existing levels (`h1` page title, `h2` section, `h3` item, `h4`, lead, body, small). See "Type scale" at the end of `site.css` and in `CLAUDE.md`. Don't add new font sizes.
- **Night mode:** a switch in the nav. Colours come from variables (`--dark`, `--light`, greys). Anything with a fixed colour needs its own `html.night-mode` rule.
- **Keep the Webflow class names and `data-w-id` / `data-wf-page` attributes.** `js/webflow.js` relies on them.

---

## 6. Content rules (please read)

- **Every claim must be checkable on the site.** No unverifiable numbers or stats. The banner's KOL and client counts are worked out from the content itself.
- **Statements of work (SoWs):**
  - Never publish fees, rates or contact details.
  - Don't name clients, products, trials, patients or suppliers that aren't already public on the site; describe the work instead.
  - Only use SoWs approved in the SoW review board, which Olly manages.
- **SEO:**
  - one `h1` per page
  - search titles of about 62 characters at most, ending "| Made Clear" where it fits
  - meta descriptions of about 155 characters
  - service page titles target agreed search phrases ("medical device video production", "mechanism of action animation", "KOL video" and so on), so keep them when editing
- **Hero case studies show no dates.** Micro case studies do.
- **Videos are YouTube links** and play in privacy-enhanced mode.

---

## 7. What's been done so far

**Sep–Oct 2026, the move off Webflow:**
- Rebuilt in Eleventy.
- Webflow CMS content moved into `content/` JSON files.
- Pages CMS set up.
- Images hosted on the site.
- Netlify Forms set up for enquiries.
- GA4 (Google Analytics) after cookie consent.

**Early to mid November, structure and polish:**
- Case study pages: previous and next arrows, a sticky header, gallery-first layout, smart photo cropping that keeps heads in frame, and a load-in animation.
- Work rails: draggable rows of project cards, with the year following the cards in view.
- A single type scale across the site.
- The new navigation: a yellow MENU button and a black full-screen menu panel.

**Mid November, services and SEO:**
- Services restructured into **15 main services**. 14 service pages are written and published; **Brand strategy and identity** is still to write.
- SEO foundations:
  - sitemap and one `h1` per page
  - structured data on every page
  - `/llms.txt`, a plain-text summary for AI assistants
  - share images made from each page's cover photo
  - keyword titles and descriptions, and speed fixes
- The **Medical device marketing agency** page.
- Five **draft SEO insight articles**. They show only on previews until published.

**Late November, the new look rolled out site-wide:**
- case studies and micro case studies
- service pages, with "What you leave with" folded into How it works
- the home page and footer
- bold panels for project cards, Featured work rows, FAQs and insight rows
- testimonials styled as on Home everywhere
- the home page's draggable **hero case study rail**
- positioning wording updated to "award-winning medtech content agency, deep roots in cardiology"

**Since:** Mike has been adding the **Dottering VR** and **CALC Agency** case study content through the Brain, and the HCA photos through Pages CMS.

The history is all in the merged pull requests (#34 to #97) and in `CLAUDE.md`.

---

## 8. Open items and good first jobs

| Item | Notes |
|---|---|
| **CALC Agency case study** | Still marked **Draft**. Untick Draft to publish it once it's ready |
| **Ordering** | Dottering VR, Why HCA and CALC aren't in Pages CMS → Ordering → Case studies yet, so they sit at the end. Add them and drag them into place |
| **Draft case studies and micro case studies** | Several hero case studies and micro case studies were loaded as drafts (client, title and services filled in). Fill them in and publish |
| **Micro case studies from approved SoWs** | Six drafted (`draft` and `hidden`): Shockwave CALC Agency stand, Shockwave EuroPCR 2026, HCA patient education, HCA Why HCA series, Women As One at ESC, Rampart sales tool. Review and publish |
| **SEO insight drafts** | Five drafts. To publish one, untick Draft and set Published on |
| **Brand strategy and identity** | The one main service page still to write |
| **HCA testimonial** | A longer quote about the HCA films is available, if wanted on the Why HCA case study (needs the author's name and role) |
| **Housekeeping** | An old branch, `test/style-test-service`, can be deleted on GitHub |

---

## 9. Working with Claude on this repo

- Claude Code reads `CLAUDE.md` and follows the same rules: it works on a branch, opens a pull request with a preview, and only merges when Olly says so ("merge").
- Ask it in plain language, e.g. "make the insight rows match the Featured work panels". Then check the preview it links.
- Ask it to update `CLAUDE.md` whenever a change alters how something works. That keeps everyone, people and Claude, in step.
- If you and Olly both use Claude at once, work on separate branches and pull `main` before starting each job.

---

**Questions?** Ask Olly. For anything about the site's structure, `CLAUDE.md` in the repo is the source of truth.
