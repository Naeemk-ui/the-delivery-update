import Link from "next/link";
import { redirect } from "next/navigation";
import { departments } from "@/lib/departments";
import MarketPhoto from "@/components/MarketPhoto";
import DepartmentFinder from "./DepartmentFinder";
export const metadata = { title: "Shop by department", alternates: { canonical: "/categories" } };

export default async function Categories({
  searchParams,
}: {
  searchParams: Promise<{ department?: string | string[] }>;
}) {
  const { department } = await searchParams;
  const query = typeof department === "string" ? department.slice(0, 80) : "";
  const exact = departments.find((d) => d.name.toLowerCase() === query.trim().toLowerCase());
  if (exact) redirect(`/categories/${exact.slug}`);
  return (
    <div className="market-page directory">
      <section className="market-wrap directory-cover">
        <div>
          <p className="section-name">Shop by department</p>
          <h1>What’s on your list?</h1>
          <p className="market-intro">
            Explore local shops for your next meal, your next read and the things you use every day.
          </p>
          <a className="market-button" href="#department-list">
            Find a department <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="directory-photos">
          <Link href="/categories/groceries">
            <MarketPhoto name="fresh-market" alt="" preload sizes="(min-width: 800px) 25vw, 60vw" />
            <span>Groceries ↗</span>
          </Link>
          <Link href="/categories/flowers-and-gifts">
            <MarketPhoto name="flowers" alt="" sizes="(min-width: 800px) 18vw, 34vw" />
            <span>Flowers &amp; gifts ↗</span>
          </Link>
        </div>
      </section>
      <div className="directory-list">
        <div className="market-wrap">
          <DepartmentFinder key={query} initialQuery={query} />
        </div>
      </div>
    </div>
  );
}
