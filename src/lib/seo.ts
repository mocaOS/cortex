import type { Metadata } from "next";

export const SITE_URL = "https://cortex.eco";
export const SITE_NAME = "Cortex";
export const DEFAULT_OG_IMAGE = "/social-prev.jpg";

type PageMetaInput = {
  /** <title> and default OG/Twitter title. */
  title: string;
  /** Meta description and default OG/Twitter description. */
  description: string;
  /** Route path, e.g. "/features" or "/" for the homepage. Drives the canonical URL. */
  path: string;
  /** Page-specific OG/Twitter title, if it should differ from the document title. */
  ogTitle?: string;
  /** Page-specific OG/Twitter description, if it should differ from the meta description. */
  ogDescription?: string;
  /** Social preview image. Defaults to the square fallback; pass a 1920x1080 hero for a large card. */
  image?: string;
  /** Descriptive alt text for the social image (image SEO + accessibility). */
  imageAlt?: string;
  /** Page-specific keywords appended to the metadata. */
  keywords?: string[];
};

/**
 * Builds a complete, GEO-friendly Metadata object for a route: canonical URL,
 * Open Graph (with sized image + siteName + url) and a Twitter card. Hero images
 * (anything other than the square default) are emitted as a 1920x1080
 * `summary_large_image` card for maximum reach when the page is shared or ingested.
 *
 * `metadataBase` is set in the root layout, so relative `path`/`image` values
 * resolve to absolute URLs automatically.
 */
export function pageMetadata(input: PageMetaInput): Metadata {
  const {
    title,
    description,
    path,
    ogTitle,
    ogDescription,
    image = DEFAULT_OG_IMAGE,
    imageAlt,
    keywords,
  } = input;

  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const isHero = image !== DEFAULT_OG_IMAGE;
  const resolvedTitle = ogTitle ?? title;
  const resolvedDescription = ogDescription ?? description;
  const alt = imageAlt ?? resolvedTitle;

  const ogImage = {
    url: image,
    width: isHero ? 1920 : 512,
    height: isHero ? 1080 : 512,
    alt,
    type: image.endsWith(".png") ? "image/png" : "image/jpeg",
  };

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url,
      title: resolvedTitle,
      description: resolvedDescription,
      images: [ogImage],
    },
    twitter: {
      card: isHero ? "summary_large_image" : "summary",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [image],
    },
  };
}
