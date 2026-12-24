import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, GraduationCap, Landmark } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { ResponsiveImage } from '../../components/common/ResponsiveImage';
import { SectionHeader } from '../../components/common/SectionHeader';
import { MotionSection } from '../../components/common/MotionSection';
import { PORTFOLIO_ROLES, PROFILE_FACTS } from '../../data/biography';

export function AboutPage() {
  const { i18n } = useTranslation();
  const isTe = i18n.language === 'te';

  return (
    <>
      <SeoHead
        titleEn="Biography — Kancharla Bhupal Reddy | Former MLA, Nalgonda Constituency"
        titleTe="జీవిత చరిత్ర — కంచర్ల భూపాల్ రెడ్డి | నల్లగొండ నియోజకవర్గం"
        descriptionEn="Verified biography, education (ZPHS Urumadla, Ravi College Chityala, Nizam College Hyderabad B.Com), family, and public responsibilities of Kancharla Bhupal Reddy, Former MLA of Nalgonda Constituency."
        descriptionTe="నల్లగొండ నియోజకవర్గ మాజీ శాసన సభ్యులు కంచర్ల భూపాల్ రెడ్డి జీవిత చరిత్ర, విద్యాభ్యాసం (ZPHS ఉరుమడ్ల, నిజాం కాలేజ్) మరియు ప్రజా సేవా ప్రస్థానం."
        keywordsEn="Kancharla Bhupal Reddy biography, Kancharala Bhupal Reddy life history, Kancharla Bhupal Reddy Urumadla, Kancharla Bhupal Reddy education Nizam College, Nalgonda Former MLA Kancharla Bhupal Reddy"
        keywordsTe="కంచర్ల భూపాల్ రెడ్డి జీవిత చరిత్ర, కంచర్ల భూపాల్ రెడ్డి ఉరుమడ్ల, నల్లగొండ మాజీ ఎమ్మెల్యే జీవిత చరిత్ర"
        image="/images/gallery/kancharla-bhupal-reddy-na-nalgonda-na-badhyatha.jpg"
        path="/about"
      />

      <section className="border-b border-border bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={isTe ? 'నల్లగొండ నియోజకవర్గం' : 'Nalgonda Constituency'}
            title={isTe ? 'జీవిత చరిత్ర' : 'Biography'}
            subtitle={
              isTe
                ? 'కంచర్ల భూపాల్ రెడ్డి — మాజీ శాసన సభ్యులు, నల్లగొండ నియోజకవర్గం (2018–2023)'
                : 'Kancharla Bhupal Reddy — Former Member of Legislative Assembly, Nalgonda Constituency (2018–2023)'
            }
          />
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSection className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="sticky top-24 space-y-6">
                <div className="overflow-hidden rounded bg-background p-2 shadow-card">
                  <div className="aspect-square overflow-hidden rounded">
                    <ResponsiveImage
                      src="/images/gallery/kancharla-bhupal-reddy-na-nalgonda-na-badhyatha-960.webp"
                      fallbackSrc="/images/gallery/kancharla-bhupal-reddy-na-nalgonda-na-badhyatha.jpg"
                      srcSet="/images/gallery/kancharla-bhupal-reddy-na-nalgonda-na-badhyatha-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-na-nalgonda-na-badhyatha-960.webp 960w"
                      sizes="(max-width: 1024px) 100vw, 420px"
                      alt={
                        isTe
                          ? 'కంచర్ల భూపాల్ రెడ్డి — నా నల్లగొండ నా బాధ్యత చిత్రం'
                          : 'Kancharla Bhupal Reddy — Na Nalgonda Na Badhyatha'
                      }
                      className="h-full w-full object-cover object-center"
                      loading="eager"
                    />
                  </div>
                </div>

                <div className="rounded bg-[#5f8694] p-6 text-white">
                  <h2 className="font-serif text-xl font-normal text-white">
                    {isTe ? 'రాజకీయ ప్రస్థానం' : 'Political Journey'}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/90">
                    {isTe
                      ? 'క్షేత్రస్థాయి ఎంపీటీసీ సేవ నుండి 2018–2023 నల్లగొండ శాసనసభ్యునిగా ఎదిగిన ప్రస్థానాన్ని చూడండి.'
                      : 'Explore the chronological milestones from grassroots public service to representing Nalgonda Constituency.'}
                  </p>
                  <Link
                    to="/political-journey"
                    className="ktr-read-more mt-4 text-white hover:text-[#e5f1f6]"
                  >
                    <span>{isTe ? 'పూర్తి ప్రస్థానం చూడండి' : 'Explore Timeline'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="font-serif text-2xl font-normal text-ink">
                  {isTe ? 'వ్యక్తిగత నేపథ్యం' : 'Early Life & Background'}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/85">
                  {isTe
                    ? 'కంచర్ల భూపాల్ రెడ్డి తెలంగాణ రాష్ట్రానికి చెందిన ప్రముఖ భారత రాష్ట్ర సమితి (బిఆర్ఎస్) నాయకులు. నల్లగొండ జిల్లా చిట్యాల సమీపంలోని ఉరుమడ్ల గ్రామంలో వ్యవసాయ కుటుంబంలో కీ.శే. మల్లారెడ్డి మరియు కౌసల్య దంపతులకు జన్మించారు. క్షేత్రస్థాయి ప్రజలతో మమేకమై పనిచేసే తత్వంతో నల్లగొండ నియోజకవర్గ ప్రజల విశ్వాసాన్ని చూరగొన్నారు.'
                    : 'Kancharla Bhupal Reddy is a prominent Telangana leader of the Bharat Rashtra Samithi (BRS) who served as Member of Legislative Assembly for the Nalgonda Constituency from 2018 to 2023. Born into an agricultural family in Urumadla village to late Malla Reddy and Kausalya, he built a reputation for direct grassroots accessibility across urban and rural Nalgonda.'}
                </p>

                <dl className="mt-6 divide-y divide-border rounded border border-border bg-background">
                  {PROFILE_FACTS.map((fact) => (
                    <div key={fact.labelEn} className="px-5 py-4 sm:grid sm:grid-cols-3 sm:gap-4">
                      <dt className="text-xs font-bold uppercase tracking-wider text-muted sm:pt-0.5">
                        {isTe ? fact.labelTe : fact.labelEn}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-ink sm:col-span-2 sm:mt-0">
                        {isTe ? fact.valueTe : fact.valueEn}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded border border-border bg-background p-6">
                <div className="flex items-center gap-2.5 text-primary">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-serif text-xl font-normal text-ink">
                    {isTe ? 'విద్యాభ్యాసం' : 'Education'}
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-ink/85 leading-relaxed">
                  <li>
                    <strong>{isTe ? 'పాఠశాల విద్య:' : 'Schooling:'}</strong>{' '}
                    {isTe ? 'జిల్లా పరిషత్ ఉన్నత పాఠశాల (ZPHS), ఉరుమడ్ల.' : 'Zilla Parishad High School (ZPHS), Urumadla.'}
                  </li>
                  <li>
                    <strong>{isTe ? 'ఇంటర్మీడియట్:' : 'Intermediate:'}</strong>{' '}
                    {isTe ? 'రవి కళాశాల, చిట్యాల (1990–1993).' : 'Ravi College, Chityala (1990–1993).'}
                  </li>
                  <li>
                    <strong>{isTe ? 'కళాశాల విద్య:' : 'Higher Studies:'}</strong>{' '}
                    {isTe ? 'నిజాం కళాశాల, హైదరాబాద్ — B.Com (1993–1996).' : 'Nizam College, Hyderabad — B.Com (1993–1996).'}
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex items-center gap-2.5 text-primary">
                  <Landmark className="h-5 w-5" aria-hidden="true" />
                  <h2 className="font-serif text-xl font-normal text-ink">
                    {isTe ? 'ప్రజా బాధ్యతలు' : 'Public Portfolio'}
                  </h2>
                </div>
                <div className="mt-4 space-y-4">
                  {PORTFOLIO_ROLES.map((item) => (
                    <div
                      key={item.period}
                      className="rounded border-l-4 border-primary bg-background p-5"
                    >
                      <span className="text-xs font-bold uppercase tracking-wider text-primary">
                        {item.period}
                      </span>
                      <h3 className="mt-1 font-sans text-base font-bold text-ink">
                        {isTe ? item.titleTe : item.titleEn}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {isTe ? item.detailsTe : item.detailsEn}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionSection>
        </div>
      </section>
    </>
  );
}
