import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Remodeling marketing, without the fluff";

export default function Image() {
  return ogImage({ eyebrow: "THE BLOG", title: "Remodeling marketing, without the fluff" });
}
