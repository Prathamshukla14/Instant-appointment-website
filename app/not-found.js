import Link from "next/link";
import { PageHero } from "@/components/Layout";

export const metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main>
      <PageHero eyebrow="404" title="Page not found." sub="That page does not exist. Here are the pages most people are looking for." />
      <section className="section">
        <div className="wrap">
          <div className="nf-links">
            <Link href="/" className="btn btn-brass">Back to home</Link>
            <Link href="/how-it-works" className="btn btn-ghost">How it works</Link>
            <Link href="/services" className="btn btn-ghost">Services</Link>
            <Link href="/results" className="btn btn-ghost">Results</Link>
            <Link href="/blog" className="btn btn-ghost">Blog</Link>
            <Link href="/contact" className="btn btn-ghost">Book a growth call</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
