import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MarketPhoto from "@/components/MarketPhoto";
export const metadata = {
  title: "Seller tools and benefits",
  alternates: { canonical: "/vendor-benefits" },
};
export default function VendorBenefits() {
  return (
    <div className="market-page tools-page">
      <div className="market-wrap tools-title">
        <p className="section-name">Inside the Store app</p>
        <h1>Bring your whole catalogue online.</h1>
      </div>
      <section className="tools-feature market-wrap">
        <MarketPhoto
          name="essentials"
          alt="An assortment of everyday products for a seller catalogue"
          preload
        />
        <div>
          <h2>Start with the list you already use.</h2>
          <p>
            Import a menu photo or price list, review the item drafts and adjust prices before you save.
            Add products individually whenever you like.
          </p>
          <Link href="/for-stores" className="market-button">
            Set up my store <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <div className="market-wrap market-section">
        <div className="step-grid">
          {[
            ["Manage your range", "Update photos, availability and prices from your store account."],
            [
              "Prepare incoming orders",
              "See what the customer ordered and keep collection details together.",
            ],
            [
              "Check earnings",
              "Open your wallet and payout history to follow the amounts and status shown for your store.",
            ],
          ].map(([t, d]) => (
            <section key={t}>
              <h2>{t}</h2>
              <p>{d}</p>
            </section>
          ))}
        </div>
        <div className="market-links">
          <a href="https://thedelivery.co.za/vendor/apply">
            Register a store <ArrowRight size={16} />
          </a>
          <a href="https://thedelivery.co.za/login/seller">
            Open seller portal <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
