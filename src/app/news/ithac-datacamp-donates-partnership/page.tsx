import type { Metadata } from "next";
import Link from "next/link";
import {
  DATACAMP_DONATES_URL,
  datacampPartnershipArticle as article,
  learningAreas,
} from "../../../lib/news";

const SITE_URL = "https://www.ithac.org";

export const metadata: Metadata = {
  title: article.pageTitle,
  description: article.metaDescription,
  keywords: article.tags,
  category: article.category,
  alternates: {
    canonical: article.href,
  },
  openGraph: {
    type: "article",
    title: article.pageTitle,
    description: article.metaDescription,
    url: `${SITE_URL}${article.href}`,
    siteName: "ITHAC",
    locale: "en_NG",
    publishedTime: article.publishedAt,
    section: article.category,
    tags: article.tags,
    images: [{ url: "/og.png", alt: article.posterAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: article.pageTitle,
    description: article.metaDescription,
    images: ["/og.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: article.title,
  description: article.metaDescription,
  datePublished: article.publishedAt,
  articleSection: article.category,
  keywords: article.tags.join(", "),
  mainEntityOfPage: `${SITE_URL}${article.href}`,
  image: [`${SITE_URL}/og.png`],
  author: {
    "@type": "Organization",
    name: "Information Technologies Hub And Cynosure (ITHAC)",
    url: SITE_URL,
  },
  publisher: {
    "@type": "Organization",
    name: "Information Technologies Hub And Cynosure (ITHAC)",
    logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.jpg` },
  },
  about: {
    "@type": "Organization",
    name: "DataCamp Donates",
    url: DATACAMP_DONATES_URL,
  },
};

export default function DataCampPartnershipArticlePage() {
  return (
    <main className="pt-20 bg-surface min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ARTICLE HEADER */}
      <header className="relative overflow-hidden bg-gradient-to-br from-on-secondary-fixed via-[#0000C6] to-secondary text-white">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-24 w-96 h-96 rounded-full bg-on-tertiary-container/30 blur-[100px]"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm">
            <ol className="flex flex-wrap items-center gap-2 text-white/80">
              <li>
                <Link href="/" className="hover:text-white underline-offset-4 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/news" className="hover:text-white underline-offset-4 hover:underline">
                  News and Updates
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white font-semibold">
                {article.pageTitle}
              </li>
            </ol>
          </nav>

          <p className="font-label uppercase tracking-widest text-sm text-tertiary-fixed font-bold mb-4">
            {article.category}
          </p>
          <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6">
            {article.title}
          </h1>
          <p className="text-xl md:text-2xl font-bold text-tertiary-fixed mb-8">
            {article.tagline}
          </p>
          <p className="text-sm text-white/80">
            <time dateTime={article.publishedAt}>{article.displayDate}</time>
            <span aria-hidden="true"> · </span>
            <span>ITHAC News and Updates</span>
          </p>
        </div>
      </header>

      {/* PARTNER LOCK-UP (poster adaptation) */}
      <div className="max-w-4xl mx-auto px-6 md:px-8 -mt-10 relative z-10">
        <figure
          aria-label={article.posterAlt}
          className="bg-white rounded-3xl shadow-xl border border-outline-variant/20 p-8 md:p-10 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10"
        >
          <img
            src="/images/logo.jpg"
            alt="ITHAC logo"
            className="h-16 w-auto rounded-md"
          />
          <span aria-hidden="true" className="text-3xl font-light text-outline">
            ×
          </span>
          <img
            src="/partners/datacamp-donates-logo.svg"
            alt="DataCamp Donates logo"
            width={1630}
            height={450}
            className="h-14 md:h-16 w-auto"
          />
        </figure>
      </div>

      {/* ARTICLE BODY */}
      <article className="max-w-3xl mx-auto px-6 md:px-8 py-16 md:py-20">
        <div className="space-y-6 text-lg leading-relaxed text-on-surface-variant">
          <p>
            Information Technologies Hub And Cynosure (ITHAC) is pleased to
            announce its official partnership with DataCamp Donates,
            commencing December 8, 2026.
          </p>
          <p>
            Through this partnership, ITHAC will receive 20 DataCamp learning
            licenses to distribute among its team members and scholarship
            recipients, expanding access to digital education and professional
            development opportunities.
          </p>
          <p>
            This collaboration represents another important step in
            ITHAC&rsquo;s commitment to bridging the digital skills gap,
            promoting digital inclusion and preparing individuals for
            opportunities in an increasingly technology-driven global economy.
          </p>

          <h2 className="font-headline text-2xl md:text-3xl font-extrabold text-primary pt-4">
            Areas of learning and professional development
          </h2>
          <p>
            The partnership aims to support learning and professional
            development in areas including:
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 not-prose">
            {learningAreas.map((area) => (
              <li
                key={area}
                className="flex items-center gap-3 p-4 rounded-xl bg-surface-container-low border border-outline-variant/20"
              >
                <span
                  className="material-symbols-outlined text-secondary"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-semibold text-on-surface">{area}</span>
              </li>
            ))}
          </ul>

          <h2 className="font-headline text-2xl md:text-3xl font-extrabold text-primary pt-4">
            Our commitment
          </h2>
          <p>
            At ITHAC, we believe that access to quality technology education is
            essential to individual empowerment, workforce development,
            entrepreneurship and sustainable economic growth.
          </p>
          <p>
            Through strategic partnerships such as DataCamp Donates, we aim to
            create more accessible learning pathways, strengthen professional
            competencies and empower individuals to participate meaningfully in
            the digital economy.
          </p>
          <p>
            We appreciate DataCamp Donates for supporting our vision and look
            forward to creating meaningful and measurable educational impact
            through this partnership.
          </p>
        </div>

        <p className="mt-12 text-2xl md:text-3xl font-headline font-black text-on-secondary-fixed leading-tight">
          Building Skills. Creating Opportunities. Transforming Futures.
        </p>

        <p className="mt-8 text-lg text-on-surface-variant">
          Learn more about ITHAC and our initiatives at{" "}
          <Link
            href="/"
            className="font-bold text-secondary underline underline-offset-4 hover:text-on-secondary-fixed"
          >
            www.ithac.org
          </Link>
          .
        </p>

        {/* TAGS */}
        <div className="mt-12 pt-8 border-t border-outline-variant/40">
          <h2 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">
            Tags
          </h2>
          <ul className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <li
                key={tag}
                className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wide rounded-full"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {/* RELATED LINKS */}
        <div className="mt-12 grid sm:grid-cols-2 gap-4">
          <Link
            href="/collaboration#our-partners"
            className="group p-6 rounded-2xl bg-surface-container-low border border-outline-variant/20 hover:border-secondary transition-colors"
          >
            <span className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">
              Our Partners
            </span>
            <span className="font-bold text-on-surface flex items-center gap-2">
              View the DataCamp Donates partner profile
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </Link>
          <a
            href={DATACAMP_DONATES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl bg-surface-container-low border border-outline-variant/20 hover:border-secondary transition-colors"
          >
            <span className="block text-xs font-bold uppercase tracking-widest text-secondary mb-2">
              Partner website
            </span>
            <span className="font-bold text-on-surface flex items-center gap-2">
              Visit DataCamp Donates
              <span className="sr-only">(opens in a new tab)</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                open_in_new
              </span>
            </span>
          </a>
        </div>
      </article>
    </main>
  );
}
