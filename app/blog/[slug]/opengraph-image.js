import { ogImage, ogSize, ogContentType } from "@/lib/og";
import { BLOG_POSTS } from "@/lib/content";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "InstantAppointment AI blog article";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default function Image({ params }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  return ogImage({ eyebrow: "THE BLOG", title: post ? post.title : "InstantAppointment AI" });
}
