import Link from "next/link";
import { datacampPartnershipArticle } from "../../lib/news";

/**
 * Homepage announcement banner — ITHAC × DataCamp Donates.
 * Responsive banner adaptation of the approved announcement poster
 * (brief §04). All copy is real HTML text, not imagery.
 */
export default function PartnershipBanner() {
  const article = datacampPartnershipArticle;

  return (
    <section
      aria-labelledby="datacamp-announcement-heading"
      className="py-16 md:py-20 bg-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-on-secondary-fixed via-[#0000C6] to-secondary text-white shadow-2xl">
          {/* decorative accents */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-on-tertiary-container/30 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-secondary-container/40 blur-[90px]"
          />

          <div className="relative z-10 grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-14 items-center p-8 sm:p-12 lg:p-16">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-widest text-tertiary-fixed mb-6">
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  campaign
                </span>
                Partnership Announcement
              </span>

              <h2
                id="datacamp-announcement-heading"
                className="font-headline text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-4"
              >
                ITHAC{" "}
                <span className="text-tertiary-fixed-dim" aria-hidden="true">×</span>
                <span className="sr-only">and</span>{" "}
                DataCamp Donates
              </h2>

              <p className="text-xl md:text-2xl font-bold text-tertiary-fixed mb-6">
                Empowering Talent. Expanding Opportunities.
              </p>

              <p className="text-lg text-white/90 leading-relaxed mb-6 max-w-2xl">
                Through our partnership with DataCamp Donates, ITHAC is
                expanding access to digital skills education and professional
                development.
              </p>

              <p className="text-base md:text-lg font-semibold text-white mb-10">
                20 Learning Licenses. New Opportunities. Meaningful Impact.
              </p>

              <Link
                href={article.href}
                aria-label={`Learn More: ${article.title}`}
                className="inline-flex items-center gap-2 bg-white text-on-secondary-fixed px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-tertiary-fixed transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-tertiary-fixed-dim focus-visible:ring-offset-2 focus-visible:ring-offset-on-secondary-fixed"
              >
                Learn More
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>

            {/* Poster-style logo lock-up */}
            <figure
              className="rounded-[1.5rem] bg-white p-8 sm:p-10 shadow-xl"
              aria-label={article.posterAlt}
            >
              <div className="flex flex-col items-center justify-center gap-4">
                <img
                  src="/images/logo.jpg"
                  alt="ITHAC logo"
                  className="h-14 sm:h-16 w-auto max-w-full rounded-md"
                />
                <span
                  aria-hidden="true"
                  className="text-3xl font-light leading-none text-outline"
                >
                  ×
                </span>
                {/* Clear space around the partner mark is provided by the padding of this card. */}
                <img
                  src="/partners/datacamp-donates-logo.svg"
                  alt="DataCamp Donates logo"
                  width={1630}
                  height={450}
                  className="w-full max-w-[240px] h-auto"
                />
              </div>
              <figcaption className="mt-8 pt-6 border-t border-outline-variant/40 text-center">
                <span className="block text-4xl sm:text-5xl font-black text-on-secondary-fixed">
                  20
                </span>
                <span className="block text-sm font-bold uppercase tracking-widest text-on-surface-variant mt-1">
                  DataCamp Learning Licenses
                </span>
                <span className="block text-sm text-on-surface-variant mt-3">
                  Commencing 8 December 2026
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
