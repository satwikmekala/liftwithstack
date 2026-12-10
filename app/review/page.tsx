import { Nav } from "@/components/sections/Hero";
import { CIRCLES, FUTURE, OPENINGS } from "@/lib/review";

export default function ReviewIndex() {
  const group = (title: string, items: readonly { href: string; label: string; title: string }[]) => (
    <>
      <h2>{title}</h2>
      <ul>{items.map((item) => <li key={item.href}><a href={item.href}><b>{item.label}</b><span>{item.title}</span></a></li>)}</ul>
    </>
  );
  return (
    <>
      <Nav home={false} />
      <main className="review-index">
        <h1>Website 2.0, creative pass II</h1>
        <p>Working explorations for founder review. Only on preview deployments; production answers 404. Unreleased experiences are labelled and are not product claims.</p>
        {group("OPENING", OPENINGS)}
        {group("PRIVATE CIRCLE", CIRCLES)}
        {group("UNRELEASED EXPERIENCES", FUTURE)}
      </main>
    </>
  );
}
