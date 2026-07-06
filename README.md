# Shree Ganesan Balaji Industries — Website

A simple product catalog and enquiry site for SGBI's mudguards, shutter cover boxes, and
tool boxes, with WhatsApp ordering built in.

## Folder structure

```
sgbi-website/
├── index.html        ← main page (open this in a browser to view the site)
├── css/
│   └── style.css     ← all styling (colors, layout, fonts)
├── js/
│   └── script.js      ← product data, search/filter logic, WhatsApp links, menu behavior
├── images/
│   ├── logo.jpg        ← header logo photo
│   ├── mudguard.jpg     ← mudguard product photo
│   ├── shutter-box.jpg  ← shutter cover box product photo
│   └── toolbox.jpg      ← tool box product photo
└── README.md          ← this file
```

Open `index.html` directly in any browser (double-click it) to preview the site locally —
no installation needed.

## Things you'll likely want to edit

### 1. WhatsApp number
In `js/script.js`, near the top:
```js
const WHATSAPP_NUMBER = "919940299640";
```
Replace with your number (country code + number, no `+`, no spaces).

### 2. Products and rates
Still in `js/script.js`, find the `products` array. Each product looks like:
```js
{ name:"Mudguard — Single Axle", category:"Mudguards", spec1label:"Material",
  spec1:"1.2 mm MS Sheet", spec2label:"Fits", spec2:"Tractor / Single Axle Trailer",
  unit:"starting from, per pair", rate:850, tag:"Popular" },
```
- `rate` is a number (no ₹ symbol). Set `rate: null` for "Custom Quote" items (like the
  fully-customized tool box).
- `tag` is optional — the small badge shown top-right of a card (e.g. "Popular",
  "Best Seller"). Remove the field entirely if you don't want a badge.
- To add a new product, copy an existing object, edit the fields, and place it in the
  array. Its `category` must match one of `"Mudguards"`, `"Shutter Boxes"`, or
  `"Tool Boxes"` to use the existing photo, or add a new category with its own image
  (see below).

### 3. Product photos
Drop a new photo into `images/` and either:
- Replace an existing file (keep the same filename), or
- Add a new one and update the `productIllustrations` object in `js/script.js` to
  point to it for a new category.

### 4. Business details
In `index.html`:
- Shop name/logo: header section near the top, and footer near the bottom.
- Address: footer section.
- GSTIN: search for `Seller Verification` section.
- About text: search for `About SGBI` section.

### 5. Colors / theme
All colors are defined as CSS variables at the very top of `css/style.css`:
```css
:root{
  --charcoal:#132340;   /* dark navy used in header, hero, footer */
  --amber:#B4924A;      /* gold accent used for buttons, tags, highlights */
  --bg:#F3F5F7;          /* light page background */
  ...
}
```
Changing these values updates the color everywhere on the site.

## Publishing the site

Since this is a static site (HTML/CSS/JS only, no server or database needed), you have
several free options:

### Option A — Netlify Drop (easiest, 2 minutes)
1. Go to https://app.netlify.com/drop
2. Drag the whole `sgbi-website` folder onto the page
3. You'll get a live link instantly (e.g. `yoursite.netlify.app`)

### Option B — GitHub Pages
1. Create a GitHub repository and upload all files in this folder
2. In the repo, go to Settings → Pages, and enable Pages for the main branch
3. Your site will be live at `yourusername.github.io/reponame`

### Option C — Your own hosting (GoDaddy, Hostinger, etc.)
1. Upload the entire `sgbi-website` folder to your hosting via File Manager or FTP,
   into the `public_html` folder (or a subfolder if you want it at a sub-path)
2. Make sure `index.html` stays in the same folder as `css/`, `js/`, and `images/`
   (don't separate them)

## Notes

- No backend, database, or login system — "My Orders" and "Message" in the menu route
  to WhatsApp since there's no order-tracking system behind this site.
- All product/search filtering happens in the browser (no server needed).
- Tested for mobile responsiveness (menu, search, and product grid all adapt to small
  screens).
