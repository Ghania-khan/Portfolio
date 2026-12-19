# Ghania Khan – Portfolio (HTML + CSS + vanilla JavaScript)

**Why this stack:** no frameworks or libraries, so nothing to install, nothing to break, fast loading, and easy for you to edit. Animations (reveal, typewriter, particles, 3D tilt, magnetic buttons, cursor ring, progress bar) are hand-written and respect "reduce motion" settings.

## Folders
- `index.html` – page structure · `css/style.css` – design · `js/main.js` – animations/logic
- `js/content.js` – **ALL your text, links and image paths (edit this most)**
- `assets/icons` – favicon only

## Backgrounds
Animated gradient, glow orbs, moving grid, mouse glow and canvas particles are in `css/style.css` (`.atm`, `.bo`, `.grid`) and `js/main.js` (particles). All are decorative (`pointer-events:none`) and turn off with reduced-motion settings. To tone down, lower `opacity` on `.bo` or the particle count in `main.js`.

## Run it (beginner steps)
1. Download the ZIP and right-click → **Extract All** (Mac: double-click).
2. Install VS Code from https://code.visualstudio.com (Next → Next → Install).
3. VS Code → File → Open Folder → choose `Ghania_Khan_Portfolio`.
4. Click the Extensions icon (left bar), search **Live Server** (Ritwick Dey), click Install. No other extension is needed and no `npm install` is needed.
5. Right-click `index.html` → **Open with Live Server**. It opens in your browser. (Double-clicking index.html also works.)

## Images
The site uses **no photos or uploads at all**. Hero, project, certificate and conference visuals are pure CSS/SVG. Only `assets/icons/favicon.svg` remains.

## Update content
Open `js/content.js`: edit skills, project text, certificate text/icons, `github:""` and `demo:""` links (add your real repo/demo URLs and the buttons appear), education, experience, certificates. Save and the page refreshes.

## Contact form
It validates input. Until you configure a service, it opens your email app instead (it does not pretend to send). To send directly: create a free form at https://formspree.io, copy its URL, and paste it into `FORM_ENDPOINT` in `js/content.js`.

## Publish with GitHub Pages
1. Create a GitHub repo (e.g. `portfolio`), then Add file → Upload files → drag in everything inside the folder → Commit.
2. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)` → Save.
3. After ~1 minute your site is at `https://ghania-khan.github.io/portfolio/`. Netlify drag-and-drop also works.
