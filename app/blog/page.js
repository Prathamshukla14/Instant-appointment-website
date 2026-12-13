import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, FinalCTA } from "@/components/Layout";
import { Reveal } from "@/components/Primitives";
import { BLOG_POSTS, AUTHOR } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Remodeling Marketing Blog",
  description: "Lessons from running appointment campaigns for remodelers: shared vs exclusive leads, speed to lead, and what a qualified appointment really means.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main>
      <PageHero eyebrow="THE BLOG" title="Remodeling marketing, without the fluff."
        sub="What we learn running appointment campaigns for remodelers, written down." />
      <section className="section">
        <div className="wrap">
          <Reveal className="sec-head"><div className="eyebrow mono brass">LATEST ARTICLES</div><h2>Written by {AUTHOR.name} and the team.</h2></Reveal>
        </div>
        <div className="wrap blog-grid">
          {BLOG_POSTS.map((p, i) => (
            <Reveal className="blog-card" delay={i * 60} key={p.slug} as="article">
              <Link href={`/blog/${p.slug}`} className="blog-in">
                <div className="blog-meta mono">{p.dateLabel} &middot; {p.read}</div>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="link-arrow">Read article <ArrowRight size={15} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <FinalCTA />
    </main>
  );
}
