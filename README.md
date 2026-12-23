# Hairul: Personal Website

A one-page, bilingual (English / Bahasa Melayu), mobile-friendly personal site inspired by the Malaysia Design System (MyDS).

## Folder structure

```
website/
├── index.html              ← page layout (rarely needs editing)
├── content/content.json    ← ✏️ ALL your text, links and image paths
├── css/style.css           ← colours & styling (MyDS-inspired)
├── js/app.js               ← builds the page from content.json
└── assets/
    ├── img/                ← photos (replace with your own)
    └── vendor/qrcode.min.js
```

## How to update content

Open `content/content.json` in any text editor (VS Code or Notepad++ work well).

- Every text with `"en"` and `"ms"` is shown according to the EN/BM toggle.
- Anything starting with **SAMPLE:** / **SAMPEL:** is placeholder text. Replace it with details from your CV.
- To add an item (e.g. a new article), copy an existing `{ ... }` block in the list, paste it after a comma, and edit it.
- Writing types in `ideas.items[].type`: `cabinet`, `academic`, `article`, `book`.
- Leave `"link": ""` empty to hide the link button.
- After editing, check the JSON is valid at https://jsonlint.com (a missing comma is the most common mistake).

### Still to confirm

Content now comes from your CV (Hairul-CV-2025). A few items weren't in the CV:

| What | Where in content.json |
|---|---|
| Year and awarding body for the KARISMA CCAP and Platinum awards | `achievements` (year is left empty, so no badge shows) |
| Digital Sandbox (IDEA) year and details | `career.initiatives` |
| Two sample articles (marked SAMPLE) | `ideas.items` with `"type": "article"` (delete them if you have none) |
| Real award ceremony photos (currently graphics) | `achievements[].image` |

Writing items can also take `"status": "progress"` to show an "In progress" badge.

### Replacing photos

Put your photos into `assets/img/` and update the path in `content.json`:

- Profile photo: `profile.photo`. Currently `profile.jpg`, your retouched CV photo on a blue studio backdrop. `profile-cutout.png` is the same photo with a transparent background, for other uses.
- Award photos: `achievements[].image` (landscape, 4:3, e.g. 1200×900)
- Initiative photos: `career.initiatives[].image` (16:9)

Keep each photo under about 300 KB so the site loads fast on mobile.

The stock photos in `assets/img/*.jpg` come from Unsplash (free to use under the Unsplash License).

## Preview on your computer

Browsers block loading `content.json` when you double-click `index.html`, so run a tiny local server:

```bash
cd website
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish it (free options)

- **GitHub Pages:** push the `website` folder to a repo, then go to Settings → Pages → Deploy from branch.
- **Netlify / Cloudflare Pages:** drag-and-drop the `website` folder.

After publishing, set `contact.website` to your site URL so it's included in the downloadable contact card and QR code.

## Features

- EN / BM toggle (remembers your choice) and light / dark mode
- Downloadable contact card (`.vcf`) and a scannable QR code that saves your contact, plus a "Save QR" PNG
- "Ask me" form that opens WhatsApp with a pre-filled message to your number
- Filterable writing list (Cabinet papers, academic, articles, books)
- Click an award photo to enlarge it
