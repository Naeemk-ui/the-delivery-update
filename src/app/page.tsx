import Image from "next/image";
import Link from "next/link";
import { departments as directory } from "@/lib/departments";
import { ArrowRight, BookOpen, CakeSlice, Flower2, ShoppingBasket, Store, Utensils } from "lucide-react";

const shop = "https://shop.thedelivery.co.za/";
const departments = [
  { name: "Groceries", icon: ShoppingBasket, tone: "bg-[#e3eee0] text-[#385437]" },
  { name: "Restaurants", icon: Utensils, tone: "bg-[#ffe3ce] text-[#873c1f]" },
  { name: "Flowers & gifts", icon: Flower2, tone: "bg-[#f8dce6] text-[#73304d]" },
  { name: "Books & stationery", icon: BookOpen, tone: "bg-[#e2e6f5] text-[#41476b]" },
  { name: "Bakeries", icon: CakeSlice, tone: "bg-[#f5ebd1] text-[#604a25]" },
  { name: "Spaza shops", icon: Store, tone: "bg-[#dcebee] text-[#34535a]" },
];
const apps = [
  { title: "Shop with The Delivery", detail: "Find nearby stores, place an order and follow its progress.", ios: "the-delivery/id6743215791", android: "com.thedelivery.co.za.user" },
  { title: "Sell with The Delivery", detail: "List your products, manage incoming orders and see your earnings.", ios: "the-delivery-store-app/id6743215852", android: "com.thedelivery.store_app", link: "https://thedelivery.co.za/vendor/apply", action: "Register your store" },
  { title: "Drive with The Delivery", detail: "See delivery requests, find your next stop and check your trips.", ios: "the-delivery-driver-app/id6743215798", android: "com.thedelivery.driver_app", link: "https://thedelivery.co.za/deliveryman/apply", action: "Apply to drive" },
];

export default function Home() {
  return (
    <div className="pt-16 bg-[#faf8f2] text-secondary">
      <section className="mx-auto grid max-w-7xl items-center gap-7 px-5 py-8 sm:px-8 md:py-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
        <div>
          <h1 className="max-w-xl text-[clamp(2.65rem,6vw,5.6rem)] leading-[1.02] font-bold tracking-[-0.055em]">Your local shops, delivered.</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#49534d]">From fresh bread to a last-minute gift, find out what shops near you can deliver to your door.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={shop} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-secondary px-6 py-3 font-semibold text-white hover:bg-[#263e40]">Shop near me <ArrowRight size={19} aria-hidden="true" /></a>
            <a href="#apps" className="inline-flex min-h-12 items-center font-semibold underline underline-offset-4">Get the app</a>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl bg-[#e9ba96]">
          <Image src="/campaigns/local-market" alt="A selection of everyday finds from the local marketplace" width={960} height={640} sizes="(min-width: 1280px) 640px, (min-width: 1024px) 53vw, (min-width: 600px) 90vw, 96vw" preload className="aspect-[1.7] w-full object-cover lg:aspect-[1.4]" />
        </div>
      </section>
      <section className="border-y border-[#deded1] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-9 sm:px-8 lg:py-12">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Explore departments</h2>
            <Link href="/categories" className="font-semibold underline underline-offset-4">All departments</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {departments.map(({name, icon: Icon, tone}) => (
              <Link key={name} href={`/categories/${directory.find(d => d.name === name)!.slug}`} className="flex min-w-0 flex-col items-start gap-3 rounded-2xl border border-[#dce1db] p-4 hover:border-[#647769]">
                <span className={`rounded-xl p-2.5 ${tone}`}><Icon size={26} aria-hidden="true" /></span>
                <span className="font-semibold leading-snug">{name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id="apps" className="mx-auto max-w-7xl scroll-mt-16 px-5 py-12 sm:px-8 md:py-16">
        <h2 className="text-3xl font-bold tracking-tight">Choose your app</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {apps.map(app => (
            <article key={app.android} className="flex flex-col rounded-2xl border border-[#deded1] bg-white p-6">
              <h3 className="text-xl font-bold">{app.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-[#49534d]">{app.detail}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a aria-label={`${app.title} on Google Play`} className="inline-flex min-h-11 items-center rounded-full bg-secondary px-4 font-semibold text-white" href={`https://play.google.com/store/apps/details?id=${app.android}`}>Google Play</a>
                <a aria-label={`${app.title} on the App Store`} className="inline-flex min-h-11 items-center rounded-full border border-[#b5beb4] px-4 font-semibold" href={`https://apps.apple.com/za/app/${app.ios}`}>App Store</a>
              </div>
              {app.link && <a href={app.link} className="mt-4 self-start font-semibold underline underline-offset-4">{app.action}</a>}
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 font-semibold">
          <Link className="underline underline-offset-4" href="/contact-us">Track an order or get help</Link>
          <Link className="underline underline-offset-4" href="/blog">Local delivery guides</Link>
          <Link className="underline underline-offset-4" href="/vendor-benefits">Store benefits</Link>
        </div>
      </section>
    </div>
  );
}
