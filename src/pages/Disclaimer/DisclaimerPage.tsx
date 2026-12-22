import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { SectionHeader } from '../../components/common/SectionHeader';

export function DisclaimerPage() {
  const { i18n } = useTranslation();
  const isTe = i18n.language === 'te';

  return (
    <>
      <SeoHead
        titleEn="Copyright & Disclaimer — Kancharla Bhupal Reddy"
        titleTe="కాపీరైట్ & నిరాకరణ — కంచర్ల భూపాల్ రెడ్డి"
        descriptionEn="Copyright notice, media attribution, and public information disclaimer for the Kancharla Bhupal Reddy Nalgonda Constituency website."
        descriptionTe="కంచర్ల భూపాల్ రెడ్డి నల్లగొండ నియోజకవర్గ వెబ్‌సైట్ కాపీరైట్ మరియు సమాచార నిరాకరణ వివరాలు."
        path="/disclaimer"
      />

      <section className="border-b border-border bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={isTe ? 'చట్టపరమైన సమాచారం' : 'Legal & Information Notice'}
            title={isTe ? 'కాపీరైట్ & నిరాకరణ' : 'Copyright & Disclaimer'}
            subtitle={
              isTe
                ? 'వెబ్‌సైట్ కంటెంట్, ఛాయాచిత్రాలు మరియు చారిత్రక అభివృద్ధి సమాచారం గురించిన వివరణ.'
                : 'Copyright terms, media attribution, and informational scope of this public profile website.'
            }
          />
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <article className="rounded border border-border bg-background p-6 sm:p-8 shadow-subtle space-y-4">
            <div className="flex items-center gap-2.5 text-primary">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-serif text-xl font-normal text-ink">
                {isTe ? 'కాపీరైట్ ప్రకటన' : 'Copyright Notice'}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-ink/85 sm:text-base">
              {isTe
                ? `© ${new Date().getFullYear()} కంచర్ల భూపాల్ రెడ్డి (నల్లగొండ అసెంబ్లీ నియోజకవర్గం). ఈ వెబ్‌సైట్‌లోని డిజైన్, కూర్పు మరియు ద్వైభాషా సమాచారం పబ్లిక్ ఇన్ఫర్మేషన్ ప్రొఫైల్ కోసం రూపొందించబడింది. సంబంధిత ఛాయాచిత్రాలు, వీడియో ప్రసారాలు మరియు పబ్లిక్ డాక్యుమెంట్లపై హక్కులు ఆయా మూల సృష్టికర్తలు మరియు మీడియా సంస్థలకు చెందుతాయి.`
                : `© ${new Date().getFullYear()} Kancharla Bhupal Reddy. All rights reserved regarding the compilation, bilingual editorial structure, and presentation of this website. Photographs, broadcast videos, and third-party public documents remain the property of their respective copyright holders and original publishers.`}
            </p>
          </article>

          <article className="rounded border border-border bg-background p-6 sm:p-8 shadow-subtle space-y-4">
            <div className="flex items-center gap-2.5 text-primary">
              <FileText className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-serif text-xl font-normal text-ink">
                {isTe ? 'సమాచార నిరాకరణ' : 'Public Information Disclaimer'}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-ink/85 sm:text-base">
              {isTe
                ? 'ఈ వెబ్‌సైట్‌లోని జీవిత చరిత్ర, నల్లగొండ నియోజకవర్గ సమాచారం మరియు 2018–2023 ప్రగతి నివేదికలోని అభివృద్ధి కార్యక్రమాలు ప్రజల అవగాహన మరియు సమాచార ఆర్కైవ్ కోసం అందించబడ్డాయి. ఇక్కడ ప్రచురించబడిన 2018–2023 పనుల వివరాలు ఆ కాలంలో ప్రచురించబడిన ప్రగతి నివేదిక ఆధారంగా పొందుపరచబడ్డాయి.'
                : 'The biographical details, Nalgonda Constituency profile, and 2018–2023 development works presented on this website are provided strictly for public information and historical reference. Development works reflect the published 2018–2023 Pragathi Nivedika progress report and should not be construed as an official government audit or current administrative status.'}
            </p>
            <p className="text-sm leading-relaxed text-ink/85 sm:text-base">
              {isTe
                ? 'వెబ్‌సైట్‌లో అందించిన బాహ్య సోషల్ మీడియా లింకులు (Instagram, Facebook, X, YouTube) ఆయా ప్లాట్‌ఫారమ్‌ల నిబంధనలకు లోబడి ఉంటాయి.'
                : 'External links to official social media channels and regional broadcasts are provided for convenience; their availability and content are governed by the respective platforms.'}
            </p>
          </article>

          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-primary-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{isTe ? 'హోమ్ పేజీకి వెళ్ళండి' : 'Return to Home'}</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
