"use client";

import { useState } from "react";
import { Baby, Beef, BookOpen, CakeSlice, Dog, Droplets, Flower2, House, Package, Pill, Search, ShoppingBasket, Smartphone, Sparkles, Store, Utensils } from "lucide-react";

const departments = [
  { name: "Groceries", description: "Fresh produce and pantry staples", icon: ShoppingBasket },
  { name: "Restaurants", description: "Prepared meals and takeaways", icon: Utensils },
  { name: "Spaza shops", description: "Neighbourhood essentials and snacks", icon: Store },
  { name: "Flowers & gifts", description: "Bouquets and small gifts", icon: Flower2 },
  { name: "Books & stationery", description: "Reading, school and office supplies", icon: BookOpen },
  { name: "Bakeries", description: "Fresh bread, cakes and treats", icon: CakeSlice },
  { name: "Butcheries", description: "Meat and braai packs", icon: Beef },
  { name: "Baby care", description: "Nappies and baby essentials", icon: Baby },
  { name: "Pet supplies", description: "Pet food, toys and accessories", icon: Dog },
  { name: "Electronics", description: "Cables and tech accessories", icon: Smartphone },
  { name: "Beauty", description: "Skin care, cosmetics and hair care", icon: Sparkles },
  { name: "Home essentials", description: "Cleaning supplies and hardware", icon: House },
  { name: "Water", description: "Drinking water and refills", icon: Droplets },
  { name: "Pharmacies", description: "Over-the-counter essentials", icon: Pill },
  { name: "Parcel delivery", description: "Local collections and drop-offs", icon: Package },
];

export default function DepartmentFinder({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const terms = query.trim().toLocaleLowerCase("en-ZA").split(/\s+/);
  const matches = departments.filter(({ name, description }) =>
    terms.every(term => (name + " " + description).toLocaleLowerCase("en-ZA").includes(term))
  );
  return (
    <section className="mt-7" aria-label="Department directory">
      <label htmlFor="department-search" className="font-semibold">Find a department</label>
      <div className="mt-2 flex max-w-xl items-center gap-3 rounded-xl border border-[#9aa699] bg-white px-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-secondary">
        <Search aria-hidden="true" size={20}/>
        <input id="department-search" className="min-h-12 min-w-0 flex-1 outline-none" type="search" autoComplete="off" maxLength={80} value={query} onChange={event => setQuery(event.target.value)} placeholder="Try groceries, books or braai" />
      </div>
      <p role="status" className="mt-4 text-sm text-[#49534d]">{matches.length === 1 ? "1 department" : matches.length + " departments"}</p>
      {matches.length ? <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {matches.map(({ name, description, icon: Icon }) => <li key={name} className="flex items-start gap-3 rounded-2xl border border-[#dce1db] bg-white p-4">
          <span className="rounded-xl bg-[#e4ecdf] p-2.5 text-[#3c533f]"><Icon size={22} aria-hidden="true"/></span>
          <div className="min-w-0"><h2 className="font-bold">{name}</h2><p className="mt-1 text-sm text-[#49534d]">{description}</p></div>
        </li>)}
      </ul> : <div className="mt-3 rounded-2xl bg-white p-5"><p>No departments match your search.</p></div>}
      {query && <button className="mt-2 min-h-11 font-semibold underline underline-offset-4" onClick={() => setQuery("")}>Show all departments</button>}
    </section>
  );
}
