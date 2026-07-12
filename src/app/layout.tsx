import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/Chatbot"; // <-- Chatbot Imported
import TrackingEvents from "@/components/TrackingEvents";
import Script from "next/script";

// PROPER LOCALIZED & COMPETITOR-OPTIMIZED SEO METADATA
export const metadata: Metadata = {
  metadataBase: new URL("https://www.thedelivery.co.za"),
  title: "The Delivery | South Africa's Local Multi-Store Marketplace",
  description: "Customers browse. Stores get orders. Drivers deliver. The Delivery is a local multi-store marketplace and delivery network.",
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
    "multi-store marketplace"
  ],
  openGraph: {
    title: "The Delivery | South Africa's Local Multi-Store Marketplace",
    description: "Customers browse. Stores get orders. Drivers deliver. The Delivery is a local multi-store marketplace and delivery network.",
    url: "https://www.thedelivery.co.za",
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
      <body className="flex flex-col min-h-screen bg-neutral-background text-neutral-text antialiased">
        <Script id="gtm-main-site" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-PCDSNS9K');
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-G9FC403ZC8"
          strategy="afterInteractive"
        />
        <Script id="ga4-main-site" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function(){dataLayer.push(arguments);};
            window.gtag('js', new Date());
            window.gtag('config', 'G-G9FC403ZC8');
          `}
        </Script>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PCDSNS9K"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <TrackingEvents />
        <Header />
        
        <main className="flex-grow">
          {children}
        </main>
        
        <Footer />
        
        {/* Global Support Chatbot */}
        <Chatbot />
      </body>
    </html>
  );
}
