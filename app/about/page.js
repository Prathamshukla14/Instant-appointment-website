import Link from "next/link";
import { PageHero, FinalCTA } from "@/components/Layout";
import { Reveal, TrustpilotBadge } from "@/components/Primitives";
import { AUTHOR, SITE, PILLARS } from "@/lib/content";
import { pageMeta, JsonLd, ORG_ID } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Us: Built by Operators",
  description: "Meet founder Ben Adams and the team behind InstantAppointment AI, the pay per shown appointment agency that only gets paid when homeowners show up.",
  path: "/about",
});

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE.domain}/about#${AUTHOR.slug}`,
  name: AUTHOR.name,
  jobTitle: "Founder",
  image: `${SITE.domain}${AUTHOR.photo}`,
  description: AUTHOR.bio,
  worksFor: { "@id": ORG_ID },
  url: `${SITE.domain}/about`,
};

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={personSchema} />
      <PageHero eyebrow="ABOUT US" title="Built by operators, not middlemen."
        sub="InstantAppointment AI exists because the standard agency model is broken for contractors." />
      <section className="section">
        <div className="wrap founder-inner" id={AUTHOR.slug}>
          <Reveal className="founder-photo">
            <img src={AUTHOR.photo} alt={`${AUTHOR.name}, founder of InstantAppointment AI`} className="founder-img" width={600} height={640} loading="lazy" decoding="async" />
            <div className="founder-caption">
              <div className="founder-caption-name">{AUTHOR.name}</div>
              <div className="founder-caption-co mono">FOUNDER, INSTANTAPPOINTMENT AI</div>
            </div>
          </Reveal>
          <Reveal className="founder-copy">
            <div className="eyebrow mono brass">WHO WE ARE</div>
            <h2>If we don&apos;t book, we don&apos;t get paid.</h2>
            <p>Most agencies get paid whether the phone rings or not. {AUTHOR.name} founded InstantAppointment AI on the opposite incentive: if we do not book qualified homeowners onto your calendar, we do not get paid. That is what keeps our team sharp on creative, speed to lead, and show rate. The things that actually decide whether this works.</p>
            <p>We stay deliberately narrow. Remodeling contractors, exclusive territories, one deliverable. That focus is why the playbook compounds for every client instead of being spread across ten industries.</p>
            <p>Ben works directly with the contractors we partner with, from the first growth call through launch and every week after. Clients tend to mention it: &ldquo;Ben in particular has been professional, attentive, and always available,&rdquo; as Jeremiah Layne-Goodman of Elite Arbor Group put it.</p>
            <div className="founder-sign mono">{AUTHOR.name}, Founder</div>
          </Reveal>
        </div>
      </section>

      <section className="section model">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow mono brass">HOW WE OPERATE</div>
            <h2>Three commitments we put in writing.</h2>
            <p className="sec-lede">These are not taglines. They are the terms every client relationship starts with.</p>
          </Reveal>
          <div className="pillar-grid">
            {PILLARS.map((p, i) => (
              <Reveal className="pillar" delay={i * 80} key={p.title}>
                <div className="pillar-ico"><p.icon size={22} strokeWidth={1.8} /></div>
                <div className="pillar-lead mono">{p.lead}</div>
                <h3>{p.title}</h3><p>{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap post-wrap">
          <Reveal className="sec-head">
            <div className="eyebrow mono brass">THE TEAM</div>
            <h2>Who does the work behind every appointment.</h2>
          </Reveal>
          <Reveal as="p" className="post-para">Behind each booked visit is a small team with three jobs. Our media team builds and funds the Meta and Google campaigns that run under your brand. Our automation stack texts every new lead within minutes. And our live appointment setters talk to each homeowner, check budget, timeline, and scope, and book the visit straight onto your calendar.</Reveal>
          <Reveal as="p" className="post-para">We are based at {SITE.address.street}, {SITE.address.city}, {SITE.address.regionName}, and work with remodeling contractors across the United States, one per territory. You can read what clients say on our <Link href="/results">results page</Link> and on Trustpilot.</Reveal>
          <Reveal><TrustpilotBadge /></Reveal>
        </div>
      </section>
      <FinalCTA />
    </main>
  );
}
