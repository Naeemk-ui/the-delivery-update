import Link from "next/link";
import { ArrowRight, Store, ClipboardList, ShoppingBag } from "lucide-react";
import MarketPhoto from "@/components/MarketPhoto";
import { SellerEstimate } from "@/components/EarningsEstimates";
const apply = "https://thedelivery.co.za/vendor/apply";
export const metadata = { title: "Sell with The Delivery", alternates: { canonical: "/for-stores" } };
export default function ForStores() {
  return (
    <div className="market-page merchant">
      <section className="merchant-cover">
        <div className="market-wrap merchant-cover-grid">
          <div>
            <p className="section-name">For local sellers</p>
            <h1>Put your shop on the map.</h1>
            <p className="market-intro">
              From a bookshop to a busy kitchen, list what you sell and let people nearby order it for
              delivery.
            </p>
            <div className="market-actions">
              <a href={apply} className="market-button">
                Register my store <ArrowRight size={18} />
              </a>
              <a href="#calculator" className="market-link">
                Estimate sales
              </a>
            </div>
          </div>
          <div className="seller-picture">
            <MarketPhoto
              name="seller-counter"
              alt="A local shopkeeper wrapping a book at the counter"
              preload
            />
          </div>
        </div>
      </section>
      <section className="market-wrap market-section">
        <div className="section-heading">
          <p className="section-name">Opening your store</p>
          <h2>From sign-up to the first order.</h2>
        </div>
        <ol className="step-grid">
          {[
            {
              i: Store,
              t: "Register your details",
              d: "Have the owner’s name, contact details, store address and business details ready. The registration form shows what your type of store needs.",
            },
            {
              i: ClipboardList,
              t: "Build your catalogue",
              d: "Add an item in the Store app, or import a menu photo or price list and review the descriptions and prices before saving.",
            },
            {
              i: ShoppingBag,
              t: "Get ready for collection",
              d: "Set your opening hours and availability. When an order comes in, prepare it and follow the pickup details in the Store app.",
            },
          ].map(({ i: Icon, t, d }) => (
            <li key={t}>
              <Icon size={25} />
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
        <div className="market-links">
          <Link href="/vendor-benefits">
            Explore seller tools <ArrowRight size={16} />
          </Link>
          <a href="https://thedelivery.co.za/login/seller">
            Sign in to my store <ArrowRight size={16} />
          </a>
        </div>
      </section>
      <div className="estimate-band">
        <SellerEstimate />
      </div>
    </div>
  );
}
