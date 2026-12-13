import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Qualified, shown remodeling appointments. Or you don't pay.";

export default function Image() {
  return ogImage({ eyebrow: "KITCHEN · BATH · WHOLE HOME REMODELS", title: "Qualified, shown remodeling appointments. Or you don't pay." });
}
