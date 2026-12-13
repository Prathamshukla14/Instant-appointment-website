import { ogImage, ogSize, ogContentType } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Real remodelers. Real booked calendars.";

export default function Image() {
  return ogImage({ eyebrow: "RESULTS & TESTIMONIALS", title: "Real remodelers. Real booked calendars." });
}
