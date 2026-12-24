import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  MapPin,
} from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { SectionHeader } from '../../components/common/SectionHeader';
import {
  BROCHURE_METADATA,
  CATEGORY_TELUGU_LABELS,
  DEVELOPMENT_PROJECTS,
} from '../../data/projects';

const ITEMS_PER_PAGE = 5;

export function DevelopmentPage() {
  const { i18n, t } = useTranslation();
  const isTe = i18n.language === 'te';

  const [currentPage, setCurrentPage] = useState(1);
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const totalPages = Math.ceil(DEVELOPMENT_PROJECTS.length / ITEMS_PER_PAGE);
  const paginatedProjects = DEVELOPMENT_PROJECTS.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const goToPage = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Kancharla Bhupal Reddy — Nalgonda Constituency Development Works (2018–2023)',
    description:
      'Infrastructure, healthcare, education, IT, road, drainage, irrigation, and welfare initiatives across Nalgonda Assembly Constituency.',
    numberOfItems: DEVELOPMENT_PROJECTS.length,
    itemListElement: DEVELOPMENT_PROJECTS.map((p, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: p.title,
      description: `${p.englishDescription} (${p.location})`,
    })),
  };

  return (
    <>
      <SeoHead
        titleEn="Nalgonda Development Works (2018–2023) — Kancharla Bhupal Reddy | Pragathi Nivedika"
        titleTe="నల్లగొండ అభివృద్ధి పనులు (2018–2023) — కంచర్ల భూపాల్ రెడ్డి | ప్రగతి నివేదిక"
        descriptionEn="Development report of Kancharla Bhupal Reddy in Nalgonda Assembly Constituency (2018–2023): Medical College, IT Tower, roads, drainage, irrigation, welfare, and official Telangana Government Orders (G.O.s)."
        descriptionTe="2018 నుండి 2023 వరకు నల్లగొండ నియోజకవర్గంలో కంచర్ల భూపాల్ రెడ్డి చేపట్టిన అభివృద్ధి, సంక్షేమ కార్యక్రమాలు మరియు ప్రభుత్వ ఉత్తర్వులు."
        keywordsEn="Kancharla Bhupal Reddy development works, Kancharala Bhupal Reddy Nalgonda works, Nalgonda IT Tower, Nalgonda Medical College, Nalgonda Pragathi Nivedika, Kancharla Bhupal Reddy GOs"
        keywordsTe="కంచర్ల భూపాల్ రెడ్డి అభివృద్ధి పనులు, నల్లగొండ ప్రగతి నివేదిక, నల్లగొండ ఐటీ టవర్, నల్లగొండ మెడికల్ కాలేజ్"
        path="/development"
        structuredData={itemListSchema}
      />

      {/* Header Banner + View G.O.s Navigation CTA */}
      <section className="border-b border-border bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow={isTe ? 'ప్రగతి నివేదిక (2018–2023)' : 'Pragathi Nivedika (2018–2023)'}
              title={
                isTe
                  ? 'నల్లగొండ నియోజకవర్గ అభివృద్ధి & సంక్షేమ కార్యక్రమాలు'
                  : 'Nalgonda Constituency Development & Welfare Works'
              }
              subtitle={
                isTe
                  ? '2018 నుండి 2023 వరకు నల్లగొండ నియోజకవర్గంలో చేపట్టిన అభివృద్ధి, మౌలిక వసతులు మరియు సంక్షేమ కార్యక్రమాల వివరాలు.'
                  : 'Infrastructure, healthcare, education, irrigation, and welfare initiatives across Nalgonda Assembly Constituency.'
              }
            />

            <Link
              to="/government-orders"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2.5 self-start rounded bg-primary px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-card transition-colors hover:bg-primary-dark lg:self-end"
            >
              <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isTe ? 'ప్రభుత్వ ఉత్తర్వులు (View G.O.s)' : 'View G.O.s'}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Paginated 5-Cards-Per-Page Editorial List (No numbers or funds) */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-muted">
            <span>
              {t('common.showingResults', {
                count: paginatedProjects.length,
                total: BROCHURE_METADATA.totalEntries,
              })}
            </span>
            <span>
              {isTe
                ? `పేజీ ${currentPage} / ${totalPages}`
                : `Page ${currentPage} of ${totalPages}`}
            </span>
          </div>

          <div className="space-y-5">
            {paginatedProjects.map((project) => {
              const isExpanded = expandedIds.has(project.id);
              return (
                <article
                  key={project.id}
                  className="rounded-lg border border-border bg-background p-5 shadow-subtle transition-all hover:border-primary/40 hover:shadow-card sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
                        {isTe ? CATEGORY_TELUGU_LABELS[project.category] : project.category}
                      </span>
                      <span className="rounded bg-steel-light px-2.5 py-0.5 text-xs font-semibold text-steel-dark">
                        {project.brochureStatus}
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-muted">
                      {project.historicalPeriod}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h2 className="font-quote text-lg font-normal leading-snug text-ink sm:text-xl">
                      {isTe ? project.teluguText : project.title}
                    </h2>
                    {!isTe && (
                      <p className="mt-2 text-sm leading-relaxed text-ink/85 sm:text-base">
                        {project.englishDescription}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                        <span>{project.location}</span>
                      </span>

                      {!isTe && (
                        <button
                          type="button"
                          onClick={() => toggleExpand(project.id)}
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                        >
                          <span>{isExpanded ? 'Hide Telugu Text' : 'Read in Telugu'}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                  </div>

                  {isExpanded && !isTe && (
                    <div className="mt-3 rounded border border-border bg-white p-4 text-sm">
                      <p className="font-telugu leading-relaxed text-ink">{project.teluguText}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <nav
            aria-label="Development cards pagination"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => goToPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="inline-flex min-h-[42px] items-center gap-1 rounded border border-border bg-white px-3.5 py-2 text-xs font-bold text-ink disabled:opacity-40 hover:border-primary"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t('common.previous')}</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => goToPage(page)}
                aria-current={page === currentPage ? 'page' : undefined}
                className={`min-h-[42px] min-w-[40px] rounded px-3 py-2 text-xs font-bold transition-colors ${
                  page === currentPage
                    ? 'bg-primary text-white'
                    : 'border border-border bg-white text-ink hover:border-primary'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="inline-flex min-h-[42px] items-center gap-1 rounded border border-border bg-white px-3.5 py-2 text-xs font-bold text-ink disabled:opacity-40 hover:border-primary"
            >
              <span>{t('common.next')}</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      </section>
    </>
  );
}
