import { SITE, FAQ } from "@/lib/content";

/**
 * Per-page metadata. Next.js replaces (not merges) the parent's openGraph/twitter
 * objects, so every page builds its own full set here.
 * Share images come from each route's opengraph-image.js / twitter-image.js.
 */
export function pageMeta({ title, description, path = "", type = "website", absoluteTitle = false, article }) {
  const url = `${SITE.domain}${path}`;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path || "/" },
    openGraph: {
      type,
      url,
      siteName: SITE.name,
      locale: "en_US",
      title: fullTitle,
      description,
      ...(article || {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export const ORG_ID = `${SITE.domain}/#organization`;

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.domain}${it.path}`,
    })),
  };
}

export function faqSchema(items = FAQ) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
