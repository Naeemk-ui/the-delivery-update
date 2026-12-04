import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MarketPhoto from "@/components/MarketPhoto";
export const metadata = {
  title: "How local delivery works",
  alternates: { canonical: "/how-it-works" },
};
export default function HowItWorks() {
  return (
    <div className="market-page guide">
      <div className="market-wrap guide-heading">
        <p className="section-name">How it works</p>
        <h1>From shop shelf to doorstep.</h1>
        <p className="market-intro">
          Follow your order from the moment you choose a shop to the moment it arrives.
        </p>
      </div>
      <div className="market-wrap guide-flow">
        <MarketPhoto name="doorstep" alt="Shopping bags and local goods ready for delivery" preload />
        <ol>
          {[
            [
              "Choose your address",
              "Start in the shop with your delivery address. Browse the stores, products and opening hours available in your area.",
            ],
            [
              "Check out",
              "Review your items, delivery fee and total, then choose one of the payment methods offered for the order.",
            ],
            [
              "Follow your delivery",
              "The store prepares your order for collection. Check order tracking to see its latest status.",
            ],
          ].map(([t, d], i) => (
            <li key={t}>
              <span aria-hidden="true">{i + 1}</span>
              <div>
                <h2>{t}</h2>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="market-wrap market-links guide-links">
        <a href="https://shop.thedelivery.co.za/">
          Start shopping <ArrowRight size={17} />
        </a>
        <a href="https://shop.thedelivery.co.za/track-order">
          Track an order <ArrowRight size={17} />
        </a>
        <Link href="/for-stores">
          For stores <ArrowRight size={17} />
        </Link>
        <Link href="/for-drivers">
          For drivers <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
}
