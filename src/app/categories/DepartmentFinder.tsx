"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { departments } from "@/lib/departments";
import MarketPhoto from "@/components/MarketPhoto";

export default function DepartmentFinder({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const terms = query.trim().toLocaleLowerCase("en-ZA").split(/\s+/);
  const matches = departments.filter((d) =>
    terms.every((term) =>
      [d.name, d.summary, ...d.examples].join(" ").toLocaleLowerCase("en-ZA").includes(term)
    )
  );
  return (
    <section id="department-list" className="market-section">
      <div className="directory-search">
        <h2>All departments</h2>
        <div>
          <label htmlFor="department-search">Find a department</label>
          <div className="search-box">
            <Search size={20} aria-hidden="true" />
            <input
              type="search"
              id="department-search"
              placeholder="Try books, groceries or braai"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              maxLength={80}
            />
          </div>
        </div>
      </div>
      <p role="status" className="count-line">
        {matches.length} {matches.length === 1 ? "department" : "departments"}
      </p>
      <ul className="department-tiles">
        {matches.map((d) => (
          <li key={d.slug}>
            <Link
              href={`/categories/${d.slug}`}
              className="department-tile"
              style={{ background: d.tint }}
            >
              <MarketPhoto name={d.photo} alt="" sizes="(min-width: 900px) 28vw, 50vw" />
              <div>
                <h3>{d.name}</h3>
                <ArrowUpRight size={19} aria-hidden="true" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
      {!matches.length && <p>No departments match your search.</p>}
      {query && (
        <button type="button" className="market-link" onClick={() => setQuery("")}>
          Show all departments
        </button>
      )}
    </section>
  );
}
