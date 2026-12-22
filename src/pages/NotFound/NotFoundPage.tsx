import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';

export function NotFoundPage() {
  const { i18n, t } = useTranslation();
  const isTe = i18n.language === 'te';
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <SeoHead
        titleEn="404 — Page Not Found | Kancharla Bhupal Reddy"
        titleTe="404 — పేజీ కనుగొనబడలేదు | కంచర్ల భూపాల్ రెడ్డి"
        descriptionEn="The requested page could not be found."
        descriptionTe="మీరు అభ్యర్థించిన పేజీ కనుగొనబడలేదు."
        path="/404"
      />

      <section className="py-20 sm:py-28">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mx-auto max-w-2xl px-4 text-center sm:px-6"
        >
          <div className="rounded-2xl border border-border bg-white p-8 sm:p-12 shadow-card">
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-primary">
              Error 404
            </p>
            <h1 className="mt-3 font-serif text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              {isTe ? 'పేజీ కనుగొనబడలేదు' : 'Page Not Found'}
            </h1>
            <div className="mx-auto mt-5 h-0.5 w-16 bg-primary" aria-hidden="true" />
            <p className="mt-5 text-base leading-relaxed text-muted">
              {isTe
                ? 'మీరు వెతుకుతున్న పేజీ తొలగించబడి ఉండవచ్చు లేదా URL తప్పుగా ఉండవచ్చు. క్రింది ప్రధాన విభాగాల ద్వారా కొనసాగండి.'
                : 'The page you requested could not be located or may have moved. Use the links below to return to the homepage or explore the archive.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded bg-primary px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-dark"
              >
                <Home className="h-4 w-4" aria-hidden="true" />
                <span>{isTe ? 'హోమ్ పేజీకి వెళ్ళండి' : 'Return to Homepage'}</span>
              </Link>
              <Link
                to="/development"
                className="inline-flex min-h-[44px] items-center gap-2 rounded border border-border bg-background px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{t('nav.development')}</span>
              </Link>
            </div>

            <nav aria-label={isTe ? 'ప్రధాన విభాగాలు' : 'Primary sections'} className="mt-10 border-t border-border pt-6">
              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-wider text-muted">
                <li><Link to="/about" className="hover:text-primary">{t('nav.about')}</Link></li>
                <li><Link to="/nalgonda" className="hover:text-primary">{t('nav.nalgonda')}</Link></li>
                <li><Link to="/political-journey" className="hover:text-primary">{t('nav.journey')}</Link></li>
                <li><Link to="/gallery" className="hover:text-primary">{t('nav.gallery')}</Link></li>
                <li><Link to="/videos" className="hover:text-primary">{t('nav.videos')}</Link></li>
                <li><Link to="/contact" className="hover:text-primary">{t('nav.contact')}</Link></li>
              </ul>
            </nav>
          </div>
        </motion.div>
      </section>
    </>
  );
}
