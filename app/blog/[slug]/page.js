import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCTA } from "@/components/Layout";
import RichText from "@/components/RichText";
import { BLOG_POSTS, SITE, AUTHOR } from "@/lib/content";
import { pageMeta, JsonLd, ORG_ID, breadcrumbSchema } from "@/lib/seo";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    ...pageMeta({
      title: post.seoTitle,
      absoluteTitle: true,
      description: post.description,
      path: `/blog/${post.slug}`,
      type: "article",
      article: { publishedTime: post.datePublished, modifiedTime: post.dateModified, authors: [`${SITE.domain}/about`] },
    }),
    authors: [{ name: AUTHOR.name, url: `${SITE.domain}/about` }],
  };
}

export default function BlogPostPage({ params }) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) notFound();
  const url = `${SITE.domain}/blog/${post.slug}`;
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: [`${url}/opengraph-image`],
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    author: { "@type": "Person", "@id": `${SITE.domain}/about#${AUTHOR.slug}`, name: AUTHOR.name, url: `${SITE.domain}/about` },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
  };
  const crumbs = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.seoTitle, path: `/blog/${post.slug}` },
  ]);

  return (
    <main>
      <JsonLd data={articleSchema} />
      <JsonLd data={crumbs} />
      <section className="page-hero">
        <div className="grid-bg" aria-hidden="true" />
        <div className="wrap post-wrap">
          <nav className="post-crumbs mono" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/blog">Blog</Link>
          </nav>
          <h1 className="page-h1 anim-up d1" style={{ maxWidth: 760 }}>{post.title}</h1>
          <div className="post-byline anim-up d2">
            <img src={AUTHOR.photo} alt={AUTHOR.name} width={44} height={44} className="post-avatar" />
            <div>
              <div className="post-author">By <Link href="/about">{AUTHOR.name}</Link>, {AUTHOR.role}</div>
              <div className="blog-meta mono">
                Published <time dateTime={post.datePublished}>{post.dateLabel}</time>
                {post.dateModified !== post.datePublished && <> &middot; Updated <time dateTime={post.dateModified}>{post.modifiedLabel}</time></>}
                {" "}&middot; {post.read}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section post-body-sec">
        <article className="wrap post-wrap">
          <aside className="post-callout post-takeaways">
            <div className="post-callout-t mono">KEY TAKEAWAYS</div>
            <ul>{post.takeaways.map((t, i) => <li key={i}>{t}</li>)}</ul>
          </aside>
          <RichText blocks={post.body} />
          <div className="post-authorbox">
            <img src={AUTHOR.photo} alt={AUTHOR.name} width={64} height={64} className="post-avatar" loading="lazy" />
            <div><div className="post-author"><Link href="/about">{AUTHOR.name}</Link></div><p>{AUTHOR.bio}</p></div>
          </div>
          <div className="post-related">
            <div className="post-callout-t mono">KEEP READING</div>
            {others.map((o) => <Link key={o.slug} href={`/blog/${o.slug}`}>{o.title}</Link>)}
          </div>
        </article>
      </section>
      <FinalCTA h="Want appointments instead of advice?" sub="We run this whole system for remodeling contractors on a pay per shown appointment basis." />
    </main>
  );
}
