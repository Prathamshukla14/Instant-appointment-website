import { PageHero } from "@/components/Layout";
import ResultsContent from "@/components/ResultsContent";
import { VIDEOS, SITE } from "@/lib/content";
import { pageMeta, JsonLd, ORG_ID } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Results & Testimonials",
  description: "Video and written testimonials from remodeling contractors whose calendars InstantAppointment AI fills with qualified homeowners who show up for estimates.",
  path: "/results",
});

const videoSchema = VIDEOS.map((v) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: `${v.name}, ${v.company}: InstantAppointment AI client testimonial`,
  description: `${v.name} (${v.tag}, ${v.company}) on working with InstantAppointment AI. ${v.result}.`,
  thumbnailUrl: `${SITE.domain}${v.poster}`,
  embedUrl: v.embed,
  ...(v.uploadDate ? { uploadDate: v.uploadDate } : {}),
  publisher: { "@id": ORG_ID },
}));

export default function ResultsPage() {
  return (
    <main>
      {videoSchema.map((s, i) => <JsonLd key={i} data={s} />)}
      <PageHero eyebrow="RESULTS & TESTIMONIALS" title="Real remodelers. Real booked calendars."
        sub="Every quote and clip on this page comes from a contractor we actually work with." />
      <ResultsContent />
    </main>
  );
}
