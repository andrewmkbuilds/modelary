export const SITE_URL = "https://modelary.xyz";
export const SITE_NAME = "Modelary";
export const SUPPORT_EMAIL = "support@modelary.xyz";
export const OG_IMAGE_URL =
  "https://base44.app/api/apps/6b290dae7df4b322c52fdc19/files/mp/public/6b290dae7df4b322c52fdc19/e0c916301e7209b93a9d7d20164f7072_modelary-og-image.png";
export const OG_IMAGE_ALT = "Modelary logo: a white geometric M on a navy background";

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