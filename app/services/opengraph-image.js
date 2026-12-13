import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Marketing services built for remodeling contractors";

export default function Image() {
  return ogImage({ eyebrow: "WHAT WE RUN", title: "Marketing services built for remodeling contractors" });
}
