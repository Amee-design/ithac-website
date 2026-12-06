import Link from "next/link";
import { DATACAMP_DONATES_URL, datacampPartnershipArticle } from "../../lib/news";

type Partner = {
  name: string;
  category: string;
  logo: { src: string; width: number; height: number };
  website: string;
  established: string;
  profile: string[];
  newsHref?: string;
};

// Institutional partner directory. Add new partners to this list.
const partners: Partner[] = [
  {
    name: "DataCamp Donates",
    category: "Educational and Digital Skills Development Partner",
    logo: {
      src: "/partners/datacamp-donates-logo.svg",
      width: 1630,
      height: 450,
    },
    website: DATACAMP_DONATES_URL,
    established: "December 2026",
    profile: [
      "DataCamp Donates is an initiative that expands access to data and AI education by providing learning opportunities through nonprofit organisations and educational partners.",
      "Through its partnership with Information Technologies Hub And Cynosure (ITHAC), DataCamp Donates supports digital skills development, professional advancement and educational inclusion by providing learning licenses for ITHAC team members and scholarship recipients.",
      "Together, we aim to empower individuals with relevant digital competencies and expand participation in the global digital economy.",
    ],
    newsHref: datacampPartnershipArticle.href,
  },
];

export default function OurPartners() {
  return (
    <section
      id="our-partners"
      aria-labelledby="our-partners-heading"
      className="py-24 bg-white scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="max-w-3xl mb-14">
          <span className="font-label uppercase tracking-widest text-sm text-secondary font-bold mb-4 block">
            Institutional Directory
          </span>
          <h2
            id="our-partners-heading"
            className="text-4xl font-black text-primary mb-6"
          >
            Our Partners
          </h2>
          <p className="text-xl text-on-surface-variant leading-relaxed">
            Organisations working with ITHAC to expand access to digital
            skills, learning and opportunity.
          </p>
        </div>

        {/* Partner logo grid */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {partners.map((partner) => (
            <li key={partner.name}>
              <a
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${partner.name} official website (opens in a new tab)`}
                className="group flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-sm transition-all hover:border-secondary hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-secondary/40"
              >
                {/* Padding preserves clear space around the partner mark. */}
                <span className="flex h-20 w-full items-center justify-center px-2">
                  <img
                    src={partner.logo.src}
                    alt={`${partner.name} logo`}
                    width={partner.logo.width}
                    height={partner.logo.height}
                    className="max-h-14 w-auto max-w-full object-contain"
                  />
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant text-center">
                  {partner.category}
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* Partner profiles */}
        <div className="space-y-10">
          {partners.map((partner) => (
            <article
              key={`${partner.name}-profile`}
              aria-labelledby={`partner-${partner.name.replace(/\s+/g, "-").toLowerCase()}`}
              className="grid lg:grid-cols-[1fr_2fr] gap-10 rounded-[2rem] bg-surface-container-low border border-outline-variant/20 p-8 md:p-12"
            >
              <div className="flex flex-col gap-6">
                <div className="rounded-2xl bg-white p-8 flex items-center justify-center shadow-sm">
                  <img
                    src={partner.logo.src}
                    alt={`${partner.name} logo`}
                    width={partner.logo.width}
                    height={partner.logo.height}
                    className="w-full max-w-[260px] h-auto"
                  />
                </div>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="font-bold uppercase tracking-widest text-xs text-on-surface-variant">
                      Partnership established
                    </dt>
                    <dd className="text-on-surface font-semibold mt-1">
                      {partner.established}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase tracking-widest text-xs text-on-surface-variant">
                      Website
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-secondary underline underline-offset-4 break-all hover:text-on-secondary-fixed"
                      >
                        {partner.website}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3
                  id={`partner-${partner.name.replace(/\s+/g, "-").toLowerCase()}`}
                  className="font-headline text-3xl font-extrabold text-primary mb-2"
                >
                  {partner.name}
                </h3>
                <p className="text-secondary font-bold mb-6">
                  {partner.category}
                </p>
                <div className="space-y-4 text-lg text-on-surface-variant leading-relaxed">
                  {partner.profile.map((para) => (
                    <p key={para.slice(0, 32)}>{para}</p>
                  ))}
                </div>
                {partner.newsHref && (
                  <Link
                    href={partner.newsHref}
                    className="mt-8 inline-flex items-center gap-2 bg-secondary text-on-secondary px-6 py-3 rounded-xl font-bold hover:bg-secondary-container transition-all active:scale-95"
                  >
                    Read the partnership announcement
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
