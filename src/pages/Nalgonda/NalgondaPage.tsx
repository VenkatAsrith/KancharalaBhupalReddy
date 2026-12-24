import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Landmark } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { ResponsiveImage } from '../../components/common/ResponsiveImage';
import { SectionHeader } from '../../components/common/SectionHeader';
import { MotionSection } from '../../components/common/MotionSection';
import {
  CONSTITUENCY_HUBS,
  CONSTITUENCY_MANDALS,
  CONSTITUENCY_OVERVIEW,
  CONSTITUENCY_PILLARS,
} from '../../data/nalgonda';

export function NalgondaPage() {
  const { i18n } = useTranslation();
  const isTe = i18n.language === 'te';

  return (
    <>
      <SeoHead
        titleEn="Nalgonda Assembly Constituency (#92) — Mandals, Heritage & Infrastructure"
        titleTe="నల్లగొండ అసెంబ్లీ నియోజకవర్గం (#92) — మండలాలు, వారసత్వం & అభివృద్ధి"
        descriptionEn="Detailed profile of Nalgonda Assembly Constituency (#92) covering Nalgonda, Thipparthy, Kanagal, and Madgulapally mandals, Nalgonda Municipality (48 wards), Panagal Chaya Someswara & Pachala Someswara temples, Udaya Samudram, education, healthcare, and connectivity."
        descriptionTe="నల్లగొండ అసెంబ్లీ నియోజకవర్గం (#92) లోని నల్లగొండ, తిప్పర్తి, కనగల్ మరియు మాడుగులపల్లి మండలాలు, పానగల్ ఛాయా సోమేశ్వర ఆలయం, ఉదయ సముద్రం, విద్య, వైద్యం మరియు మౌలిక వసతుల సమగ్ర సమాచారం."
        keywordsEn="Nalgonda Assembly Constituency 92, Nalgonda Thipparthy Kanagal Madgulapally Mandals, Nalgonda Municipality 48 wards, Panagal Chaya Someswara Temple, Udaya Samudram Nalgonda, Kancharla Bhupal Reddy Nalgonda"
        keywordsTe="నల్లగొండ అసెంబ్లీ నియోజకవర్గం, నల్లగొండ తిప్పర్తి కనగల్ మాడుగులపల్లి మండలాలు, పానగల్ ఛాయా సోమేశ్వర ఆలయం, ఉదయ సముద్రం నల్లగొండ"
        path="/nalgonda"
      />

      {/* Constituency Banner */}
      <section className="bg-[#5f8694] py-12 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={isTe ? 'తెలంగాణ శాసనసభ నియోజకవర్గం #92' : 'Telangana Assembly Constituency #92'}
            title={isTe ? 'నల్లగొండ నియోజకవర్గం' : 'Nalgonda Constituency'}
            subtitle={
              isTe
                ? 'నల్లగొండ పట్టణం (48 వార్డులు), నల్లగొండ, తిప్పర్తి, కనగల్ మరియు మాడుగులపల్లి మండలాల సమగ్ర స్వరూపం.'
                : 'Encompassing Nalgonda Municipality (48 wards) along with Nalgonda, Thipparthy, Kanagal, and Madgulapally mandals.'
            }
            light
          />

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded bg-white/15 px-5 py-4 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                {isTe ? 'నియోజకవర్గ మండలాలు' : 'Constituency Mandals'}
              </p>
              <p className="mt-1 font-serif text-xl sm:text-2xl text-white">
                {CONSTITUENCY_OVERVIEW.mandalCount}{' '}
                <span className="text-sm font-sans font-semibold">
                  ({isTe ? 'నల్లగొండ, తిప్పర్తి, కనగల్, మాడుగులపల్లి' : 'Nalgonda, Thipparthy, Kanagal, Madgulapally'})
                </span>
              </p>
            </div>
            <div className="rounded bg-white/15 px-5 py-4 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                {isTe ? 'పట్టణ స్థానిక సంస్థ' : 'Urban Local Body'}
              </p>
              <p className="mt-1 font-serif text-lg sm:text-xl text-white">
                {isTe ? CONSTITUENCY_OVERVIEW.municipalWardsTe : CONSTITUENCY_OVERVIEW.municipalWards}
              </p>
            </div>
            <div className="rounded bg-white/15 px-5 py-4 backdrop-blur-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                {isTe ? 'లోక్‌సభ పరిధి' : 'Parliamentary Segment'}
              </p>
              <p className="mt-1 font-serif text-lg sm:text-xl text-white">
                {isTe ? CONSTITUENCY_OVERVIEW.parliamentaryTe : CONSTITUENCY_OVERVIEW.parliamentary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Mandals of Nalgonda Constituency */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <SectionHeader
              eyebrow={isTe ? 'నియోజకవర్గ పరిధి' : 'Constituency Geography'}
              title={isTe ? 'నియోజకవర్గంలోని 4 మండలాలు' : 'The Four Mandals of Nalgonda Constituency'}
            />

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {CONSTITUENCY_MANDALS.map((mandal) => (
                <article
                  key={mandal.nameEn}
                  className="rounded border border-border bg-background p-6 shadow-subtle"
                >
                  <div className="flex items-center gap-2 text-primary">
                    <Landmark className="h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {isTe ? mandal.roleTe : mandal.roleEn}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-normal text-ink">
                    {isTe ? mandal.nameTe : mandal.nameEn}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {isTe ? mandal.highlightsTe : mandal.highlightsEn}
                  </p>
                </article>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* Panagal Heritage Visuals (Dedicated to Constituency, separate from Bhupal Reddy's photos) */}
      <section className="border-t border-border bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <SectionHeader
              eyebrow={isTe ? 'పానగల్, నల్లగొండ' : 'Panagal, Nalgonda Constituency'}
              title={isTe ? 'నియోజకవర్గ వారసత్వ సంపద' : 'Constituency Heritage & Culture'}
            />

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {CONSTITUENCY_HUBS.filter((h) => h.image).map((hub) => (
                <article
                  key={hub.id}
                  className="overflow-hidden rounded border border-border bg-white shadow-subtle flex flex-col"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <ResponsiveImage
                      src={hub.image!}
                      srcSet={hub.imageSrcSet}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      alt={isTe ? hub.nameTe : hub.nameEn}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary">
                      {isTe ? hub.typeTe : hub.typeEn}
                    </span>
                    <h3 className="mt-1.5 font-serif text-xl font-normal text-ink">
                      {isTe ? hub.nameTe : hub.nameEn}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {isTe ? hub.descriptionTe : hub.descriptionEn}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>

      {/* Constituency Sectors Overview */}
      <section className="border-t border-border bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeader
                eyebrow={isTe ? 'నియోజకవర్గ స్వరూపం' : 'Constituency Profile'}
                title={
                  isTe
                    ? 'విద్య, వైద్యం, సాగునీరు & పట్టణ ప్రగతి'
                    : 'Education, Healthcare, Irrigation & Urban Growth'
                }
              />
              <Link to="/development" className="ktr-read-more text-primary hover:text-primary-dark">
                <span>{isTe ? '54 అభివృద్ధి పనులు చూడండి' : 'View 54 Constituency Works'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {CONSTITUENCY_PILLARS.map((sec) => (
                <article
                  key={sec.id}
                  className="rounded border border-border bg-background p-6 shadow-subtle"
                >
                  <h3 className="font-serif text-lg font-normal text-ink">
                    {isTe ? sec.titleTe : sec.titleEn}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {isTe ? sec.bodyTe : sec.bodyEn}
                  </p>
                </article>
              ))}
            </div>
          </MotionSection>
        </div>
      </section>
    </>
  );
}
