import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowDown, ArrowRight, Facebook, Globe, Instagram, Mail, MapPin, Youtube } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { ResponsiveImage } from '../../components/common/ResponsiveImage';
import { MotionSection } from '../../components/common/MotionSection';
import { XLogoIcon } from '../../components/common/XLogoIcon';
import { CATEGORY_TELUGU_LABELS, DEVELOPMENT_PROJECTS } from '../../data/projects';
import { GALLERY_ITEMS } from '../../data/gallery';
import { CONTACT_INFO, SOCIAL_LINKS } from '../../data/socials';

const HERO_SLIDES = [
  {
    src: '/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait-960.webp',
    fallback: '/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait-960.webp 960w',
    altEn: 'Kancharla Bhupal Reddy — Former MLA, Nalgonda Constituency Portrait',
    altTe: 'కంచర్ల భూపాల్ రెడ్డి — నల్లగొండ మాజీ శాసన సభ్యులు',
    objectPosition: 'top' as const,
  },
  {
    src: '/images/gallery/kancharla-bhupal-reddy-brs-nalgonda-outreach-960.webp',
    fallback: '/images/gallery/kancharla-bhupal-reddy-brs-nalgonda-outreach.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-brs-nalgonda-outreach-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-brs-nalgonda-outreach-960.webp 960w',
    altEn: 'Kancharla Bhupal Reddy — BRS Public Outreach in Nalgonda',
    altTe: 'నల్లగొండ నియోజకవర్గ ప్రజా సేవలో కంచర్ల భూపాల్ రెడ్డి',
    objectPosition: 'top' as const,
  },
  {
    src: '/images/gallery/kancharla-bhupal-reddy-kcr-official-portrait-telangana-960.webp',
    fallback: '/images/gallery/kancharla-bhupal-reddy-kcr-official-portrait-telangana.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-official-portrait-telangana-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-official-portrait-telangana-960.webp 960w',
    altEn: 'Kancharla Bhupal Reddy with K. Chandrashekar Rao',
    altTe: 'కేసీఆర్ గారితో కంచర్ల భూపాల్ రెడ్డి',
    objectPosition: 'top' as const,
  },
  {
    src: '/images/gallery/kancharla-bhupal-reddy-ktr-campaign-stage-nalgonda-960.webp',
    fallback: '/images/gallery/kancharla-bhupal-reddy-ktr-campaign-stage-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-ktr-campaign-stage-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-ktr-campaign-stage-nalgonda-960.webp 960w',
    altEn: 'Kancharla Bhupal Reddy with K.T. Rama Rao at Nalgonda Public Event',
    altTe: 'నల్లగొండ కార్యక్రమంలో కేటీఆర్ గారితో కంచర్ల భూపాల్ రెడ్డి',
    objectPosition: 'top' as const,
  },
  {
    src: '/images/gallery/kancharla-bhupal-reddy-kcr-trs-corridor-walk-960.webp',
    fallback: '/images/gallery/kancharla-bhupal-reddy-kcr-trs-corridor-walk.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-trs-corridor-walk-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-trs-corridor-walk-960.webp 906w',
    altEn: 'Kancharla Bhupal Reddy Walking with K. Chandrashekar Rao',
    altTe: 'కేసీఆర్ గారి వెంట కంచర్ల భూపాల్ రెడ్డి',
    objectPosition: 'top' as const,
  },
  {
    src: '/images/gallery/kancharla-bhupal-reddy-ceremonial-shawl-nalgonda-960.webp',
    fallback: '/images/gallery/kancharla-bhupal-reddy-ceremonial-shawl-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-ceremonial-shawl-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-ceremonial-shawl-nalgonda-960.webp 576w',
    altEn: 'Kancharla Bhupal Reddy Honoured in Nalgonda Constituency',
    altTe: 'నల్లగొండ వేడుకలలో కంచర్ల భూపాల్ రెడ్డి',
    objectPosition: 'top' as const,
  },
  {
    src: '/images/gallery/kancharla-bhupal-reddy-kcr-stage-greeting-nalgonda-960.webp',
    fallback: '/images/gallery/kancharla-bhupal-reddy-kcr-stage-greeting-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-stage-greeting-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-stage-greeting-nalgonda-960.webp 960w',
    altEn: 'Kancharla Bhupal Reddy Greeting K. Chandrashekar Rao on Stage in Nalgonda',
    altTe: 'నల్లగొండ సభా వేదికపై కేసీఆర్ గారితో కంచర్ల భూపాల్ రెడ్డి',
    objectPosition: 'top' as const,
  },
];

const FEATURED_INITIATIVE_IDS = [1, 2, 3, 6, 13, 15];

