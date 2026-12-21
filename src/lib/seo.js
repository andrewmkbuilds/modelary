export const SITE_URL = "https://modelary.xyz";
export const SITE_NAME = "Modelary";
export const SUPPORT_EMAIL = "support@modelary.xyz";
export const OG_IMAGE_URL =
  "https://media.base44.com/images/public/6b290dae7df4b322c52fdc19/716133f760de507f4aae287c9a8fbb08_generated_image.png";
export const OG_IMAGE_ALT =
  "A diecast sports car and a scale model aircraft arranged on a navy background";

// Shared per-page metadata: canonical URL, Open Graph and Twitter cards.
export function pageMeta({ title, description, path = "/", noindex = false }) {
  const url = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:type", content: "website" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE_URL },
      { name: "twitter:image:alt", content: OG_IMAGE_ALT },
      ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
    ],
    links: [{ rel: "canonical", href: url }],
  };
}