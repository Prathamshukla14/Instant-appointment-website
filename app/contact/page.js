import Link from "next/link";
import Script from "next/script";
import { PageHero } from "@/components/Layout";
import { Reveal } from "@/components/Primitives";
import { SITE, FAQ } from "@/lib/content";
import { pageMeta, JsonLd, faqSchema } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us: Book a Growth Call",
  description: "Book a growth call with InstantAppointment AI. We check if your territory is open, define a qualified appointment, and size the volume you can handle.",
  path: "/contact",
});

const CONTACT_FAQ = FAQ.filter((f) => ["What does this cost?", "What's the commitment?", "How quickly can we launch?"].includes(f.q));

export default function ContactPage() {
  return (
    <main>
      <JsonLd data={faqSchema(CONTACT_FAQ)} />
      <PageHero eyebrow="CONTACT US" title="Let's see if your market is open."
        sub="Book your growth call below. We'll check your territory and talk through your remodeling business." />
      <section className="section contact-sec">
        <div className="wrap">
          <div className="calendar-embed">
            <iframe
              src={SITE.bookingUrl}
              style={{ width: "100%", border: "none", overflow: "hidden", minHeight: "600px" }}
              scrolling="no"
              id="wa1dsl7BTyanmXxlAmLS_1783592340398"
              title="Book a growth call with InstantAppointment AI"
            />
            <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
          </div>
        </div>
      </section>

      <section className="section model">
        <div className="wrap contact-grid">
          <Reveal>
            <div className="eyebrow mono brass">WHAT HAPPENS ON THE CALL</div>
            <h2 className="contact-h2">Three things we settle in one call.</h2>
            <ol className="contact-list">
              <li><b>Is your territory open?</b> We run one remodeler per market, so we check your service area first.</li>
              <li><b>What counts as a qualified appointment?</b> We agree on project types, budget range, and timeline, in writing, before anything launches.</li>
              <li><b>How much volume can you handle?</b> We size the campaign to your crew and your calendar, then walk you through <Link href="/how-it-works">how the model works</Link> from launch to your first shown appointment.</li>
            </ol>
          </Reveal>
          <Reveal>
            <div className="eyebrow mono brass">WHO WE WORK WITH</div>
            <h2 className="contact-h2">Remodelers across the United States.</h2>
            <p className="contact-p">Kitchen and bath, whole home, additions, basements, roofing, and general contractors ready to scale. See the <Link href="/services">services we run</Link> and the <Link href="/results">results clients report</Link>.</p>
            <div className="contact-details">
              <p><span className="mono">PHONE</span><a href={`tel:${SITE.phone.tel}`}>{SITE.phone.display}</a></p>
              <p><span className="mono">EMAIL</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
              <p><span className="mono">OFFICE</span>{SITE.address.street}, {SITE.address.city}, {SITE.address.region} {SITE.address.zip}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap post-wrap">
          <Reveal className="sec-head"><div className="eyebrow mono brass">BEFORE YOU BOOK</div><h2>Quick answers.</h2></Reveal>
          {CONTACT_FAQ.map((f) => (
            <Reveal key={f.q} className="contact-faq">
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
