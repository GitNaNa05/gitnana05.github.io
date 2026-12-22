# aboutanyshya.com

Personal portfolio for **Anyshya H.**, a static site built with plain HTML, CSS, and vanilla JavaScript. There is no build step and nothing to install.

```
index.html        Single-page site
css/styles.css    All styles (design tokens at the top in :root)
js/main.js        Menu, nav highlighting, scroll reveals, photo placeholders
images/           Photos, favicon, social share image
assets/           resume.pdf
CNAME             Custom domain for GitHub Pages
```

## Preview locally

Open `index.html` in a browser, or run a small local server from this folder:

```bash
python3 -m http.server
```

Then visit http://localhost:8000. (On Windows, use `python` if `python3` isn't found.)

## Deploy to GitHub Pages

1. Create a GitHub repository named `aboutanyshya` and push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/GitNaNa05/aboutanyshya.git
   git push -u origin main
   ```
2. In the repo, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
3. Under **Custom domain**, enter `aboutanyshya.com` and save. (The `CNAME` file already contains it.)
4. At your domain registrar, point the domain to GitHub Pages:
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www`: `GitNaNa05.github.io`
5. Once DNS is working (it can take up to a day), tick **Enforce HTTPS**.

## Replace placeholder images

Every photo sits in a frame that says "Photo placeholder: images/…" until the real file exists. To add a photo, save it in `images/` with the **exact filename** shown. No HTML changes are needed; it appears automatically.

| File | Where it shows | Suggested shape |
| --- | --- | --- |
| `images/hero.jpg` | Hero portrait | 4:5 portrait, about 800×1000 |
| `images/about-1.jpg` | About collage (tall) | 3:4 portrait |
| `images/about-2.jpg`, `images/about-3.jpg` | About collage | Square |
| `images/project-smm.png` | Student-Made Mizzou card | 16:10, about 800×500 |
| `images/project-commpassion.png` | CommPassion card | 16:10 |
| `images/project-app-tracker.png` | App tracker card | 16:10 |
| `images/project-bgc-research.jpg` | BGC research card | 16:10 |
| `images/experience-cyber-creationz.jpg` | Timeline (Cyber Creationz PM intern) | Square |
| `images/experience-kcpl.jpg` | Timeline (KC Public Library) | Square |
| `images/experience-bgc.jpg` | Timeline (Boys & Girls Clubs) | Square |
| `images/favicon.png` | Browser tab icon (currently a pink dot) | Square, 64×64 or larger |
| `images/og-image.png` | Link preview on LinkedIn, iMessage, etc. (currently plain) | 1200×630 |

Photos are cropped to fit their frame (`object-fit: cover`), so center the subject. Keep files under about 300 KB each for fast loading. If you change a photo's subject, update its `alt` text in `index.html`.

If you'd rather not use one of the optional timeline photos, delete that `<figure>` and change `entry entry--media` to `entry` on its article.

## Replace the resume

Save your resume as `assets/resume.pdf`, replacing the placeholder file. Both "Download resume" buttons link to it, and visitors get it as `Anyshya-H-Resume.pdf`.

## Changing the look

Colors, fonts, spacing, radii, and shadows are all CSS custom properties at the top of `css/styles.css`. The accent pink (`--pink: #c2185b`) passes WCAG AA contrast on both white and cream. If you change it, check the new color with a contrast checker.

## Placeholders to fill before launch

- [ ] **NSBE Chapter President**: dates and a highlight (`index.html`, Leadership section)
- [ ] **Mizzou 101 PLA**: dates and a highlight
- [ ] **Griffiths Leadership Society**: your role, dates, and a highlight (currently listed as "Member")
- [ ] **Nonprofit app tracker description**: replace the `[PLACEHOLDER …]` sentence in the Projects section
- [ ] **Nonprofit app tracker GitHub link**: set `APP_TRACKER_REPO` at the top of `js/main.js`. The disabled "Coming soon" button turns into "View on GitHub" on its own.
- [ ] **Photos**: all 11 photos listed above, plus a real `favicon.png` and `og-image.png`
- [ ] **Resume**: replace `assets/resume.pdf`
