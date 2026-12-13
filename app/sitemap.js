import { BLOG_POSTS, VERTICALS, SITE } from "@/lib/content";

// Real last-modified dates per page. Update a page's date when you change its content.
const PAGES = [
  { path: "", modified: "2026-12-13" },
  { path: "/services", modified: "2026-12-13" },
  { path: "/how-it-works", modified: "2026-12-13" },
  { path: "/results", modified: "2026-12-13" },
  { path: "/blog", modified: "2026-12-13" },
  { path: "/about", modified: "2026-12-13" },
  { path: "/contact", modified: "2026-12-13" },
  { path: "/privacy", modified: "2026-08-26" },
  { path: "/terms", modified: "2026-08-26" },
];
const VERTICALS_MODIFIED = "2026-12-13";

export default function sitemap() {
  return [
    ...PAGES.map((p) => ({ url: `${SITE.domain}${p.path}`, lastModified: p.modified })),
    ...VERTICALS.map((v) => ({ url: `${SITE.domain}/services/${v.slug}`, lastModified: VERTICALS_MODIFIED })),
    ...BLOG_POSTS.map((p) => ({ url: `${SITE.domain}/blog/${p.slug}`, lastModified: p.dateModified })),
  ];
}
