# Clybaun Surgery — Review & Action Checklist

Things to manually verify, replace, or add before this site goes live. Items are grouped roughly by priority — top sections matter most, lower sections are polish.

> **How to use:** tick boxes as you confirm each item. Anywhere I made an assumption is flagged in this file. Search the source files for `placeholder-tag` and `Verify` to find the same callouts in-page.

---

## 1. Critical accuracy — verify before going live

These are the items where a wrong fact could actively mislead a patient. Confirm each.

### Practice details
- [ ] Address: **Clybaun Road, Knocknacarra, Galway, H91 AKK3** — confirm full street number / floor / unit if any
- [ ] Phone: **091 520 055** — confirm; this is used in `tel:` links across every page
- [ ] General email: **pmeagher@doctor.com** — confirm this is the right address for patient enquiries (not Healthmail)
- [ ] Healthmail addresses: `patrick.meagher@healthmail.ie` and `ciara.meagher@healthmail.ie`
- [ ] Eircode H91 AKK3 — verify exactly (used in JSON-LD on home page)
- [ ] On the GMS / HSE Medical Card panel — confirm
- [ ] CervicalCheck registered provider — confirm still active
- [ ] WestDoc out-of-hours partnership — confirm (every page references this)
- [ ] 10to8 online booking link `https://app.10to8.com/book/vonrul-free/` — confirm still active and that you want it linked publicly

### Opening hours (assumed — sources conflicted)

I used **Mon–Fri 08:30–18:00, Sat 09:00–13:00, Sun closed**. If those are wrong, edit:
- [ ] Hours card on `index.html`
- [ ] Hours card on `contact.html`
- [ ] Hours-related text in `faqs.html` and `appointments.html`
- [ ] The `HOURS` constant near the top of `assets/main.js` (powers the live "open now" badge — must match displayed hours)
- [ ] The `openingHoursSpecification` JSON-LD block in `<head>` of `index.html`
- [ ] Any reference to "phone lines close 30 min before surgery shuts" in `contact.html` (I made this up — remove or correct)

### Map location
- [ ] Verify map pin is exactly on the surgery — coordinates `53.2649, -9.1106` are an approximate Knocknacarra placeholder. Edit the OpenStreetMap iframe URL in `contact.html` and the `geo` block in the JSON-LD on `index.html`.

---

## 2. Fees — every number is indicative

Every fee listed on `fees.html` is sourced from a comparable Galway practice (Seapoint). Replace with your real prices.

