import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { SeoHead } from '../../components/common/SeoHead';
import { SectionHeader } from '../../components/common/SectionHeader';
import { POLITICAL_TIMELINE, TimelineEvent } from '../../data/timeline';

interface ScrollStackCardProps {
  event: TimelineEvent;
  index: number;
  total: number;
}

function ScrollStackCard({ event, index, total }: ScrollStackCardProps) {
  const { i18n } = useTranslation();
  const isTe = i18n.language === 'te';
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start 18%'],
  });

  // Smooth scroll-stack scale & elevation as subsequent cards scroll into view
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.65, 0.95, 1]);

  const stickyTopPx = 74 + Math.min(index, 6) * 8;

  return (
    <div
      id={`milestone-${event.id}`}
      ref={cardRef}
      style={
        prefersReduced
          ? undefined
          : {
              position: 'sticky',
              top: `${stickyTopPx}px`,
              zIndex: index + 1,
            }
      }
      className="scroll-mt-24 pb-6 sm:pb-10"
    >
      <motion.article
        style={prefersReduced ? undefined : { scale, opacity }}
        className="overflow-hidden rounded-lg border border-border bg-white shadow-elevated"
      >
        {/* Top Accent Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-background px-5 py-3 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="rounded bg-primary px-3 py-1 text-xs font-bold tracking-wider text-white">
              {event.year}
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-steel-dark">
              {isTe ? event.phaseTe : event.phaseEn}
            </span>
          </div>
          <span className="font-mono text-xs font-bold text-muted">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        {/* Balanced 50/50 Photo + Content Split */}
        <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
          <div className="md:col-span-5 bg-[#f2f2f2]">
            <div className="aspect-[4/3] h-full w-full overflow-hidden md:aspect-auto md:min-h-[290px]">
              <img
                src={event.image}
                alt={isTe ? event.imageAltTe : event.imageAltEn}
                loading={index === 0 ? 'eager' : 'lazy'}
                className={`h-full w-full object-cover ${
                  event.imagePosition === 'top' ? 'object-top' : 'object-center'
                }`}
              />
            </div>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-7">
            <h2 className="font-serif text-xl font-normal text-ink sm:text-2xl lg:text-3xl leading-snug">
              {isTe ? event.titleTe : event.titleEn}
            </h2>
            <div className="mt-3 h-[2px] w-12 bg-primary" aria-hidden="true" />
            <p className="mt-4 text-sm leading-relaxed text-ink/85 sm:text-base">
              {isTe ? event.descriptionTe : event.descriptionEn}
            </p>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function PoliticalJourneyPage() {
  const { i18n } = useTranslation();
  const isTe = i18n.language === 'te';

  const jumpToMilestone = (id: string) => {
    const el = document.getElementById(`milestone-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SeoHead
        titleEn="Political Journey — Kancharla Bhupal Reddy | Nalgonda MLA Timeline"
        titleTe="రాజకీయ ప్రస్థానం — కంచర్ల భూపాల్ రెడ్డి | నల్లగొండ నియోజకవర్గం"
        descriptionEn="Chronological political journey of Kancharla Bhupal Reddy from grassroots MPTC service to Former MLA of Nalgonda Assembly Constituency (2018–2023) and BRS leadership."
        descriptionTe="క్షేత్రస్థాయి ఎంపీటీసీ సేవ నుండి నల్లగొండ శాసనసభ్యునిగా (2018–2023) మరియు బిఆర్ఎస్ నాయకత్వంలో కంచర్ల భూపాల్ రెడ్డి రాజకీయ ప్రస్థానం."
        keywordsEn="Kancharla Bhupal Reddy political journey, Kancharala Bhupal Reddy MLA timeline, Kancharla Bhupal Reddy BRS Nalgonda, Nalgonda MLA 2018 2023"
        keywordsTe="కంచర్ల భూపాల్ రెడ్డి రాజకీయ ప్రస్థానం, నల్లగొండ బిఆర్ఎస్ నాయకులు, నల్లగొండ ఎమ్మెల్యే 2018 2023"
        path="/political-journey"
      />

      <section className="border-b border-border bg-background py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={isTe ? 'ప్రజా సేవా ప్రస్థానం' : 'Leadership Milestones'}
            title={isTe ? 'రాజకీయ ప్రస్థానం' : 'Political Journey'}
            subtitle={
              isTe
                ? 'క్రిందికి స్క్రోల్ చేస్తూ కంచర్ల భూపాల్ రెడ్డి ప్రజా సేవా ఘట్టాలను క్రమంగా వీక్షించండి.'
                : 'Scroll through the stacked milestone deck tracing Kancharla Bhupal Reddy’s journey in Nalgonda Constituency.'
            }
          />

          {/* Quick Year Jump Pills */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            {POLITICAL_TIMELINE.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => jumpToMilestone(ev.id)}
                className="min-h-[38px] shrink-0 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-bold text-ink transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                {ev.year}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Scroll-Stack Timeline Deck */}
      <section className="bg-[#f2f2f2] py-10 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative space-y-6 sm:space-y-8">
            {POLITICAL_TIMELINE.map((event, idx) => (
              <ScrollStackCard
                key={event.id}
                event={event}
                index={idx}
                total={POLITICAL_TIMELINE.length}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
