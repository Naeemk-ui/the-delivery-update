import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, MapPin, Search } from "lucide-react";
import { blogPosts, siteUrl } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "The Delivery Blog | Local Delivery Guides South Africa",
  description:
    "Read The Delivery blog for local grocery, restaurant, pharmacy, florist, takeaway and delivery guides across South African cities and neighbourhoods.",
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: "The Delivery Blog | Local Delivery Guides South Africa",
    description:
      "Local grocery, restaurant, pharmacy, florist, takeaway and delivery guides from The Delivery.",
    url: `${siteUrl}/blog`,
    siteName: "The Delivery",
    locale: "en_ZA",
    type: "website",
    images: [
      {
        url: `${siteUrl}${blogPosts[0].image.src}`,
        width: blogPosts[0].image.width,
        height: blogPosts[0].image.height,
        alt: blogPosts[0].image.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Delivery Blog | Local Delivery Guides South Africa",
    description:
      "Local grocery, restaurant, pharmacy, florist, takeaway and delivery guides from The Delivery.",
    images: [`${siteUrl}${blogPosts[0].image.src}`],
  },
};

export default function BlogPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${siteUrl}/blog#blog`,
        name: "The Delivery Blog",
        url: `${siteUrl}/blog`,
        description: metadata.description,
        publisher: {
          "@type": "Organization",
          name: "The Delivery",
          url: siteUrl,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/blog#itemlist`,
        itemListElement: blogPosts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${siteUrl}/blog/${post.slug}`,
          name: post.title,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/blog#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${siteUrl}/blog`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-neutral-background pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="bg-secondary text-white py-20 lg:py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/15 px-4 py-2 text-sm font-bold text-primary">
              <Search size={16} />
              Local SEO Guides
            </div>
            <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
              The Delivery Blog
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-300 md:text-xl">
              Helpful local guides for groceries, restaurants, pharmacies,
              florists, takeaways, store owners and customers looking for local
              delivery across South Africa.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-primary">
                Latest articles
              </p>
              <h2 className="mt-2 text-3xl font-bold text-secondary">
                Local delivery insights
              </h2>
            </div>
            <p className="max-w-xl text-neutral-subtle">
              Every guide is built to help customers find useful local options
              and help businesses understand how people search before they
              order.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
            <div className="grid grid-cols-1 gap-8">
              {blogPosts.map((post, index) => (
                <article
                  key={post.slug}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <Link href={`/blog/${post.slug}`} className="block">
                    <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
                      <Image
                        src={post.image.src}
                        alt={post.image.alt}
                        fill
                        sizes="(min-width: 1024px) 760px, 100vw"
                        className="object-cover transition duration-500 hover:scale-105"
                        priority={index === 0}
                      />
                    </div>
                  </Link>
                  <div className="p-6 md:p-8">
                    <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-neutral-subtle">
                      <span className="inline-flex items-center gap-1 font-semibold text-primary">
                        <MapPin size={15} />
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays size={15} />
                        {new Intl.DateTimeFormat("en-ZA", {
                          dateStyle: "medium",
                        }).format(new Date(post.publishedDate))}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={15} />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold leading-tight text-secondary md:text-3xl">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="transition hover:text-primary"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-gray-600">
                      {post.excerpt}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-6 inline-flex items-center gap-2 font-bold text-primary transition hover:text-primary-dark"
                    >
                      Read the guide <ArrowRight size={18} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <aside className="rounded-2xl bg-secondary p-8 text-white lg:sticky lg:top-28 lg:self-start">
              <h2 className="text-2xl font-bold">Own a local business?</h2>
              <p className="mt-4 leading-relaxed text-gray-300">
                The Delivery helps restaurants, pharmacies, florists, cafes,
                bakeries, grocery shops and local stores reach nearby customers
                who are already searching for delivery.
              </p>
              <a
                href="https://www.thedelivery.co.za/vendor/apply"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-white transition hover:bg-primary-dark"
              >
                Partner your store <ArrowRight size={18} />
              </a>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
