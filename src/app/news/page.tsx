import type { Metadata } from "next";
import Link from "next/link";
import { newsArticles } from "../../lib/news";

export const metadata: Metadata = {
  title: "News and Updates | ITHAC",
  description:
    "The latest announcements, partnerships and updates from Information Technologies Hub And Cynosure (ITHAC).",
  alternates: { canonical: "/news" },
};

export default function NewsPage() {
  return (
    <main className="pt-20 bg-surface min-h-screen">
      <section className="relative py-20 md:py-24 bg-surface-container-low overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-2/3 h-full bg-secondary/5 -skew-x-12 transform translate-x-1/4"
        />
        <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
          <span className="font-label uppercase tracking-widest text-sm text-secondary font-bold mb-4 block">
            Newsroom
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-primary tracking-tighter leading-[1.05] mb-6">
            News and Updates
          </h1>
          <p className="text-xl text-on-surface-variant max-w-2xl leading-relaxed">
            Announcements, partnerships and milestones from across the ITHAC
            ecosystem.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-label="Latest articles">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <ul className="grid gap-8">
            {newsArticles.map((article) => (
              <li key={article.slug}>
                <article className="relative group grid md:grid-cols-[1fr_1.4fr] overflow-hidden rounded-3xl bg-white border border-outline-variant/20 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="relative bg-gradient-to-br from-on-secondary-fixed via-[#0000C6] to-secondary p-10 flex items-center justify-center min-h-[220px]">
                    <div className="bg-white rounded-2xl p-6 sm:p-8 flex flex-col items-center gap-3 shadow-lg">
                      <img
                        src="/images/logo.jpg"
                        alt=""
                        className="h-12 w-auto rounded-md"
                      />
                      <span aria-hidden="true" className="text-2xl font-light text-outline">
                        ×
                      </span>
                      <img
                        src="/partners/datacamp-donates-logo.svg"
                        alt=""
                        width={1630}
                        height={450}
                        className="w-full max-w-[200px] h-auto"
                      />
                    </div>
                  </div>
                  <div className="p-8 md:p-10 flex flex-col justify-center">
                    <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-3">
                      {article.category}
                      <span aria-hidden="true"> · </span>
                      <time dateTime={article.publishedAt} className="text-on-surface-variant">
                        {article.displayDate}
                      </time>
                    </p>
                    <h2 className="font-headline text-2xl md:text-3xl font-extrabold text-primary leading-tight mb-4">
                      <Link
                        href={article.href}
                        className="hover:text-secondary transition-colors after:absolute after:inset-0 focus-visible:outline-none focus-visible:underline"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-on-surface-variant leading-relaxed mb-6">
                      {article.metaDescription}
                    </p>
                    <span
                      aria-hidden="true"
                      className="text-secondary font-bold text-sm inline-flex items-center gap-2"
                    >
                      Read article
                      <span className="material-symbols-outlined text-sm">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
