import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Pay per shown appointment, start to finish";

export default function Image() {
  return ogImage({ eyebrow: "HOW IT WORKS", title: "Pay per shown appointment, start to finish" });
}
