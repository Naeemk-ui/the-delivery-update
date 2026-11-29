import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Delivery Help",
  description: "Track an order, find refund information, and get help with a seller or driver account.",
};

const helpLinks = [
  {
    title: "Track an order",
    description: "Use your order number and the phone number you entered at checkout.",
    label: "Track my order",
    href: "https://shop.thedelivery.co.za/track-order",
  },
  {
    title: "Cancel an order or request a refund",
    description: "Open the order in your account to see the actions available for its current status.",
    label: "Open my orders",
    href: "https://shop.thedelivery.co.za/profile",
  },
  {
    title: "Manage your store",
    description: "Sign in to view verification requirements and manage your products and orders.",
    label: "Open seller portal",
    href: "https://thedelivery.co.za/login/seller",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-gray-50 px-4 pt-28 pb-14 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-4 text-4xl font-bold text-secondary sm:text-5xl">How can we help?</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {helpLinks.map(({ title, description, label, href }) => (
            <section key={href} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-xl font-bold text-secondary">{title}</h2>
              <p className="mt-2 mb-5 flex-1 text-gray-700">{description}</p>
              <a href={href} className="inline-flex items-center gap-1 font-semibold text-secondary underline underline-offset-4">
                {label} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </section>
          ))}
        </div>
        <section className="mt-6 grid gap-5 rounded-2xl border border-gray-200 bg-white p-6 sm:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-secondary">Driver verification</h2>
            <p className="mt-2 text-gray-700">
              In the Driver app, open Verification documents to check your status and see any requested changes.
            </p>
            <Link href="/for-drivers" className="mt-4 inline-block font-semibold text-secondary underline underline-offset-4">
              Driver app and signup
            </Link>
          </div>
          <div>
            <h2 className="text-xl font-bold text-secondary">Still need help?</h2>
            <p className="mt-2 text-gray-700">Include your order number if you have one.</p>
            <a href="mailto:hello@thedelivery.co.za" className="mt-4 inline-flex items-center gap-2 break-all font-semibold text-secondary underline underline-offset-4">
              <Mail size={18} aria-hidden="true" /> hello@thedelivery.co.za
            </a>
          </div>
        </section>
        <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold text-secondary">
          <Link href="/cancellation-policy" className="underline underline-offset-4">Cancellation policy</Link>
          <Link href="/refund-policy" className="underline underline-offset-4">Refund policy</Link>
          <Link href="/privacy-policy" className="underline underline-offset-4">Privacy policy</Link>
        </div>
      </div>
    </div>
  );
}
