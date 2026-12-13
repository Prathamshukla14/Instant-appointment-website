import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Book a growth call and see if your market is open";

export default function Image() {
  return ogImage({ eyebrow: "CONTACT US", title: "Book a growth call and see if your market is open" });
}
