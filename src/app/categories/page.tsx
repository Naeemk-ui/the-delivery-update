import DepartmentFinder from "./DepartmentFinder";

export default async function Categories({ searchParams }: {
  searchParams: Promise<{ department?: string | string[] }>;
}) {
  const { department } = await searchParams;
  const query = typeof department === "string" ? department.slice(0, 80) : "";
  return (
    <div className="min-h-screen bg-[#faf8f2] pt-16 text-secondary">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-16">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Explore departments</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[#49534d]">Find the kind of shop you need. Your delivery address determines which stores you can order from.</p>
        <DepartmentFinder key={query} initialQuery={query} />
        <section className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-secondary p-6 text-white sm:p-8">
          <div><h2 className="text-2xl font-bold">Who delivers to your door?</h2><p className="mt-2 text-slate-200">Enter your address in the shop to check coverage and availability.</p></div>
          <a href="https://shop.thedelivery.co.za/" className="inline-flex min-h-12 items-center rounded-full bg-white px-5 font-semibold text-secondary">Check my address</a>
        </section>
      </div>
    </div>
  );
}
