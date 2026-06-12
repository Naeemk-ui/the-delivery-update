import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock,
  Home,
  MapPin,
} from "lucide-react";
import {
  type BlogTextBlock,
  blogPosts,
  getBlogPost,
  getBlogPostUrl,
  siteUrl,
} from "@/lib/blog-posts";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Blog Post Not Found | The Delivery",
    };
  }

  const url = getBlogPostUrl(post.slug);
  const imageUrl = `${siteUrl}${post.image.src}`;

  return {
    title: post.seoTitle,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.description,
      url,
      siteName: "The Delivery",
      locale: "en_ZA",
      type: "article",
      publishedTime: post.publishedDate,
      modifiedTime: post.modifiedDate,
      images: [
        {
          url: imageUrl,
          width: post.image.width,
          height: post.image.height,
          alt: post.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

function renderBlock(block: BlogTextBlock, sectionId: string, index: number) {
  if (block.kind === "paragraph") {
    return (
      <p key={`${sectionId}-${index}`} className="leading-8 text-gray-700">
        {block.text}
      </p>
    );
  }

  if (block.kind === "terms") {
    return (
      <div
        key={`${sectionId}-${index}`}
        className="rounded-2xl border border-orange-100 bg-orange-50/60 p-5"
      >
        <p className="mb-4 text-sm font-bold uppercase tracking-wide text-primary">
          {block.label}
        </p>
        <div className="flex flex-wrap gap-2">
          {block.terms.map((term) => (
            <span
              key={term}
              className="rounded-full border border-orange-200 bg-white px-3 py-1.5 text-sm font-semibold text-secondary"
            >
              {term}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <ol key={`${sectionId}-${index}`} className="space-y-4">
      {block.steps.map((step, stepIndex) => (
        <li
          key={step.title}
          className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
            {stepIndex + 1}
          </span>
          <div>
            <h3 className="text-lg font-bold text-secondary">{step.title}</h3>
            <p className="mt-2 leading-7 text-gray-700">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const url = getBlogPostUrl(post.slug);
  const imageUrl = `${siteUrl}${post.image.src}`;
  const publishedDate = new Intl.DateTimeFormat("en-ZA", {
    dateStyle: "long",
  }).format(new Date(post.publishedDate));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}#organization`,
        name: "The Delivery",
        url: siteUrl,
        logo: `${siteUrl}/images/logo.png`,
        sameAs: [
          "https://www.facebook.com/profile.php?id=61572739426503",
          "https://www.instagram.com/shop.the.delivery/",
          "https://x.com/thedeliveryza",
          "https://www.tiktok.com/@shop.thedelivery",
        ],
      },
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": url,
        },
        headline: post.title,
        description: post.description,
        image: [imageUrl],
        datePublished: post.publishedDate,
        dateModified: post.modifiedDate,
        author: {
          "@type": "Organization",
          name: "The Delivery",
          url: siteUrl,
        },
        publisher: {
          "@id": `${siteUrl}#organization`,
        },
        articleSection: post.category,
        keywords: post.keywords.join(", "),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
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
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: url,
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

      <article>
        <header className="bg-secondary text-white">
          <div className="container mx-auto px-4 py-12 lg:py-16">
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-300"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1 transition hover:text-primary"
              >
                <Home size={15} />
                Home
              </Link>
              <ChevronRight size={15} />
              <Link href="/blog" className="transition hover:text-primary">
                Blog
              </Link>
              <ChevronRight size={15} />
              <span className="text-gray-400">{post.mainKeyword}</span>
            </nav>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/15 px-4 py-2 text-sm font-bold text-primary">
                  <MapPin size={16} />
                  {post.category}
                </div>
                <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                  {post.title}
                </h1>
                <p className="mt-6 text-lg leading-relaxed text-gray-300">
                  {post.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-300">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={16} />
                    {publishedDate}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock size={16} />
                    {post.readTime}
                  </span>
                </div>
              </div>

              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-2xl">
                <Image
                  src={post.image.src}
                  alt={post.image.alt}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-12 lg:grid-cols-[260px_1fr] lg:py-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-wide text-primary">
                In this guide
              </p>
              <nav aria-label="Table of contents" className="mt-4 space-y-2">
                {post.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-orange-50 hover:text-primary"
                  >
                    {section.title}
                  </a>
                ))}
                <a
                  href="#faq"
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-600 transition hover:bg-orange-50 hover:text-primary"
                >
                  Frequently Asked Questions
                </a>
              </nav>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-10">
              <div className="space-y-12">
                {post.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="scroll-mt-28"
                  >
                    <h2 className="text-3xl font-bold leading-tight text-secondary">
                      {section.title}
                    </h2>
                    <div className="mt-5 space-y-5">
                      {section.blocks.map((block, index) =>
                        renderBlock(block, section.id, index),
                      )}
                    </div>
                  </section>
                ))}
              </div>

              <section id="faq" className="mt-14 scroll-mt-28 border-t pt-12">
                <h2 className="text-3xl font-bold text-secondary">
                  Frequently Asked Questions
                </h2>
                <div className="mt-6 divide-y divide-gray-200 rounded-2xl border border-gray-200">
                  {post.faqs.map((faq) => (
                    <details key={faq.question} className="group p-5">
                      <summary className="cursor-pointer list-none font-bold text-secondary">
                        <span className="inline-flex w-full items-center justify-between gap-4">
                          {faq.question}
                          <ChevronRight className="shrink-0 transition group-open:rotate-90" size={18} />
                        </span>
                      </summary>
                      <p className="mt-3 leading-7 text-gray-700">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            </div>

            <section className="mt-10 rounded-2xl bg-secondary p-8 text-white md:p-10">
              <h2 className="text-3xl font-bold">
                Want more local customers finding your business?
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-gray-300">
                Join The Delivery and reach nearby customers who are already
                searching online for groceries, restaurants, pharmacies,
                florists, takeaways and delivery near them.
              </p>
              <a
                href="https://www.thedelivery.co.za/vendor/apply"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white transition hover:bg-primary-dark"
              >
                Partner your store <ArrowRight size={18} />
              </a>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
