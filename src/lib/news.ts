// News and Updates content.
// Source: ITHAC × DataCamp Donates Website Implementation Brief (5 December 2026).
// Copy below is the approved public copy from the brief. Do not edit wording
// without Communications sign-off.

export type NewsArticle = {
  slug: string;
  href: string;
  title: string;
  pageTitle: string;
  tagline: string;
  metaDescription: string;
  category: string;
  tags: string[];
  /** ISO date of publication. Update to the actual release date when management approves go-live. */
  publishedAt: string;
  displayDate: string;
  /** Alt text for the approved announcement poster (brief §05). */
  posterAlt: string;
};

export const DATACAMP_DONATES_URL = "https://www.datacamp.com/donates";

export const datacampPartnershipArticle: NewsArticle = {
  slug: "ithac-datacamp-donates-partnership",
  href: "/news/ithac-datacamp-donates-partnership",
  title:
    "ITHAC Partners with DataCamp Donates to Expand Access to Digital Skills Education",
  pageTitle: "ITHAC Partners with DataCamp Donates",
  tagline: "Empowering Talent. Expanding Opportunities.",
  metaDescription:
    "ITHAC partners with DataCamp Donates to provide 20 learning licenses, expand digital skills education and support professional development.",
  category: "Strategic Partnerships",
  tags: [
    "DataCamp Donates",
    "ITHAC",
    "Digital Skills",
    "AI Education",
    "Data Science",
    "Scholarships",
    "Digital Inclusion",
  ],
  publishedAt: "2026-12-08",
  displayDate: "December 2026",
  // The approved announcement poster is pending from Communications & Design.
  // Until it is supplied, pages render a responsive HTML banner adaptation
  // (PartnershipBanner) that carries this label.
  posterAlt: "ITHAC and DataCamp Donates official partnership announcement 2026",
};

export const learningAreas = [
  "Data Science",
  "Artificial Intelligence",
  "Data Analytics and Visualisation",
  "Python and R Programming",
  "SQL and Database Management",
  "Machine Learning",
  "Data Literacy",
];

export const newsArticles: NewsArticle[] = [datacampPartnershipArticle];
