import { readdirSync, readFileSync } from "fs";
import { join } from "path";

const BASE_URL = "https://www.2kdetailing.opole.pl";

const staticRoutes = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/oferta", priority: 0.95, changeFrequency: "weekly" },
  {
    path: "/oferta/korekta-lakieru",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    path: "/oferta/powloka-ceramiczna",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  { path: "/oferta/folia-ppf", priority: 0.9, changeFrequency: "monthly" },
  {
    path: "/oferta/pranie-tapicerki",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/oferta/renowacja-skor",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/oferta/detailing-wnetrza",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/oferta/regeneracja-reflektorow",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/oferta/przyciemnianie-szyb",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/oferta/auto-detailing",
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    path: "/oferta/myjnia-reczna",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  { path: "/cennik", priority: 0.85, changeFrequency: "weekly" },
  { path: "/obsluga-eventow", priority: 0.9, changeFrequency: "weekly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/recenzje", priority: 0.8, changeFrequency: "monthly" },
  { path: "/galeria", priority: 0.75, changeFrequency: "monthly" },
  { path: "/kontakt", priority: 0.7, changeFrequency: "monthly" },
  { path: "/polityka-prywatnosci", priority: 0.1, changeFrequency: "yearly" },
];

const SITE_LAST_MODIFIED = new Date("2026-12-14T00:00:00.000Z");

function getBlogSlugs() {
  try {
    const postsDir = join(process.cwd(), "content", "posts");
    const files = readdirSync(postsDir);
    return files
      .filter(
        (f) =>
          f.endsWith(".jsx") ||
          f.endsWith(".tsx") ||
          f.endsWith(".mdx") ||
          f.endsWith(".md"),
      )
      .map((f) => {
        const slug = f.replace(/\.(jsx|tsx|mdx|md)$/, "");
        const filePath = join(postsDir, f);
        const content = readFileSync(filePath, "utf8");
        const dateMatch = content.match(/date:\s*["'](\d{4}-\d{2}-\d{2})["']/);
        const lastModified = dateMatch
          ? new Date(`${dateMatch[1]}T00:00:00.000Z`)
          : SITE_LAST_MODIFIED;
        return {
          slug,
          lastModified,
        };
      });
  } catch {
    return [];
  }
}

// Slugi dla galerii (realizacje)
const gallerySlugs = [
  "korekta-lakieru",
  "powloka-ceramiczna",
  "folia-ppf",
  "pranie-tapicerki",
  "renowacja-skor",
  "regeneracja-reflektorow",
  "przyciemnianie-szyb",
];

export default function sitemap() {
  // Statyczne trasy (stała data zamiast new Date(), żeby każdy build nie resetował lastmod)
  const staticEntries = staticRoutes.map(
    ({ path, priority, changeFrequency }) => ({
      url: path === "/" ? BASE_URL : `${BASE_URL}${path}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency,
      priority,
    }),
  );

  // Dynamiczne wpisy bloga
  const blogSlugs = getBlogSlugs();
  const blogEntries = blogSlugs.map(({ slug, lastModified }) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  // Dynamiczne wpisy galerii
  const galleryEntries = gallerySlugs.map((slug) => ({
    url: `${BASE_URL}/galeria/${slug}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries, ...galleryEntries];
}
