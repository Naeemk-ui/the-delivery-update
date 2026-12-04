import type { Metadata } from "next";
import Script from "next/script";

import "./globals.css";
import "./interiors.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/Chatbot";
import TrackingEvents from "@/components/TrackingEvents";

// Localised and competitor-optimised SEO metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://app.thedelivery.co.za"),
  title: "The Delivery | South Africa's Local Multi-Store Marketplace",
  description:
    "Customers browse. Stores get orders. Drivers deliver. The Delivery is a local multi-store marketplace and delivery network.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "food delivery app",
    "grocery delivery near me",
    "the delivery app",
    "the delivery food delivery",
    "the delivery driver",
    "pharmacy delivery south africa",
    "cheapest food delivery app",
    "local food delivery app",
    "order groceries online",
    "spaza shop delivery",
    "same day grocery delivery",
    "online shopping delivery",
    "home cooked food delivery",
    "24 7 pharmacy delivery near me",
    "fast food delivery polokwane",
    "grocery delivery gauteng",
    "the delivery first order promo",
    "become a delivery driver",
    "multi-store marketplace",
  ],
  openGraph: {
    title: "The Delivery | South Africa's Local Multi-Store Marketplace",
    description:
      "Customers browse. Stores get orders. Drivers deliver. The Delivery is a local multi-store marketplace and delivery network.",
    url: "https://app.thedelivery.co.za",
    siteName: "The Delivery",
    locale: "en_ZA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-neutral-background text-neutral-text antialiased">
        {/* Google Tag Manager fallback for browsers without JavaScript */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PCDSNS9K"
            height="0"
            width="0"
            title="Google Tag Manager"
            style={{
              display: "none",
              visibility: "hidden",
            }}
          />
        </noscript>

        {/* Google Tag Manager */}
        <Script id="gtm-main-site" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){
              w[l]=w[l]||[];
              w[l].push({
                'gtm.start': new Date().getTime(),
                event: 'gtm.js'
              });

              var f=d.getElementsByTagName(s)[0],
                  j=d.createElement(s),
                  dl=l!='dataLayer'?'&l='+l:'';

              j.async=true;
              j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
              f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-PCDSNS9K');
          `}
        </Script>

        <TrackingEvents />

        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:p-3">Skip to content</a>
        <Header />

        <main id="main-content" className="flex-grow">{children}</main>

        <Chatbot />

        <Footer />
      </body>
    </html>
  );
}
