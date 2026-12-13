import { ogImage, ogSize, ogContentType } from "@/lib/og";
import { VERTICALS } from "@/lib/content";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "InstantAppointment AI remodeling appointments";

export function generateStaticParams() {
  return VERTICALS.map((v) => ({ slug: v.slug }));
}

export default function Image({ params }) {
  const v = VERTICALS.find((x) => x.slug === params.slug);
  return ogImage({ eyebrow: v ? `${v.name.toUpperCase()} CONTRACTORS` : "SERVICES", title: v ? v.h1 : "InstantAppointment AI" });
}
