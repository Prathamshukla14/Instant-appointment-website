import Link from "next/link";

/** Renders "[text](/path)" links inside a plain string. */
export function Inline({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0, m, k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const href = m[2];
    parts.push(href.startsWith("/")
      ? <Link key={k++} href={href}>{m[1]}</Link>
      : <a key={k++} href={href} target="_blank" rel="noopener noreferrer">{m[1]}</a>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

/** Renders blog/vertical body blocks: strings, {h2}, {h3}, {ul}, {ol}, {callout}. */
export default function RichText({ blocks }) {
  return blocks.map((b, i) => {
    if (typeof b === "string") return <p className="post-para" key={i}><Inline text={b} /></p>;
    if (b.h2) return <h2 className="post-h2" key={i}>{b.h2}</h2>;
    if (b.h3) return <h3 className="post-h3" key={i}>{b.h3}</h3>;
    if (b.ul) return <ul className="post-list" key={i}>{b.ul.map((li, j) => <li key={j}><Inline text={li} /></li>)}</ul>;
    if (b.ol) return <ol className="post-list" key={i}>{b.ol.map((li, j) => <li key={j}><Inline text={li} /></li>)}</ol>;
    if (b.callout) return (
      <aside className="post-callout" key={i}>
        <div className="post-callout-t mono">{b.callout.title}</div>
        <ul>{b.callout.items.map((li, j) => <li key={j}><Inline text={li} /></li>)}</ul>
      </aside>
    );
    return null;
  });
}
