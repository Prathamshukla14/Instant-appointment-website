import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Built by operators, not middlemen";

export default function Image() {
  return ogImage({ eyebrow: "ABOUT US", title: "Built by operators, not middlemen" });
}
