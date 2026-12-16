/*
  ============================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT TO ADD COMICS
  ============================================================

  SITE: the name, tagline and about text shown on the site.

  SERIES: one entry per comic series. For each series:
    slug        short id with no spaces; it must match the folder name in /comics
    title       display title
    tagline     one-line hook shown on cards
    description longer blurb shown on the series page
    genres      list of tags
    status      "Ongoing", "Completed" or "Hiatus"
    cover       path to a cover image (tall images look best, about 3:4)
    banner      (optional) a wide image for the top of the series page
    color       (optional) accent color for this series
    episodes    list of episodes, oldest first

  For each episode:
    title   episode title
    date    "YYYY-MM-DD" (used for the "Latest updates" list)
    pages   how many image files the episode has
    ext     (optional) image extension, "jpg" by default

  Episode images go in:  comics/<slug>/ep<number>/1.jpg, 2.jpg, 3.jpg ...
  e.g. comics/moon-bakery/ep1/1.jpg

  If the files are named differently, list them instead of giving a number:
    images: ["comics/moon-bakery/ep1/panel-a.png", "comics/moon-bakery/ep1/panel-b.png"]
*/

const SITE = {
  name: "PinkSapling",
  tagline: "Webcomics by PinkSapling",
  about:
    "Hi! I draw comics about cozy magic, weird little creatures and people figuring things out. New episodes drop every week or two. Thanks for reading! ♡",
  links: [
    // { label: "Instagram", url: "https://instagram.com/yourname" },
    // { label: "Ko-fi", url: "https://ko-fi.com/yourname" },
  ],
};

const SERIES = [
  {
    slug: "moon-bakery",
    title: "Moon Bakery",
    tagline: "A witch opens a bakery that only appears at midnight.",
    description:
      "Juniper's bread is enchanted, her oven is haunted, and her customers are… unusual. A slow-burn cozy fantasy about found family and very good croissants.",
    genres: ["Fantasy", "Slice of Life", "Cozy"],
    status: "Ongoing",
    cover: "comics/moon-bakery/cover.svg",
    color: "#8b7cf6",
    episodes: [
      { title: "Open After Midnight", date: "2026-10-02", pages: 6, ext: "svg" },
      { title: "The Ghost in the Oven", date: "2026-10-16", pages: 6, ext: "svg" },
      { title: "Sourdough Starter (Sentient)", date: "2026-11-01", pages: 6, ext: "svg" },
      { title: "A Customer With Too Many Eyes", date: "2026-12-10", pages: 6, ext: "svg" },
    ],
  },
  {
    slug: "static-hearts",
    title: "Static Hearts",
    tagline: "Two rival radio hosts. One shared frequency.",
    description:
      "When a glitch merges their late-night shows, Mara and Theo have to share the airwaves, and maybe more. A rom-com with feelings.",
    genres: ["Romance", "Comedy"],
    status: "Ongoing",
    cover: "comics/static-hearts/cover.svg",
    color: "#f472b6",
    episodes: [
      { title: "Dead Air", date: "2026-11-05", pages: 6, ext: "svg" },
      { title: "Call-In Line", date: "2026-11-28", pages: 6, ext: "svg" },
    ],
  },
  {
    slug: "fern-and-the-deep",
    title: "Fern & the Deep",
    tagline: "A lighthouse keeper's kid finds something in the tide pools.",
    description:
      "A short, complete adventure about curiosity, the ocean, and a creature that just wants to go home.",
    genres: ["Adventure", "All Ages"],
    status: "Completed",
    cover: "comics/fern-and-the-deep/cover.svg",
    color: "#2dd4bf",
    episodes: [
      { title: "Low Tide", date: "2026-06-01", pages: 6, ext: "svg" },
      { title: "The Thing in the Pool", date: "2026-06-15", pages: 6, ext: "svg" },
      { title: "Storm Season", date: "2026-07-01", pages: 6, ext: "svg" },
    ],
  },
];
