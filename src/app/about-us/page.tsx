import Link from "next/link";
import { ArrowRight } from "lucide-react";
import MarketPhoto from "@/components/MarketPhoto";
export const metadata = { title: "About The Delivery", alternates: { canonical: "/about-us" } };
export default function About() {
  return (
    <div className="market-page about">
      <section className="market-wrap about-cover">
        <div>
          <p className="section-name">Our story</p>
          <h1>Rooted in Polokwane.</h1>
          <p className="market-intro">
            A neighbourhood shop, an independent driver and someone who needs a delivery. The Delivery
            brings them together.
          </p>
        </div>
        <MarketPhoto name="shopkeeper" alt="A shopkeeper behind the counter" preload />
      </section>
      <div className="about-story">
        <div className="market-wrap">
          <h2>Local trade, a little closer.</h2>
          <p>
            The Delivery began in Polokwane with a simple idea. A small business should be able to sell
            online, and a customer should be able to find what they need nearby. Our marketplace connects
            shoppers, local sellers and independent drivers in South Africa.
          </p>
          <div className="market-links">
            <Link href="/categories">
              Explore departments <ArrowRight size={16} />
            </Link>
            <Link href="/for-stores">
              Sell locally <ArrowRight size={16} />
            </Link>
            <Link href="/for-drivers">
              Deliver locally <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
