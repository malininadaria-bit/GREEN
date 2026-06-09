# Green — Home Goods Landing Page

A static landing page for the GREEN home goods brand.
Built with plain HTML, CSS, and vanilla JavaScript — no frameworks, no build tools.
Ready to deploy on GitHub Pages in minutes.

---

## Project structure

```
green-landing/
├── index.html          ← main page
├── css/
│   └── style.css       ← all styles
├── js/
│   └── main.js         ← nav toggle, form, scroll
├── images/             ← put your photos here (see below)
└── README.md
```

---

## How to add your photos

All photos go in the `images/` folder.
Then update `index.html` or `css/style.css` as described below.

### 1. Hero background (banner photo)

Open `css/style.css` and find the `.hero` rule (~line 120).
Replace the comment block with:

```css
.hero {
  background-image: url('../images/banner.jpg');
  background-size: cover;
  background-position: center;
}
```

Recommended file: `Mockup_4 - Banner.png` → rename to `banner.jpg`

---

### 2. Hero photo grid (right side)

In `index.html`, find the three `.hero-photo` divs and replace the `<span>` placeholders:

```html
<!-- Tall left photo -->
<div class="hero-photo hero-photo--tall">
  <img src="images/lifestyle.jpg" alt="Green home goods lifestyle" />
</div>

<!-- Top right -->
<div class="hero-photo">
  <img src="images/kitchenware.jpg" alt="Green glass kitchenware" />
</div>

<!-- Bottom right -->
<div class="hero-photo">
  <img src="images/sleepers.jpg" alt="Green sleepers" />
</div>
```

Recommended:
- Tall left: `Mockup_5 - social_media_post.png`
- Top right: `Mockup_2 - kitchenware.png`
- Bottom right: `Mockup_1 - sleepers.png`

---

### 3. Value proposition product mockup

In `index.html`, find `.value-visual` and replace the `<span>`:

```html
<div class="value-visual">
  <img src="images/kitchenware-detail.jpg" alt="Green glass kitchenware components" />
</div>
```

Recommended: `Mockup_2 - kitchenware.png`

---

### 4. Social proof grid (2×2 photos)

In `index.html`, find the four `.proof-item` divs and add `<img>` tags inside each:

```html
<div class="proof-item">
  <img src="images/sleepers.jpg" alt="Green sleepers on a rug" />
  <div class="proof-caption">
    <p>Sleepers</p>
    <span>Buenos Aires, June</span>
  </div>
</div>
```

Recommended photos:
- Item 1: `Mockup_1 - sleepers.png`        → Buenos Aires, June
- Item 2: `Mockup_2 - kitchenware.png`     → New York, October
- Item 3: `Mockup_3 - hat.png`             → Moroccan countryside, July
- Item 4: `Mockup_5 - social_media.png`    → Copenhagen, February

---

## How to deploy on GitHub Pages

### Step 1 — Create a GitHub repository

1. Go to https://github.com/new
2. Name it `green-landing` (or anything you like)
3. Set it to **Public**
4. Click **Create repository**

### Step 2 — Upload the files

Option A — drag and drop (easiest):
1. Open your new repository on GitHub
2. Click **Add file → Upload files**
3. Drag the entire `green-landing/` folder contents (index.html, css/, js/, images/)
4. Click **Commit changes**

Option B — via terminal (if you have Git installed):
```bash
cd green-landing
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/green-landing.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. In your repository, go to **Settings → Pages**
2. Under **Source**, select **Deploy from a branch**
3. Choose branch: **main**, folder: **/ (root)**
4. Click **Save**

Your site will be live in ~1 minute at:
`https://YOUR-USERNAME.github.io/green-landing/`

---

## Contact form (optional)

The form currently shows a success message on submit.
To actually receive form submissions by email, use **Formspree** (free):

1. Create an account at https://formspree.io
2. Create a new form — you'll get a URL like `https://formspree.io/f/xyzabcde`
3. In `js/main.js`, uncomment the `fetch(...)` block and replace the URL with yours

---

## Fonts

Loaded from Google Fonts (no download needed):
- **Playfair Display** — headings and brand name
- **DM Sans** — body text and UI

---

## Brand colors

| Name     | Hex       | Used for                    |
|----------|-----------|-----------------------------|
| Forest   | `#1F2F26` | headings, footer background |
| Moss     | `#3C4B37` | hero background, buttons    |
| Celadon  | `#6E8477` | secondary text, labels      |
| Sand     | `#D8D2C1` | borders, dividers           |
| Cream    | `#F2EFE7` | page background             |
| Ivory    | `#F7F4ED` | form background             |
