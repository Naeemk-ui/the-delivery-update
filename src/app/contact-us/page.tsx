import Link from "next/link";
import { ArrowRight, MapPin, Mail, PackageSearch } from "lucide-react";
export const metadata = {
  title: "Delivery help",
  description: "Track an order, check refund options or get help with a seller or driver account.",
  alternates: { canonical: "/contact-us" },
};
const topics = [
  {
    t: "Change or cancel an order",
    d: "Open your order in your account to see the actions available at its current stage.",
    href: "https://shop.thedelivery.co.za/profile",
    label: "Open my orders",
  },
  {
    t: "Find refund information",
    d: "Check which orders qualify for a refund and how the original payment affects timing.",
    href: "/refund-policy",
    label: "Read the refund policy",
  },
  {
    t: "Manage a seller account",
    d: "Sign in to see verification requirements and manage your catalogue, orders and availability.",
    href: "https://thedelivery.co.za/login/seller",
    label: "Open seller portal",
  },
  {
    t: "Check driver documents",
    d: "Open Verification documents in the Driver app for your status and any changes requested.",
    href: "/for-drivers",
    label: "Driver app and sign-up",
  },
];
export default function ContactPage() {
  return (
    <div className="market-page help">
      <section className="market-wrap help-head">
        <div>
          <p className="section-name">Delivery help</p>
          <h1>What do you need a hand with?</h1>
          <p className="market-intro">
            Follow an order, check a refund or get back into your store or driver account.
          </p>
        </div>
        <div className="tracking-card">
          <PackageSearch size={36} />
          <h2>Where’s my order?</h2>
          <p>Have your order number and the phone number you used at checkout ready.</p>
          <a className="market-button light-button" href="https://shop.thedelivery.co.za/track-order">
            Track my order <ArrowRight size={18} />
          </a>
        </div>
      </section>
      <div className="help-body">
        <div className="market-wrap help-grid">
          <div>
            <h2>Find your answer</h2>
            <div className="topic-list">
              {topics.map((x) => (
                <details key={x.t}>
                  <summary>{x.t}</summary>
                  <p>{x.d}</p>
                  <Link className="market-link" href={x.href}>
                    {x.label}
                    <ArrowRight size={15} />
                  </Link>
                </details>
              ))}
            </div>
          </div>
          <aside>
            <Mail size={25} />
            <h2>Get in touch</h2>
            <p>If you still need help, include your order number in your email.</p>
            <a className="market-link email" href="mailto:hello@thedelivery.co.za">
              hello@thedelivery.co.za
            </a>
            <hr />
            <MapPin size={22} />
            <h3>Delivery policies</h3>
            <div className="policy-links">
              <Link href="/shipping-policy">Shipping</Link>
              <Link href="/cancellation-policy">Cancellation</Link>
              <Link href="/refund-policy">Refunds</Link>
              <Link href="/privacy-policy">Privacy</Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
