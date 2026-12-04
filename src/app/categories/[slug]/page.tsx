import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import MarketPhoto from "@/components/MarketPhoto";
import { departments, shopUrl } from "@/lib/departments";

export function generateStaticParams() {
  return departments.map((d) => ({ slug: d.slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const d = departments.find((item) => item.slug === slug);
  if (!d) return {};
  return { title: d.name, description: d.summary, alternates: { canonical: `/categories/${slug}` } };
}
export default async function DepartmentPage({ params }: Props) {
  const { slug } = await params;
  const current = departments.findIndex((d) => d.slug === slug);
  if (current === -1) notFound();
  const d = departments[current];
  const related = [1, 2, 3].map((n) => departments[(current + n) % departments.length]);
  return (
    <div className="market-page">
      <section style={{ background: d.tint }}>
        <div className="market-wrap department-cover">
          <div className="department-copy">
            <Link href="/categories" className="back-link">
              <ArrowLeft size={16} /> All departments
            </Link>
            <p className="section-name">{d.name}</p>
            <h1>{d.headline}</h1>
            <p className="market-intro">{d.summary}</p>
            <a href={shopUrl} className="market-button">
              Check my address <ArrowRight size={18} />
            </a>
            <p className="address-note">The shop shows stores serving your delivery address.</p>
          </div>
          <MarketPhoto name={d.photo} alt={d.alt} preload />
        </div>
      </section>
      <div className="market-wrap department-notes">
        <section>
          <h2>Explore {d.name.toLowerCase()}</h2>
          <ul className="example-list">
            {d.examples.map((word) => (
              <li key={word}>{word}</li>
            ))}
          </ul>
        </section>
        <nav aria-label="More departments">
          <h2>More departments</h2>
          {related.map((item) => (
            <Link key={item.slug} href={`/categories/${item.slug}`}>
              {item.name}
              <ArrowRight size={16} />
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
