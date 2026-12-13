import { PageHero, FinalCTA } from "@/components/Layout";
import { Reveal } from "@/components/Primitives";
import { NotifyMock } from "@/components/Showcase";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES, VERTICALS, SITE } from "@/lib/content";
import { pageMeta, JsonLd, ORG_ID } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Marketing Services for Remodelers",
  description: "Meta and Google ads, landing pages, speed to lead automation, live appointment setting, and retargeting, built to book shown remodeling appointments.",
  path: "/services",
});

const serviceSchema = SERVICES.map((s) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.title,
  serviceType: s.title,
  description: s.body,
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "United States" },
  audience: { "@type": "BusinessAudience", audienceType: "Remodeling contractors" },
  url: `${SITE.domain}/services`,
}));

export default function ServicesPage() {
  return (
    <main>
      {serviceSchema.map((d, i) => <JsonLd key={i} data={d} />)}
      <PageHero eyebrow="WHAT WE RUN" title="Marketing services built for remodeling contractors."
        sub="Six pieces, one system. Every part exists to produce a single outcome: a qualified homeowner, on your calendar, who shows up." />
      <section className="section">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow mono brass">THE SYSTEM</div>
            <h2>Six services, one deliverable: a shown appointment.</h2>
            <p className="sec-lede">Each piece is built and funded by us and tuned around one number, homeowners who actually show up. See <Link href="/how-it-works" className="inline-link">how the pay per shown appointment model works</Link>.</p>
          </Reveal>
          <div className="svc-rows">
            {SERVICES.map((s, i) => (
              <Reveal className="svc-row" delay={i * 40} key={s.title}>
                <div className="svc-row-num mono">0{i + 1}</div>
                <div className="svc-ico"><s.icon size={20} strokeWidth={1.8} /></div>
                <div className="svc-row-copy"><h3>{s.title}</h3><p>{s.body}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow mono brass">BY PROJECT TYPE</div>
            <h2>Campaigns built for your kind of remodeling work.</h2>
          </Reveal>
          <div className="vert-grid">
            {VERTICALS.map((v, i) => (
              <Reveal className="vert-card" delay={i * 40} key={v.slug}>
                <Link href={`/services/${v.slug}`}>
                  <h3>{v.name}</h3>
                  <p>{v.card}</p>
                  <span className="link-arrow">See how it works <ArrowRight size={15} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section notify-sec alt">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow mono brass">THE OUTPUT</div>
            <h2>What lands on your phone when the system runs.</h2>
          </Reveal>
          <NotifyMock />
        </div>
      </section>
      <FinalCTA h="Want this system running in your market?" />
    </main>
  );
}
