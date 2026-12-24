import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ExternalLink, Play } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { SectionHeader } from '../../components/common/SectionHeader';
import {
  VERIFIED_VIDEOS,
  VIDEO_CATEGORIES,
  VIDEO_CATEGORY_TE,
  VideoCategory,
} from '../../data/videos';

export function VideosPage() {
  const { i18n } = useTranslation();
  const isTe = i18n.language === 'te';

  const [category, setCategory] = useState<VideoCategory>('All');
  const [activeVideoIds, setActiveVideoIds] = useState<Set<string>>(new Set());

  const filtered =
    category === 'All'
      ? VERIFIED_VIDEOS
      : VERIFIED_VIDEOS.filter((v) => v.category === category);

  const loadEmbed = (id: string) => {
    setActiveVideoIds((prev) => new Set(prev).add(id));
  };

  return (
    <>
      <SeoHead
        titleEn="Video Archive — Speeches, Interviews & Press Meets | Kancharla Bhupal Reddy"
        titleTe="వీడియో మాలిక — ప్రసంగాలు, ఇంటర్వ్యూలు & ప్రెస్ మీట్లు | కంచర్ల భూపాల్ రెడ్డి"
        descriptionEn="Watch interviews, Nalgonda IT Hub coverage, press meets, public event speeches, and constituency videos featuring Kancharla Bhupal Reddy."
        descriptionTe="కంచర్ల భూపాల్ రెడ్డి ఇంటర్వ్యూలు, ప్రెస్ మీట్లు, ప్రసంగాలు మరియు నల్లగొండ కార్యక్రమాల వీడియో సమాహారం."
        keywordsEn="Kancharla Bhupal Reddy videos, Kancharala Bhupal Reddy speeches interviews, Nalgonda BRS press meet videos, Kancharla Bhupal Reddy YouTube"
        keywordsTe="కంచర్ల భూపాల్ రెడ్డి వీడియోలు, కంచర్ల భూపాల్ రెడ్డి ప్రసంగాలు, నల్లగొండ బిఆర్ఎస్ వీడియోలు"
        path="/videos"
      />

      <section className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={isTe ? 'దృశ్య మాధ్యమం' : 'Broadcast & Public Video Archive'}
            title={isTe ? 'వీడియో మాలిక' : 'Videos & Speeches'}
            subtitle={
              isTe
                ? 'వార్తా ఛానెళ్లలో ప్రసారమైన ఇంటర్వ్యూలు, ప్రెస్ మీట్లు మరియు సభలు. ప్లే బటన్ నొక్కిన తర్వాతే వీడియో లోడ్ అవుతుంది.'
                : 'Verified regional news broadcasts, interviews, and public addresses. Lightweight thumbnails load first; video players load only upon your click.'
            }
          />

          <div className="mt-8 flex flex-wrap gap-2">
            {VIDEO_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  category === cat
                    ? 'bg-primary text-white'
                    : 'border border-border bg-background text-ink hover:border-primary/40'
                }`}
              >
                {isTe ? VIDEO_CATEGORY_TE[cat] : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((video) => {
              const isPlaying = activeVideoIds.has(video.id);
              return (
                <article
                  key={video.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-subtle"
                >
                  <div className="relative aspect-video w-full bg-dark">
                    {isPlaying ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => loadEmbed(video.id)}
                        aria-label={`Play video: ${video.title}`}
                        className="group relative h-full w-full overflow-hidden text-left"
                      >
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-dark/35 transition-colors group-hover:bg-dark/20" />
                        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-elevated transition-transform group-hover:scale-110">
                          <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="inline-block rounded bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                        {isTe ? VIDEO_CATEGORY_TE[video.category] : video.category}
                      </span>
                      <h2 className="mt-2.5 text-base font-bold text-ink leading-snug">
                        {video.title}
                      </h2>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs text-muted">
                      <span className="font-semibold">{video.channel}</span>
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
                      >
                        <span>YouTube</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
