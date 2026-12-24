import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Code2, ExternalLink, Layers, Linkedin } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';

const TECH_STACK = [
  'Full Stack MERN Application',
  'MongoDB',
  'Express.js',
  'React 18',
  'Node.js',
  'TypeScript',
  'Vite',
  'Tailwind CSS',
  'React Router',
  'Framer Motion',
  'i18next (English & Telugu)',
  'React Helmet Async',
  'WCAG 2.2 AA & Technical SEO',
];

const LINKEDIN_URL = 'https://www.linkedin.com/in/venkat-asrith-konam-9a7b57284';

export function DeveloperPage() {
  const { i18n } = useTranslation();
  const isTe = i18n.language === 'te';

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Venkat Asrith Konam',
    jobTitle: 'Full Stack MERN Application Developer & Web Designer',
    image: 'https://kancharlabhupalreddy.in/images/developer/venkat-asrith-konam.png',
    url: LINKEDIN_URL,
    sameAs: [LINKEDIN_URL],
    knowsAbout: TECH_STACK,
  };

  return (
    <>
      <SeoHead
        titleEn="Developer — Venkat Asrith Konam | Full Stack MERN Application"
        titleTe="డెవలపర్ — వెంకట్ ఆశ్రిత్ కోణం | ఫుల్ స్టాక్ MERN అప్లికేషన్"
        descriptionEn="Venkat Asrith Konam — Full Stack MERN Application Developer & Website Design for Kancharla Bhupal Reddy Official Website. Connect directly on LinkedIn."
        descriptionTe="ఫుల్ స్టాక్ MERN అప్లికేషన్ రూపకల్పన మరియు అభివృద్ధి — వెంకట్ ఆశ్రిత్ కోణం (LinkedIn)."
        keywordsEn="Venkat Asrith Konam, Venkat Asrith Konam LinkedIn, Full Stack MERN Application Developer, MongoDB Express React Node Developer Telangana, Kancharla Bhupal Reddy Website Developer"
        keywordsTe="వెంకట్ ఆశ్రిత్ కోణం, ఫుల్ స్టాక్ MERN డెవలపర్, కంచర్ల భూపాల్ రెడ్డి వెబ్‌సైట్ డెవలపర్"
        image="/images/developer/venkat-asrith-konam.png"
        path="/developer"
        structuredData={personSchema}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isTe ? 'హోమ్ పేజీకి వెళ్ళండి' : 'Back to Home'}</span>
          </Link>

          <div className="mt-8 rounded-2xl border border-border bg-white p-8 sm:p-10 shadow-card">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-primary bg-dark shadow-card">
                <picture>
                  <source srcSet="/images/developer/venkat-asrith-konam.webp" type="image/webp" />
                  <img
                    src="/images/developer/venkat-asrith-konam.png"
                    alt="Venkat Asrith Konam — Full Stack MERN Application Developer"
                    width={100}
                    height={100}
                    className="h-full w-full object-cover object-top"
                  />
                </picture>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                  {isTe ? 'ఫుల్ స్టాక్ MERN అప్లికేషన్ & వెబ్ డిజైన్' : 'Full Stack MERN Application & Web Design'}
                </p>
                <h1 className="mt-1.5 font-serif text-2xl font-extrabold text-ink sm:text-3xl">
                  Venkat Asrith Konam
                </h1>
                <p className="mt-1 text-sm text-muted">
                  {isTe
                    ? 'ఫుల్ స్టాక్ MERN (MongoDB, Express.js, React 18, Node.js), ద్విభాషా (తెలుగు/ఇంగ్లీష్) ఇంజనీరింగ్ & UI/UX డిజైన్'
                    : 'Full Stack MERN Application Engineering (MongoDB, Express.js, React 18, Node.js) & Bilingual Editorial UI/UX'}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-6 space-y-6">
              <div>
                <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                  <Layers className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{isTe ? 'ప్రాజెక్ట్ ఆర్కిటెక్చర్' : 'Full Stack MERN Application Architecture'}</span>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/85">
                  {isTe
                    ? 'కంచర్ల భూపాల్ రెడ్డి అధికారిక ప్రొఫైల్, నల్లగొండ నియోజకవర్గ సమాచారం మరియు 2018–2023 ప్రగతి నివేదిక కోసం ఫుల్ స్టాక్ MERN అప్లికేషన్ ఆర్కిటెక్చర్, ఆధునిక ఫ్రంట్-ఎండ్ మరియు ద్విభాషా వెబ్‌సైట్ రూపకల్పన చేయబడింది.'
                    : 'Designed and engineered as a Full Stack MERN Application architecture powering the bilingual public profile, Nalgonda Constituency portal, and 2018–2023 Pragathi Nivedika showcase for Kancharla Bhupal Reddy.'}
                </p>
              </div>

              <div>
                <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
                  <Code2 className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{isTe ? 'వినియోగించిన సాంకేతికతలు' : 'Technologies Used'}</span>
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {TECH_STACK.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-border bg-background px-3 py-1 text-xs font-semibold text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-4 border-t border-border pt-6 text-sm font-bold">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded bg-primary px-5 py-2.5 text-white transition-colors hover:bg-primary-dark"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>Connect on LinkedIn — Venkat Asrith Konam</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
