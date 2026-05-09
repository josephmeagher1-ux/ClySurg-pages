# Clybaun Surgery — Website

A modernised, fully responsive website for Clybaun Surgery (Dr. Patrick Meagher), Knocknacarra, Galway. Built as a static HTML/CSS/JS site — no build step, no dependencies.

## How to view it

Just open `index.html` in any browser. Or serve the folder with any static server, e.g.:

```sh
# from this directory
python3 -m http.server 8000
# then open http://localhost:8000
```

## Files

```
index.html           Home page
services.html        Full service catalogue
team.html            Doctor bios
fees.html            Indicative fee schedule
contact.html         Contact details, map, enquiry form
faqs.html            Frequently asked questions
forms.html           Useful forms / HSE links
appointments.html    Booking info & 10to8 link
prescriptions.html   Repeat prescription request form
cancel.html          Appointment cancellation form
privacy.html         GDPR privacy statement
cookies.html         Cookie policy
assets/
  styles.css         Single CSS file — design system + components
  main.js            Vanilla JS — drawer, theme, open-now, copy, reveal
  logo.svg           Practice logo (placeholder — replace if a brand mark exists)
```

## What's modern about this rebuild

- Mobile-first responsive across phone, tablet and desktop
- WCAG 2.1 AA accessibility (skip link, ARIA, focus rings, semantic landmarks)
- Light/dark mode (system-detected + manual toggle, persisted in localStorage)
- Live "open now" status badge on hero and contact page (reads current time)
- Persistent emergency strip with WestDoc + 999/112 numbers
- Schema.org `MedicalBusiness` JSON-LD on home page for SEO rich results
- Zero third-party trackers, no Google Fonts, no analytics — GDPR-clean
- OpenStreetMap embed instead of Google Maps (privacy-friendly)
- Print-friendly stylesheet (fees & forms print cleanly)
- 10to8 online booking deep link
- `mailto:` form fallbacks — every form works without a backend
- Copy-to-clipboard on phone numbers and emails

## Review checklist for Dr. Meagher

The site uses verified facts where they could be confirmed; everything else is a placeholder for review. The most important items to look at:

### Verified facts (please confirm still correct)

- [ ] **Address**: Clybaun Road, Knocknacarra, Galway, H91 AKK3
- [ ] **Phone**: 091 520 055
- [ ] **Email**: pmeagher@doctor.com
- [ ] **Healthmail**: patrick.meagher@healthmail.ie · ciara.meagher@healthmail.ie
- [ ] **GMS panel**: yes
- [ ] **Out-of-hours partner**: WestDoc (0818 360 000)
- [ ] **CervicalCheck**: registered provider
- [ ] **Online booking**: 10to8 (existing patients)

### Doctors

- [ ] **Dr. Patrick Meagher** — qualifications listed: MB BCh BAO, DCH, D Obs, DO, MRCGP, Dip Occ Med. Clinic days: Mon/Tue/Wed.
- [ ] **Dr. Ciara Meagher** — qualifications listed: MB BCh BAO, MICGP, MRCPI, DRCOG, DCH, LARC Trainer, Dermatology cert. Clinic days: Thu/Fri.
- [ ] Bios on `team.html` describe each doctor accurately
- [ ] Headshot photos to be added when supplied (currently shown as initials avatar)

### Opening hours (assumed — please confirm)

- [ ] Mon–Fri: 08:30 – 18:00
- [ ] Sat: 09:00 – 13:00
- [ ] Sun: closed
- [ ] Bank holidays: closed

If hours differ, edit them in:
- `index.html` (hero hours card)
- `contact.html` (hours card)
- `faqs.html` (text references)
- `assets/main.js` (the `HOURS` constant powers the live "open now" badge)
- `index.html` JSON-LD `openingHoursSpecification`

### Services — included by analogy with similar practices

Some services aren't yet confirmed for Clybaun but are included because they're standard at comparable Galway-area GP practices. Please review whether each is offered:

- [ ] Cryotherapy (warts, skin tags, etc.)
- [ ] Minor surgery / lesion removal
- [ ] ECG, 24-hour BP monitoring, spirometry
- [ ] Sexual health screening (full STI panel)
- [ ] Travel medicine + travel vaccines (incl. Yellow Fever)
- [ ] Occupational / pre-employment medicals
- [ ] Driving licence Group 1 & Group 2 medicals
- [ ] Wellman / Wellwoman screening
- [ ] House calls within local catchment

If any aren't offered, remove the relevant `<li>` from `services.html` and the matching row from `fees.html`.

### Fees — INDICATIVE only

All fees on `fees.html` are sourced from comparable Galway GP practices and clearly marked as indicative. **Please replace with Clybaun's actual private fees before going live.**

### Other placeholders

- [ ] **Practice nurse / reception team** — not currently listed (the research couldn't confirm names). Add bios on `team.html` if desired.
- [ ] **Catchment area** — provisional list (Knocknacarra, Salthill, Barna, Bushypark, Newcastle). Confirm.
- [ ] **Bus routes** — `contact.html` mentions City Direct 405 and Bus Éireann 401 with a `Verify` tag. Confirm or remove.
- [ ] **Insurance affiliations** — `fees.html` mentions Laya/VHI/Irish Life Health receipts. Direct insurer-billing arrangements are flagged for confirmation.
- [ ] **Free contraception scheme age band** — set to 17–35. Update if HSE eligibility changes.
- [ ] **Practice nurse fee** (€40 on `fees.html`) — confirm or remove if no nurse on site.
- [ ] **Form download links** on `forms.html` — practice-specific PDFs (Wellman, Wellwoman, New Patient, Travel) are placeholder `#` links pending the real PDFs.
- [ ] **Privacy statement date** on `privacy.html` — needs the date of the most recent review.
- [ ] **Logo** (`assets/logo.svg`) — generic placeholder. Replace with a real brand mark if one exists.
- [ ] **Hero illustration** on `index.html` — abstract SVG of a building. Could be replaced with a real photo of the practice.

### Things you might want to add later

- A real photo of the practice exterior (replaces the SVG hero illustration).
- Doctor headshots (replaces the initials avatars).
- A short blog / news section for seasonal updates (flu jabs, opening hours over Christmas, etc.).
- A patient-feedback section once consented testimonials are available.
- Direct insurer-billing setup if Laya/VHI/Irish Life have it for your panel.

## Editing the site

It's plain HTML. Open the relevant `.html` file in any text editor and edit the text. The header and footer are repeated on each page — if you change one, change all 12 (or ask a developer to set up an include system).

The CSS uses custom properties at the top of `assets/styles.css` — you can change the brand colour by editing `--c-primary` and `--c-primary-hover` in one place.

## Hosting

This is a static site and will run on any host. Recommended free options:
- **Netlify** — drag-and-drop the folder at https://app.netlify.com/drop
- **Cloudflare Pages** — connect a GitHub repo
- **GitHub Pages** — push the folder to a repo and enable Pages
- The practice's existing web host (just FTP the files into the public folder)

## Browser support

Designed for evergreen browsers (Chrome, Edge, Safari, Firefox — last 2 years). Falls back gracefully on older browsers — content remains accessible without theming or transitions.
