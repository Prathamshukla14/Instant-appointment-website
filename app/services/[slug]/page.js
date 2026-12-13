import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHero, FinalCTA } from "@/components/Layout";
import { Reveal } from "@/components/Primitives";
import { Inline } from "@/components/RichText";
import { VERTICALS, STEPS, BLOG_POSTS, SITE } from "@/lib/content";
import { pageMeta, JsonLd, ORG_ID, breadcrumbSchema, faqSchema } from "@/lib/seo";

export function generateStaticParams() {
  return VERTICALS.map((v) => ({ slug: v.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }) {
  const v = VERTICALS.find((x) => x.slug === params.slug);
  if (!v) return {};
  return pageMeta({ title: v.seoTitle, description: v.description, path: `/services/${v.slug}` });
}

export default function VerticalPage({ params }) {
  const v = VERTICALS.find((x) => x.slug === params.slug);
  if (!v) notFound();
  const related = BLOG_POSTS.find((p) => p.slug === v.related);
  const others = VERTICALS.filter((x) => x.slug !== v.slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${v.name} appointment setting`,
    serviceType: "Pay per shown appointment marketing",
    description: v.description,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", audienceType: `${v.name} contractors` },
    url: `${SITE.domain}/services/${v.slug}`,
  };

  return (
    <main>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema(v.faq)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: v.name, path: `/services/${v.slug}` }])} />
      <PageHero eyebrow={`${v.name.toUpperCase()} CONTRACTORS`} title={v.h1} sub={v.sub} />

      <section className="section">
        <div className="wrap post-wrap">
          <Reveal className="sec-head"><div className="eyebrow mono brass">HOW IT WORKS FOR {v.name.toUpperCase()}</div><h2>Exclusive {v.name.toLowerCase()} campaigns under your brand.</h2></Reveal>
          {v.intro.map((p, i) => <p className="post-para" key={i}><Inline text={p} /></p>)}
          <h2 className="post-h2">Why shared {v.name.toLowerCase()} leads cost you more</h2>
          <p className="post-para"><Inline text={v.problem} /></p>
        </div>
      </section>

      <section className="section model">
        <div className="wrap vert-two">
          <Reveal>
            <div className="eyebrow mono brass">WHAT WE QUALIFY</div>
            <h2 className="contact-h2">Checked before it reaches your calendar.</h2>
            <ul className="vert-checks">
              {v.qualify.map((q) => <li key={q}><Check size={16} /> {q}</li>)}
            </ul>
          </Reveal>
          <Reveal>
            <div className="eyebrow mono brass">THE MODEL</div>
            <h2 className="contact-h2">You pay per shown appointment.</h2>
            <ul className="vert-checks">
              <li><Check size={16} /> We cover the ad spend and creative</li>
              <li><Check size={16} /> One contractor per territory</li>
              <li><Check size={16} /> Every lead contacted within minutes</li>
              <li><Check size={16} /> No shows are never billed</li>
            </ul>
            <p className="contact-p">See the full five step process on <Link href="/how-it-works">how it works</Link>.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap steps-wrap">
          <Reveal className="sec-head"><div className="eyebrow mono brass">THE PROCESS</div><h2>From growth call to shown {v.name.toLowerCase()} estimate.</h2></Reveal>
          {STEPS.map((s, i) => (
            <Reveal className="step" delay={i * 50} key={s.n}>
              <div className="step-num mono">{s.n}</div>
              <div><h3>{s.t}</h3><p>{s.b}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section model">
        <div className="wrap post-wrap">
          <Reveal className="sec-head"><div className="eyebrow mono brass">FREQUENTLY ASKED</div><h2>{v.name} questions.</h2></Reveal>
          {v.faq.map((f) => (
            <Reveal key={f.q} className="contact-faq"><h3>{f.q}</h3><p>{f.a}</p></Reveal>
          ))}
          {related && (
            <p className="post-para" style={{ marginTop: 28 }}>Related reading: <Link href={`/blog/${related.slug}`}>{related.title}</Link></p>
          )}
          <div className="post-related">
            <div className="post-callout-t mono">OTHER PROJECT TYPES</div>
            {others.map((o) => <Link key={o.slug} href={`/services/${o.slug}`}>{o.name} appointments</Link>)}
          </div>
        </div>
      </section>
      <FinalCTA h={`Is your ${v.name.toLowerCase()} territory still open?`} />
    </main>
  );
}
