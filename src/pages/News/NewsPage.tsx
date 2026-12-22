import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Search, Video } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { SectionHeader } from '../../components/common/SectionHeader';
import {
  NEWS_CATEGORIES,
  NEWS_CATEGORY_TE,
  NewsCategory,
  VERIFIED_NEWS,
} from '../../data/news';

export function NewsPage() {
  const { i18n, t } = useTranslation();
  const isTe = i18n.language === 'te';
  const [category, setCategory] = useState<NewsCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VERIFIED_NEWS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (q) {
        const hay = `${item.titleEn} ${item.titleTe} ${item.publisher} ${item.summaryEn} ${item.summaryTe}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, query]);

  return (
    <>
      <SeoHead
        titleEn="Latest News — Kancharla Bhupal Reddy | Nalgonda Constituency"
        titleTe="తాజా వార్తలు — కంచర్ల భూపాల్ రెడ్డి | నల్లగొండ నియోజకవర్గం"
        descriptionEn="News updates, press coverage, and public events featuring Kancharla Bhupal Reddy across Nalgonda Constituency."
        descriptionTe="నల్లగొండ నియోజకవర్గంలో కంచర్ల భూపాల్ రెడ్డి వార్తలు మరియు మీడియా కవరేజ్."
        path="/news"
      />

      <section className="border-b border-border bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow={isTe ? 'మీడియా కవరేజ్' : 'Media & Press'}
              title={isTe ? 'తాజా వార్తలు' : 'Latest News'}
              subtitle={
                isTe
                  ? 'నల్లగొండ నియోజకవర్గ వార్తలు, ప్రెస్ మీట్లు మరియు ప్రజా కార్యక్రమాల తాజా కథనాలు.'
                  : 'Press coverage, constituency updates, and public appearances from Nalgonda.'
              }
            />
            <Link
              to="/videos"
              className="inline-flex shrink-0 items-center gap-2 rounded border border-primary/40 bg-white px-4 py-2.5 text-sm font-bold text-primary hover:bg-primary hover:text-white transition-colors"
            >
              <Video className="h-4 w-4" aria-hidden="true" />
              <span>{t('nav.videos')}</span>
            </Link>
          </div>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {NEWS_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                    category === cat
                      ? 'bg-primary text-white'
                      : 'border border-border bg-white text-ink hover:border-primary/40'
                  }`}
                >
                  {isTe ? NEWS_CATEGORY_TE[cat] : cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <label htmlFor="news-search" className="sr-only">
                {isTe ? 'వార్తలు వెతకండి' : 'Search news'}
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="news-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isTe ? 'వార్తలు వెతకండి...' : 'Search articles...'}
                className="w-full rounded border border-border bg-white py-2 pl-9 pr-3 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="group overflow-hidden rounded border border-border bg-background shadow-subtle flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#eaeaea]">
                    <img
                      src={article.image}
                      alt={isTe ? article.titleTe : article.titleEn}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="text-primary">{isTe ? article.dateLabelTe : article.dateLabelEn}</span>
                      <span className="text-muted">{article.publisher}</span>
                    </div>
                    <h2 className="mt-2.5 font-sans text-lg font-bold text-ink leading-snug">
                      {isTe ? article.titleTe : article.titleEn}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {isTe ? article.summaryTe : article.summaryEn}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-2">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ktr-read-more text-primary hover:text-primary-dark"
                  >
                    <span>{t('common.readMore')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
