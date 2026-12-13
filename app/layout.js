import "./globals.css";
import Nav from "@/components/Nav";
import { Footer } from "@/components/Layout";
import Analytics from "@/components/Analytics";
import { SITE, AUTHOR } from "@/lib/content";
import { pageMeta, JsonLd, ORG_ID } from "@/lib/seo";

const home = pageMeta({
  title: "InstantAppointment AI: Pay Per Appointment for Remodelers",
  absoluteTitle: true,
  description:
    "We book qualified, shown remodeling consultations on a pay per appointment model. We cover the ad spend, and you pay only when a homeowner shows up.",
  path: "/",
});

export const metadata = {
  metadataBase: new URL(SITE.domain),
  ...home,
  title: {
    default: "InstantAppointment AI: Pay Per Appointment for Remodelers",
    template: `%s | ${SITE.name}`,
  },
  applicationName: SITE.name,
  keywords: [
    "remodeling contractor marketing",
    "pay per appointment",
    "remodeling leads",
    "kitchen remodel leads",
    "bathroom remodel leads",
    "appointment setting for contractors",
  ],
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/logo/emblem_squircle_512.png", type: "image/png" }], apple: "/logo/emblem_squircle_512.png" },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } } : {}),
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "Organization"],
  "@id": ORG_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.domain,
  logo: `${SITE.domain}/logo/emblem_squircle_1000.png`,
  image: `${SITE.domain}/logo/emblem_squircle_1000.png`,
  description:
    "InstantAppointment AI is a marketing agency that books qualified, shown remodeling consultations for home remodeling contractors on a pay per appointment model.",
  founder: { "@type": "Person", name: AUTHOR.name, url: `${SITE.domain}/about#${AUTHOR.slug}` },
  areaServed: { "@type": "Country", name: "United States" },
  knowsAbout: ["Remodeling contractor marketing", "Pay per appointment lead generation", "Speed to lead", "Appointment setting"],
  sameAs: [SITE.social.linkedin, SITE.social.instagram, SITE.social.trustpilot],
  telephone: SITE.phone.schema,
  email: SITE.email,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: SITE.phone.schema,
    email: SITE.email,
    areaServed: "US",
    availableLanguage: "English",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.zip,
    addressCountry: SITE.address.country,
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.domain}/#website`,
  url: SITE.domain,
  name: SITE.name,
  publisher: { "@id": ORG_ID },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={orgSchema} />
        <JsonLd data={websiteSchema} />
        <Nav />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
