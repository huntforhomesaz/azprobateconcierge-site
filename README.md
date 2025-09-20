# AZ Probate Concierge Website

Astro + Decap (Netlify CMS) site for **AZProbateConcierge.com**. This repository contains the code, content contract, workflows, and compliance guardrails for the attorney/fiduciary–facing website. It is the canonical source for deploys to Netlify and for content edits through Decap.

---

## 1) Project Goals & Scope

* Present a **Realtor‑led Estate Transition Concierge** offering for attorneys, fiduciaries, and professional partners in Southern Arizona.
* Educate visitors about probate property workflows while staying inside **ADRE** and **RESPA** rules.
* Capture qualified referrals via compliant intake forms and route them to **n8n → Bitrix24**.
* Share vendor‑coordination capabilities (with extended payment term options) without implying exclusivity or compensation from vendors.

**Audience:** probate/estate attorneys, licensed fiduciaries, PRs/trustees, and professional referrers.

**Sister sites:**

* Consumer: Cleanout2Closing.com (parallel brand system, separate repo)
* Personal: HuntForHomesAZ.com (personal brand site, separate repo)

---

## 2) Tech Stack

* **Framework:** [Astro](https://astro.build/) + TypeScript
* **CMS:** Decap (Netlify CMS) with Editorial Workflow enabled
* **Hosting / CI/CD:** Netlify (Deploy Previews on PRs)
* **DNS / CDN / TLS:** Cloudflare (apex + www → Netlify)
* **Automations:** Netlify Forms → n8n webhook → Bitrix24 pipeline (AZPC)
* **Analytics / Search:** GA4 + Google Search Console

---

## 3) Repository Structure

```
/
├─ admin/                  # Decap (Netlify CMS)
│  ├─ index.html
│  └─ config.yml
├─ public/
│  └─ uploads/            # CMS media
├─ schemas/               # JSON‑LD helpers (ts/js)
│  ├─ organization.(ts|js)
│  ├─ localBusiness.(ts|js)
│  ├─ webSite.(ts|js)
│  ├─ faqPage.(ts|js)
│  ├─ howTo.(ts|js)
│  └─ breadcrumb.(ts|js)
├─ src/
│  ├─ components/
│  │  ├─ Hero.astro
│  │  ├─ ProofBar.astro      # licensing/EHO/operating‑under strip
│  │  ├─ ServiceCard.astro
│  │  ├─ FAQBlock.astro
│  │  └─ FooterCompliant.astro
│  ├─ content/
│  │  ├─ pages/
│  │  ├─ faqs/
│  │  ├─ resources/
│  │  ├─ case-studies/
│  │  └─ testimonials/
│  └─ layouts/
├─ .env.example
├─ netlify.toml
└─ README.md
```

> Tip: keep all downloadable PDFs (terms, disclosures, checklists) under `public/` or `src/content/resources/` with frontmatter for indexing.

---

## 4) Content Contract (Frontmatter)

Every Markdown document should follow this schema (extend as needed):

```yaml
---
title: "Page Title"
description: "Concise meta description"
slug: "page-slug"
date: 2025-09-17
updated: 2025-09-17
tags: ["probate","fiduciary"]
main_entity: "Organization"    # for JSON‑LD assembly
faq_block: []                   # optional array of Q/A for FAQPage
hero_image: "/uploads/hero.jpg"
canonical_url: "https://azprobateconcierge.com/page-slug"
noindex: false
---
```

---

## 5) Pages (Full v1)

Create these pages under `src/content/pages` and `src/content/resources`:

* `/` Home (value prop, proof bar, primary CTAs)
* `/about/` Team & credentials; brokerage/team disclosures
* `/services/` Attorney/Fiduciary services (coordination only; scope + limitations)
* `/resources/` Hub page

  * `/resources/arizona-probate-forms/` (download + explainer)
  * `/resources/affidavit-personal-property/` (AZ guide)
  * `/resources/checklist/` (Probate Cleanout Checklist)
* `/case-studies/` (anonymized)
* `/testimonials/` (prior‑business credibility, clearly labeled)
* `/contact/` (Attorney/Fiduciary intake form + secure message request)
* `/privacy/` and `/terms/` (install full website terms & disclaimers)

---

## 6) Branding

**Font:** Georgia stack (serif).

**AZPC Palette:**

* Teal `#2d7e7f`
* Copper `#8c5e3c`
* Dark Gray `#4a4746`
* Neutral Gray `#808080`

Implement as design tokens (`:root { --brand-teal: ... }`) and use utility classes or scoped CSS modules in components.

---

## 7) Compliance Guardrails (must‑haves)

* **Licensing/identity:** Footer on every page must show full agent/broker/team identification and Equal Housing icon.
* **RESPA/choice language:** Vendor listings and service pages must disclose **no compensation from vendors**, **marketing value to vendors**, and **client free choice / alternatives**.
* **Coordination scope:** Reiterate “coordination services only”
* **Terms & Disclaimer:** Publish a comprehensive Terms/Disclaimer page and link it site‑wide.
* **Record‑keeping:** Retain website versions, disclosures, and edits for ADRE 5‑year requirements.

Provide PDFs and page copies for: Terms & Disclaimer, Vendor Disclosures, Listing Addendum summary, and Client Intake.

---

## 8) Forms → Automations

We use **Netlify Forms** for capture; submissions post to **n8n** then to **Bitrix24 (AZPC pipeline)**.

### 8.1 Netlify Form example

```html
<form name="attorney_intake" method="POST" data-netlify="true" netlify-honeypot="bot-field">
  <input type="hidden" name="form-name" value="attorney_intake" />
  <p hidden><label>Don’t fill this out: <input name="bot-field" /></label></p>
  <label>Firm <input name="firm" required></label>
  <label>Role <input name="role" required></label>
  <label>Email <input type="email" name="email" required></label>
  <label>Phone <input name="phone" required></label>
  <label>Matter Type
    <select name="matter">
      <option>Probate</option>
      <option>Trust</option>
      <option>Estate Administration</option>
      <option>Other</option>
    </select>
  </label>
  <label>Property Address <input name="property"></label>
  <label>Urgency
    <select name="urgency">
      <option>Now</option>
      <option>2–4 weeks</option>
      <option>> 1 month</option>
    </select>
  </label>
  <label>Required Outputs <textarea name="outputs"></textarea></label>
  <label>Notes <textarea name="notes"></textarea></label>
  <button type="submit">Request Coordination</button>
</form>
```

### 8.2 n8n webhook mapping

* Netlify → `POST https://<your-n8n-host>/webhook/azpc-intake`
* Map fields: firm, role, email, phone, matter, property, urgency, outputs, notes
* n8n → Bitrix24: create lead in **AZPC** pipeline/stage; attach source=`AZPC-Web`

---

## 9) Environment Variables (.env/.env.production)

Copy `.env.example` → `.env` and set:

```
PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXX
PUBLIC_FORMS_WEBHOOK=https://<your-n8n-host>/webhook/azpc-intake
BITRIX24_WEBHOOK_URL=https://<your-b24-host>/rest/...
```

> Prefix `PUBLIC_` for vars required client‑side in Astro. Keep sensitive tokens server‑side or in n8n.

---

## 10) Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to ./dist
npm run preview
```

---

## 11) Deployment (Netlify)

1. **Create site from Git** → connect this repo
2. **Build command:** `npm run build`
3. **Publish directory:** `dist`
4. Add env vars in Netlify UI (same keys as above)
5. Enable Deploy Previews for PRs

### Domain via Cloudflare

* Add domain to Cloudflare, switch nameservers at registrar
* In Netlify, set custom domains (`azprobateconcierge.com`, `www.azprobateconcierge.com`)
* In Cloudflare: Always Use HTTPS = On; Security Level = Medium

---

## 12) JSON‑LD (AEO/SEO)

Use `/schemas/*` helpers to attach structured data from frontmatter.

* Home/About: `Organization` + `LocalBusiness`
* Site‑wide: `WebSite`
* FAQ pages/blocks: `FAQPage`
* Step guides: `HowTo`
* Breadcrumbs: `BreadcrumbList`

Validate with Google Rich Results before merges.

---

## 13) Compliance Pack (Docs to ship in /docs)

Place the following finalized documents in `/docs` and/or render as site pages/PDFs:

* Website Terms & Disclaimer (publish to `/terms/`)
* Website Content Guidelines & Compliance Checklist (internal doc)
* Estate Coordination Client Intake & Disclosure (HTML page + fillable PDF)
* Preferred Vendor Agreement Template (internal doc; link only when appropriate)
* Listing Agreement — Estate Coordination Services Addendum (summary page + PDF)
* Legal Analysis & Compliance Framework (internal reference)

> Keep these synchronized with any broker‑approved revisions.

---

## 14) QA & Launch Checklist

* [ ] Footer shows full agent/broker/team identity + Equal Housing icon
* [ ] Terms/Disclaimer installed and linked site‑wide
* [ ] Vendor listings show **no compensation** and **client choice** language
* [ ] Forms submit to Netlify → n8n → Bitrix24 (tested)
* [ ] JSON‑LD validation: pass for `Organization`, `WebSite`, required `FAQPage/HowTo`
* [ ] Lighthouse (mobile): ≥ 90 in Performance/Accessibility/Best‑Practices/SEO
* [ ] 404 + redirects verified; all links working
* [ ] GA4 receiving events; GSC verified; `sitemap.xml` submitted
* [ ] Accessibility scan (labels, contrast, keyboard nav)

---

## 15) Roadmap (from Implementation Timeline)

* Vendor directory MVP (2+ vendors/category; license/insurance on file)
* Add Resources cadence (1 new item/week for 8 weeks)
* Publish anonymized case study v1
* Attorney outreach landing variant (UTM‑tracked)
* Quarterly compliance review cadence (content + disclosures)

---

## 16) Security & Privacy

* HTTPS everywhere (Netlify + Cloudflare)
* Minimal PII capture; store only what’s needed for coordination
* Do not store secrets client‑side; keep tokens in n8n/Netlify env vars
* Respect opt‑outs; honor do‑not‑contact requests

---

## 17) Contributing

* Create feature branches; open PRs for review
* All content changes via Decap (Editorial Workflow) or PRs
* Include screenshots for UI changes and Rich Results + Lighthouse scores for page‑level PRs

---

## 18) License & Ownership

Copyright © Bradley Hunt. All rights reserved.

---

## 19) Credits

Strategy & content: Bradley Hunt + assistants. Design/dev scaffold: Astro + Netlify + Decap.

---

### Quick Commands

```bash
# bootstrap (first time)
npm install

# dev
npm run dev

# build & preview
npm run build && npm run preview
```
