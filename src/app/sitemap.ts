import type { MetadataRoute } from "next";

const baseUrl = "https://cortex.eco";

// Last meaningful content/SEO refresh. Bump when pages change materially.
const lastModified = new Date("2026-06-15");

type Entry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  image: string;
};

// Each route advertises its hero image to the sitemap (image sitemap support),
// matching the Open Graph preview used when the page is shared or ingested.
const routes: Entry[] = [
  { path: "", changeFrequency: "weekly", priority: 1.0, image: "/background_01.jpg" },
  { path: "/features", changeFrequency: "weekly", priority: 0.9, image: "/Background_07.jpeg" },
  { path: "/pricing", changeFrequency: "weekly", priority: 0.9, image: "/Background_03.jpg" },
  { path: "/use-cases", changeFrequency: "weekly", priority: 0.9, image: "/Background_02.jpg" },
  { path: "/apps", changeFrequency: "weekly", priority: 0.8, image: "/Background_04.jpg" },
  { path: "/about", changeFrequency: "monthly", priority: 0.8, image: "/Background_05.jpg" },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7, image: "/Background_06.jpg" },
  { path: "/compare/rag", changeFrequency: "monthly", priority: 0.8, image: "/Background_07.jpeg" },
  { path: "/compare/vector-databases", changeFrequency: "monthly", priority: 0.8, image: "/Background_06.jpg" },
  { path: "/compare/diy", changeFrequency: "monthly", priority: 0.8, image: "/Background_03.jpg" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, changeFrequency, priority, image }) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
    images: [`${baseUrl}${image}`],
  }));
}