### Consultations
- [ ] Standard GP consultation (private) — listed €65
- [ ] Review consultation (same complaint within 7 days) — €35
- [ ] Extended consultation (25–30 min) — €90
- [ ] Practice nurse consultation — €40 *(remove the entire row if you don't have a practice nurse — see §6)*
- [ ] House call — €80
- [ ] Out-of-hours / late consultation — €80

### Diagnostics & procedures
- [ ] Consultation with bloodwork — €80
- [ ] Consultation, bloods & ECG — €110
- [ ] ECG with interpretation — €50
- [ ] 24-hour ambulatory BP monitor — €90
- [ ] Spirometry — €50
- [ ] Cryotherapy session — €50
- [ ] Ear wax removal — €50
- [ ] Sexual health screen — €120
- [ ] Driving licence medical — €65
- [ ] Pre-employment medical — €90

### Contraception & women's health
- [ ] Implant insertion (Implanon / Nexplanon) — €100
- [ ] Implant removal — €120
- [ ] Coil insertion (Mirena, Kyleena, copper) incl. 6-week check — €150
- [ ] Coil removal — €50
- [ ] Cervical smear (private — outside HSE programme) — €55
- [ ] Free contraception scheme age band — listed **17–35**, confirm against current HSE eligibility

### Vaccinations
- [ ] Private flu vaccine — €25
- [ ] Travel consultation — €40
- [ ] Travel vaccines — "from €40"
- [ ] Yellow Fever — €85
- [ ] Hepatitis A or B (per dose) — €55
- [ ] HPV / Pneumococcal / Shingles — "from €70"

### Administrative
- [ ] Repeat prescription (private) — €25
- [ ] Private work cert — €25
- [ ] Letters of support / referral letters — €25
- [ ] Insurance / pre-employment report — "from €60"
- [ ] Medico-legal report — "from €350"
- [ ] Copy of medical records (to solicitor) — €250
- [ ] Passport / form signature — €20

### Insurance
- [ ] Confirm direct-billing arrangements with **Laya, VHI, Irish Life Health** (currently described as "we provide a receipt for you to claim back" — `fees.html` and `faqs.html`)

---

## 3. Services — confirm what you actually offer

I included some services by analogy with comparable practices because you mentioned the practices are operationally similar. Tick to keep, or remove from `services.html` (and the matching fees row).

### Confirmed in research — keep
- [x] General consultations
- [x] Vaccinations / immunisations
- [x] Women's health (smears, contraception, antenatal, LARC)
- [x] Child health (immunisations, developmental checks)
- [x] Mental health (anxiety, depression, sleep)
- [x] Chronic disease management (diabetes, asthma, heart, COPD)
- [x] Cervical screening (CervicalCheck)
- [x] LARC (implants & coils — Dr. Ciara is a trainer)

### Listed but not confirmed — confirm or remove

In `services.html`:
- [ ] **Extended consultation** (25–30 min)
- [ ] **Family appointments** ("plus 1 / plus 2")
- [ ] **House calls** within local catchment
- [ ] **Phone consultations** for routine matters
- [ ] **ECG** — in-house
- [ ] **24-hour BP monitor**
- [ ] **Spirometry / lung function**
- [ ] **Phlebotomy / on-site bloods**
- [ ] **Ear-wax removal** (microsuction or syringing)
- [ ] **Driving licence medicals** (Group 1 & 2)
- [ ] **Sick / social-welfare certs**

In `services.html#dermatology`:
- [ ] **Skin lesion / mole assessment**
- [ ] **Cryotherapy** (warts, skin tags, etc.)
- [ ] **Acne / eczema / rosacea management**
- [ ] **Minor surgery** (lesion removal under local)

In `services.html#travel`:
- [ ] **Travel consultation**
- [ ] **Travel vaccines** including Hep A/B, typhoid, etc.
- [ ] **Yellow Fever** vaccine — *YF requires a designated YFVC; only keep if you hold the registration*
- [ ] **Pre-employment medicals**
- [ ] **Occupational health reviews**
- [ ] **Insurance / medico-legal reports**

In `services.html#mens` and `#womens`:
- [ ] **Wellman screening**
- [ ] **Wellwoman screening**
- [ ] **PSA / prostate health discussion**
- [ ] **STI screening / sexual health**
- [ ] **Menopause clinic**

In `services.html#chronic`:
- [ ] **Anticoagulation monitoring** (warfarin / DOAC)
- [ ] **Asthma action plans**
- [ ] **Diabetes foot & eye review reminders**

---

## 4. Doctor profiles — confirm and add

Bios on `team.html` and the home page snippet are based on the qualifications I could find in public listings. Confirm each.

### Dr. Patrick Meagher
- [ ] Qualification list: **MB BCh BAO, DCH, D Obs, DO, MRCGP, Dip Occ Med** — confirm all post-nominals are correct and current
- [ ] Clinic days: **Mon · Tue · Wed** — confirm
- [ ] "Ophthalmic Physician" — listed in research; only call this out if it's still an active interest
- [ ] Stated clinical interests (occupational, ophthalmology, driving licence, chronic disease) — adjust to taste
- [ ] Number of years at the practice — currently described as "over a decade" / "for many years"; replace with founding year if you'd like

### Dr. Ciara Meagher
- [ ] Qualification list: **MB BCh BAO, MICGP, MRCPI, DRCOG, DCH** — confirm
- [ ] **LARC Provider & Trainer** — confirm
- [ ] **Dermatology certification** — confirm exact qualification (the site says "Dermatology certification" generically)
- [ ] Clinic days: **Thu · Fri** — confirm
- [ ] Stated interests (women's health, contraception, dermatology, antenatal, paeds, mental health) — adjust

### Other clinical staff
- [ ] **Practice nurse(s)** — research couldn't confirm any. If you have nurses, add bios and replace the "Placeholder" notice on `team.html`. If not, also remove the **Practice nurse consultation €40** row from `fees.html`.
- [ ] **Reception team** — currently a generic placeholder block. Add names if you'd like a public list.

---

## 5. Photos & visuals to add

The whole site uses no real photography — every visual is either an SVG illustration or a CSS placeholder. Replace at your leisure.

- [ ] **Logo** — `assets/logo.svg` is a generic blue cross. Replace with a real brand mark if one exists. Keep the file at the same path so all 12 pages pick it up.
- [ ] **Hero illustration** on `index.html` — abstract SVG of a building. Best replaced with a real photo of the surgery exterior or interior. Search `<svg viewBox="0 0 480 480"` in `index.html` to find it.
- [ ] **Doctor avatars** on `index.html` and `team.html` — currently a stylised "PM" / "CM" initials block. Replace with headshots:
  - Add files like `assets/dr-patrick.jpg`, `assets/dr-ciara.jpg` (recommend 600×600, optimised JPEG/WebP)
  - Replace each `<div class="doctor__avatar">PM</div>` with `<img class="doctor__avatar" src="assets/dr-patrick.jpg" alt="Dr. Patrick Meagher" width="600" height="600">`
- [ ] **Favicon** — currently uses the same SVG logo. Consider also generating a 32×32 PNG fallback for older browsers.
- [ ] **Open Graph image** — there is no `og:image` meta tag. Add one for nicer link previews on WhatsApp / social. (See §10.)

---

## 6. Form PDFs to upload

`forms.html` has four practice-specific download links that currently point to `#`. Replace with real PDFs once available.

- [ ] **Change of Doctor (private)** form
- [ ] **Wellwoman questionnaire**
- [ ] **Wellman questionnaire**
- [ ] **New Patient form**
- [ ] **Travel medicine questionnaire**

To wire each one up:
1. Add the PDF to `assets/forms/<name>.pdf`
2. In `forms.html`, change `href="#" data-pending` to `href="assets/forms/<name>.pdf" download`

The HSE / gov.ie / RSA links in the same file already point to live pages — no action needed.

---

## 7. Smaller copy assumptions to confirm

These are smaller bits of made-up copy throughout the site. Skim and edit.

- [ ] **Catchment area** on `team.html` and `faqs.html` — listed as "Knocknacarra, Salthill, Barna, Bushypark, Newcastle". Confirm or rewrite.
- [ ] **Bus routes** on `contact.html` — "City Direct route 405 and Bus Éireann route 401". Has a `Verify` tag. Confirm the actual nearest bus stops or remove.
- [ ] **"Reception is busiest 09:00–11:00"** on `contact.html` — common pattern, not confirmed for your practice.
- [ ] **"Phone lines close 30 minutes before the surgery shuts"** on `contact.html` — I made this up. Remove or replace with your actual policy.
- [ ] **"We aim to respond within 2 working days"** for the contact form on `contact.html` — adjust to your actual SLA.
- [ ] **"24 working hours"** for repeat prescriptions on `prescriptions.html` and `faqs.html` — confirm.
- [ ] **"Up to 6 months"** for repeat prescription duration on `prescriptions.html` and `faqs.html` — confirm.
- [ ] **"Knocknacarra Pharmacy"** placeholder name in the prescription form — example only, no need to change the form, but note that pharmacy field is open text.
- [ ] **"Saturday surgery — by rota"** on `appointments.html` — only accurate if both GPs cover Saturday. If only one does, name them.
- [ ] **"Family slot" / "plus 1 / plus 2"** wording on `services.html` and `appointments.html` — confirm you offer these.
- [ ] **"Trust strip"** on `index.html` ("HSE GMS Panel · Irish College of GPs · CervicalCheck · Healthmail · WestDoc Co-op") — confirm each affiliation. Remove any that don't apply.
- [ ] **Privacy statement "Last reviewed" date** on `privacy.html` — currently says `For review`. Insert the actual date once you sign off the policy.
- [ ] **"For over a decade"** on `index.html` and `team.html` — replace with founding year if you'd like a more specific claim.

---

## 8. Things missing that you may want to add

- [ ] **Accessibility statement** — separate page or footer link covering keyboard nav, alt text, contrast, etc. Required by some public-sector procurement and good practice generally.
- [ ] **Complaints procedure** — Seapoint had one; ours mentions feedback but doesn't link a formal procedure. Consider a small `complaints.html` or a section on the contact page.
- [ ] **News / seasonal updates** — flu jab clinic dates, opening hours over Christmas, etc. Could be a single `news.html` page or a tiny block on the home page.
- [ ] **Patient testimonials** — none included. Only add real, consented quotes.
- [ ] **Telemedicine / video consultations** — page mentions phone consultations but not video. Add if you offer it.
- [ ] **SMS appointment reminders** — mention if 10to8 sends them automatically.
- [ ] **Repeat-prescription text-back / app** — mention if available.
- [ ] **Languages** — note any languages spoken at the practice (Irish, etc.) on `team.html`.

---

## 9. Domain, hosting, and email

Pre-launch logistics that aren't strictly part of the site files.

- [ ] **Domain** — JSON-LD on `index.html` uses `clybaunsurgery.ie` as the canonical URL. Confirm whether you own that, or update to whatever domain you'll use.
- [ ] **Hosting** — pick a host (Netlify, Cloudflare Pages, GitHub Pages, or your existing web host). The README has step-by-step options.
- [ ] **DNS / email** — make sure the domain's MX records still point at your existing email provider so `pmeagher@doctor.com` keeps working. If you want a new `@clybaunsurgery.ie` email, that's a separate setup.
- [ ] **SSL/HTTPS** — every modern host gives you this free. Verify the padlock shows once the site is live.
- [ ] **Backup of the old site** — if you're replacing anything, keep an offline copy first.

---

## 10. SEO, search & business listings

Things to do once the site is live so patients can find it.

- [ ] **Submit to Google Search Console** — verify ownership, submit a sitemap (you may want to add a simple `sitemap.xml`).
- [ ] **Google Business Profile** — claim and update the listing with the new website URL, hours, photos.
- [ ] **Existing directory listings** — update the website URL on each:
  - [ ] Doctify (https://www.doctify.com/ie/practice/clybaun-surgery)
  - [ ] Golden Pages (https://www.goldenpages.ie/clybaun-surgery-galway-city/)
  - [ ] Phonebook.ie
  - [ ] Ireland's Advisor / Best Care Compare / Yelp
  - [ ] CervicalCheck provider listing (if applicable)
- [ ] **Open Graph & Twitter Card meta tags** — add `og:title`, `og:description`, `og:image`, `og:url` to every HTML file's `<head>` for nicer link previews. Currently only basic meta tags are present.
- [ ] **`robots.txt`** — add a one-line `robots.txt` allowing all crawlers if you want full search visibility.
- [ ] **`sitemap.xml`** — small XML file listing all 12 pages helps Google index the site faster.

---

## 11. Technical / code things to know

For whoever maintains the site after this.

- [ ] The site is **plain HTML/CSS/JS — no build step**. Edit `.html` files in any text editor, save, and the changes are live.
- [ ] **Header and footer are duplicated across 12 pages**. Any change to nav links, logo, or footer needs to be made in all 12 files. (A developer can later set up a templating system — Astro, 11ty, or even a simple include script — if you'd like this consolidated.)
- [ ] **Brand colours** are defined once at the top of `assets/styles.css` as CSS custom properties (`--c-primary`, `--c-accent`, etc.). Change them in one place and the whole site updates.
- [ ] **JS opening-hours logic** lives in `assets/main.js`. The `HOURS` constant near the top must match the visible hours on `index.html` and `contact.html`.
- [ ] **No tracking, no third-party fonts, no analytics**. If you ever add analytics, update `cookies.html` to disclose it.
- [ ] **Forms use `mailto:` fallback** — they open the user's email client with a pre-filled message rather than submitting to a backend. If you'd prefer real form submissions (with spam protection, attachments, etc.), wire the forms up to a service like Formspree, Basin, or Netlify Forms.

---

## 12. Suggested first-pass review order

If you only have 30 minutes, do these in this order:

1. **Section 1** — Verify critical facts (10 min)
2. **Section 4** — Confirm doctor qualifications & clinic days (5 min)
3. **Section 3** — Tick services to keep, remove the rest (10 min)
4. **Section 7** — Skim small copy items (5 min)

Section 2 (fees) and §5 (photos) can wait until you've gathered the actual data / files. Sections 8–11 are post-launch polish.
