# Comics website

A simple, free-to-host website for webtoon-style (vertical scroll) comics, with support for multiple series.

**Features:** a home page with every series, a "Latest updates" list and "Continue reading";
a page for each series with its episode list (it marks episodes already read and new ones);
a vertical-scroll reader with prev/next, an episode picker, arrow-key shortcuts, a progress bar and
tap-to-hide controls; dark mode; works well on phones.

There is no database and no build step: it's plain HTML/CSS/JS.

---

## Adding comics (the only part you'll do regularly)

### 1. Put the images in a folder
```
comics/
  my-new-series/
    cover.jpg          <- cover image, tall (about 3:4) looks best
    ep1/
      1.jpg
      2.jpg
      3.jpg ...        <- pages/strips in reading order
    ep2/
      1.jpg ...
```
Tips: export panels at **800–1000px wide**. Slicing a long webtoon strip into several images
(roughly 1000–3000px tall each) makes pages load faster. Name them 1, 2, 3, not 01, 02.

### 2. Add it to `comics.js`
Open `comics.js` and copy one of the existing series blocks:
```js
{
  slug: "my-new-series",          // must match the folder name
  title: "My New Series",
  tagline: "One-line hook.",
  description: "Longer blurb for the series page.",
  genres: ["Fantasy", "Romance"],
  status: "Ongoing",              // Ongoing / Completed / Hiatus
  cover: "comics/my-new-series/cover.jpg",
  color: "#f59e0b",               // accent color for this series
  episodes: [
    { title: "Chapter One", date: "2026-12-20", pages: 8 },
  ],
},
```
To **post a new episode**, add the image folder (`ep2/`, ...) and add one line to that series' `episodes` list.
Images default to `.jpg`; for PNGs add `ext: "png"` to the episode.

Also edit `SITE` at the top of `comics.js` for the site name, tagline, about text and social links.

### 3. Remove the demo content
Delete the three example series from `comics.js` and their folders in `comics/`
(`moon-bakery`, `static-hearts` and `fern-and-the-deep`).

---

## Preview on your computer
Double-clicking `index.html` works. Or, from this folder, run:
```
python3 -m http.server
```
and open http://localhost:8000

## Put it online for free

**Option A: Netlify Drop (easiest, no account setup needed)**
1. Go to https://app.netlify.com/drop
2. Drag this whole folder onto the page. You get a link right away.
3. Make a free account to keep the site and choose a name (e.g. `yourname.netlify.app`).
   To update it, drag the folder in again.

**Option B: GitHub Pages**
1. Create a GitHub repo and upload these files.
2. In the repo, go to Settings → Pages → Deploy from branch → `main` / root.
3. The site will be at `https://<username>.github.io/<repo>/`. To post updates, upload new images and the edited `comics.js`.

Both work with a custom domain (e.g. `herstudio.com`) if you buy one later.