export function HomePage() {
  const { t, i18n } = useTranslation();
  const isTe = i18n.language === 'te';
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const portfolioItems = t('home.portfolioItems', { returnObjects: true }) as string[];
  const featuredInitiatives = DEVELOPMENT_PROJECTS.filter((p) =>
    FEATURED_INITIATIVE_IDS.includes(p.id),
  );
  const galleryStrip = GALLERY_ITEMS.slice(1, 5);

  const instagram = SOCIAL_LINKS.find((s) => s.id === 'instagram')!;
  const facebook = SOCIAL_LINKS.find((s) => s.id === 'facebook')!;
  const twitter = SOCIAL_LINKS.find((s) => s.id === 'twitter')!;

  const toggleLanguage = () => {
    i18n.changeLanguage(isTe ? 'en' : 'te');
  };

  return (
    <>
      <SeoHead
        titleEn="Kancharla Bhupal Reddy — Former MLA, Nalgonda Constituency"
        titleTe="కంచర్ల భూపాల్ రెడ్డి — మాజీ శాసన సభ్యులు, నల్లగొండ నియోజకవర్గం"
        descriptionEn="Official profile of Kancharla Bhupal Reddy, Former MLA for Nalgonda Assembly Constituency, Telangana. Biography, constituency development works, and photo gallery."
        descriptionTe="నల్లగొండ నియోజకవర్గ మాజీ శాసన సభ్యులు కంచర్ల భూపాల్ రెడ్డి అధికారిక ప్రొఫైల్, అభివృద్ధి నివేదిక మరియు చిత్రాలు."
        keywordsEn="Kancharla Bhupal Reddy, Kancharala Bhupal Reddy, Kancharla Bhupal Reddy Nalgonda, Former MLA Nalgonda, Bhupal Reddy BRS"
        path="/"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'Kancharla Bhupal Reddy',
          alternateName: 'కంచర్ల భూపాల్ రెడ్డి',
          url: 'https://kancharlabhupalreddy.in/',
          jobTitle: 'Former Member of Legislative Assembly, Nalgonda Constituency (2018–2023)',
          image: 'https://kancharlabhupalreddy.in/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait.jpg',
          telephone: CONTACT_INFO.phones.map((p) => p.schema),
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'H.No. 6-2-1242/1, New V.T. Colony, Hyderabad Road',
            addressLocality: 'Nalgonda',
            addressRegion: 'Telangana',
            postalCode: '508001',
            addressCountry: 'IN',
          },
          sameAs: [instagram.url, facebook.url, twitter.url],
        }}
      />

      {/* SECTION 1: 50/50 White Editorial Hero */}
      <section className="relative bg-white pt-16 lg:pt-0">
        <div className="mx-auto grid min-h-[85vh] max-w-7xl grid-cols-1 items-center lg:grid-cols-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f5f5f5] sm:aspect-[4/4] lg:aspect-auto lg:h-[90vh]">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  idx === slideIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <ResponsiveImage
                  src={slide.src}
                  fallbackSrc={slide.fallback}
                  srcSet={slide.srcSet}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt={isTe ? slide.altTe : slide.altEn}
                  className={`h-full w-full object-cover ${
                    slide.objectPosition === 'top' ? 'object-top' : 'object-center'
                  }`}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                />
              </div>
            ))}
          </div>

          <div className="relative flex flex-col items-center justify-center px-4 py-10 text-center sm:px-10 sm:py-12 lg:px-14 lg:py-16">
            <div className="hidden lg:block absolute right-6 top-6">
              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 px-3.5 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-white"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isTe ? 'EN' : 'తెలుగు'}</span>
              </button>
            </div>

            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary sm:text-xs">
              {t('brand.designation')}
            </p>
            <h1 className="mt-3 font-serif text-2xl font-bold tracking-wide text-ink sm:text-4xl lg:text-5xl">
              {t('hero.title')}
            </h1>
            <div className="mt-4 h-[2px] w-16 bg-primary" aria-hidden="true" />

            <blockquote className="mt-6 max-w-md font-quote text-lg leading-relaxed text-[#535353] sm:mt-8 sm:text-2xl">
              “{t('hero.quote')}”
            </blockquote>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-8 sm:gap-4">
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={twitter.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <XLogoIcon className="h-4 w-4" />
              </a>
              <Link
                to="/videos"
                aria-label={t('nav.videos')}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                aria-label={t('nav.contact')}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <nav
              aria-label="Hero Quick Links"
              className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-t border-border pt-6 text-xs font-semibold text-ink sm:gap-x-5 sm:text-sm"
            >
              <a href="#Biography" className="inline-flex min-h-[38px] items-center px-1.5 py-1 hover:text-primary transition-colors">
                {t('nav.about')}
              </a>
              <Link to="/political-journey" className="inline-flex min-h-[38px] items-center px-1.5 py-1 hover:text-primary transition-colors">
                {t('nav.journey')}
              </Link>
              <Link to="/nalgonda" className="inline-flex min-h-[38px] items-center px-1.5 py-1 hover:text-primary transition-colors">
                {t('nav.nalgonda')}
              </Link>
              <Link to="/development" className="inline-flex min-h-[38px] items-center px-1.5 py-1 hover:text-primary transition-colors">
                {t('nav.development')}
              </Link>
              <Link to="/gallery" className="inline-flex min-h-[38px] items-center px-1.5 py-1 hover:text-primary transition-colors">
                {t('nav.gallery')}
              </Link>
              <Link to="/contact" className="inline-flex min-h-[38px] items-center px-1.5 py-1 hover:text-primary transition-colors">
                {t('nav.contact')}
              </Link>
            </nav>

            <a
              href="#Biography"
              aria-label="Scroll to Biography"
              className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 text-primary animate-bounce hover:bg-primary hover:text-white transition-colors sm:mt-8"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: 3-Box Split (`#Biography`) */}
      <section id="Biography" className="bg-white py-8 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:items-stretch">
            <article className="flex flex-col justify-between bg-[#7c7f84] p-6 text-white sm:p-10">
              <div>
                <h2 className="font-serif text-2xl font-normal text-white sm:text-3xl">
                  {t('home.bioHeading')}
                </h2>
                <p className="mt-4 text-base font-normal italic leading-relaxed text-white/95 sm:mt-5 sm:text-lg">
                  {t('home.bioLead')}
                </p>
                <p className="mt-4 text-sm leading-7 text-white/90">{t('home.bioText')}</p>
              </div>
              <div className="mt-7">
                <Link to="/about" className="ktr-read-more text-white hover:text-primary-tint">
                  <span>{t('common.readMore')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            <div className="flex flex-col gap-5">
              <article className="bg-[#5f8694] p-6 text-left text-white sm:p-10 lg:text-right">
                <h2 className="font-serif text-2xl font-normal text-[#e5f1f6] sm:text-4xl">
                  <span className="block text-xs uppercase tracking-[0.22em] text-white/85 sm:text-sm">
                    {t('home.visionEyebrow')}
                  </span>
                  {t('home.visionTitle')}
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/95 sm:text-base lg:ml-auto">
                  {t('home.visionText')}
                </p>
                <div className="mt-5 flex justify-start lg:justify-end">
                  <Link to="/nalgonda" className="ktr-read-more text-white hover:text-[#e5f1f6]">
                    <span>{t('common.readMore')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              <article className="flex-1 bg-[#c94c79] p-6 text-white sm:p-10">
                <h2 className="font-serif text-2xl font-normal text-white sm:text-3xl">
                  {t('home.portfolioTitle')}
                </h2>
                <ul className="mt-5 space-y-3 text-sm font-medium leading-relaxed sm:mt-6 sm:text-base">
                  {portfolioItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-white"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <Link
                    to="/political-journey"
                    className="ktr-read-more text-white hover:text-primary-tint"
                  >
                    <span>{t('common.readMore')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* SECTION 3: Constituency Initiatives (Clean cards without item numbers or funds) */}
      <section className="bg-[#23262b] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-serif text-2xl font-normal text-white sm:text-3xl">
                  {t('home.initiativesTitle')}
                </h2>
                <p className="mt-2 text-sm text-white/75">{t('home.initiativesSubtitle')}</p>
              </div>
              <Link
                to="/development"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start rounded border border-white/30 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-primary hover:bg-primary sm:self-auto"
              >
                <span>{t('home.initiativesAll')}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 rounded-md bg-white p-5 text-ink shadow-card sm:p-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {featuredInitiatives.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between gap-3 border-b border-border pb-6 last:border-b-0"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="rounded bg-primary/10 px-2.5 py-0.5 font-bold text-primary">
                          {isTe ? CATEGORY_TELUGU_LABELS[item.category] : item.category}
                        </span>
                        <span className="font-semibold text-muted">{item.historicalPeriod}</span>
                      </div>

                      <h3 className="mt-3 font-quote text-base font-normal leading-snug text-ink sm:text-lg">
                        {isTe ? item.teluguText : item.title}
                      </h3>
                      {!isTe && (
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">
                          {item.englishDescription}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs">
                      <span className="inline-flex items-center gap-1 text-muted">
                        <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        <span>{item.location}</span>
                      </span>
                      <Link
                        to="/development"
                        className="ktr-read-more text-primary hover:text-primary-dark"
                      >
                        <span>{t('common.readMore')}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </MotionSection>
        </div>
      </section>

      {/* SECTION 4: Photo Gallery (Bhupal Reddy Photos Only) */}
      <section className="bg-slatebg py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <h2 className="font-serif text-2xl font-normal text-white sm:text-3xl">
              {t('home.galleryTitle')}
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {galleryStrip.map((item) => (
                <Link
                  key={item.id}
                  to="/gallery"
                  className="group overflow-hidden rounded bg-white/10 transition-transform hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ResponsiveImage
                      src={item.image}
                      fallbackSrc={item.fallbackImage}
                      srcSet={item.srcSet}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      alt={isTe ? item.captionTe : item.captionEn}
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        item.objectPosition === 'top' ? 'object-top' : 'object-center'
                      }`}
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-medium leading-snug text-white line-clamp-2">
                      {isTe ? item.titleTe : item.titleEn}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                to="/gallery"
                className="inline-flex min-h-[44px] items-center justify-center rounded border border-white/60 px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-slatebg"
              >
                {t('home.galleryMore')}
              </Link>
            </div>
          </MotionSection>
        </div>
      </section>
    </>
  );
}
