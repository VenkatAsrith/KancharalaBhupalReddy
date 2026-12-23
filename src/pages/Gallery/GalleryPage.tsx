import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Expand, ExternalLink, Instagram } from 'lucide-react';
import { SeoHead } from '../../components/common/SeoHead';
import { ResponsiveImage } from '../../components/common/ResponsiveImage';
import { SectionHeader } from '../../components/common/SectionHeader';
import { LightboxModal } from '../../components/gallery/LightboxModal';
import { GALLERY_ITEMS, GalleryCategory } from '../../data/gallery';
import { SOCIAL_LINKS } from '../../data/socials';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Official Portraits',
  'Public Meetings & Rallies',
  'Constituency Outreach',
];

const CATEGORY_TE: Record<GalleryCategory, string> = {
  All: 'అన్నీ',
  'Official Portraits': 'అధికారిక చిత్రాలు',
  'Public Meetings & Rallies': 'బహిరంగ సభలు & ర్యాలీలు',
  'Constituency Outreach': 'నియోజకవర్గ పర్యటనలు',
};

export function GalleryPage() {
  const { i18n } = useTranslation();
  const isTe = i18n.language === 'te';
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const instagram = SOCIAL_LINKS.find((s) => s.id === 'instagram')!;

  const filtered =
    category === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  const gallerySchema = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'Kancharla Bhupal Reddy Photo Gallery — Nalgonda Constituency',
    description:
      'Official portraits, public outreach, rallies, and Nalgonda constituency photographs of Kancharla Bhupal Reddy (Kancharala Bhupal Reddy).',
    associatedMedia: GALLERY_ITEMS.map((item) => ({
      '@type': 'ImageObject',
      contentUrl: `https://kancharlabhupalreddy.in${item.fallbackImage}`,
      thumbnailUrl: `https://kancharlabhupalreddy.in${item.image}`,
      name: item.titleEn,
      caption: item.captionEn,
      representativeOfPage: true,
    })),
  };

  return (
    <>
      <SeoHead
        titleEn="Kancharla Bhupal Reddy Photo Gallery — Nalgonda Constituency"
        titleTe="కంచర్ల భూపాల్ రెడ్డి ఫోటో గ్యాలరీ — నల్లగొండ నియోజకవర్గం"
        descriptionEn={`${GALLERY_ITEMS.length} photographs and official portraits of Kancharla Bhupal Reddy, Former MLA of Nalgonda Constituency, featuring leadership meetings, rallies, farmer visits, and hospital inspections.`}
        descriptionTe="నల్లగొండ నియోజకవర్గ మాజీ ఎమ్మెల్యే కంచర్ల భూపాల్ రెడ్డి అధికారిక చిత్రాలు, రైతు సమావేశాలు మరియు ప్రజా కార్యక్రమాల ఫోటో గ్యాలరీ."
        keywordsEn="Kancharla Bhupal Reddy photos, Kancharala Bhupal Reddy photos, Kancharla Bhupal Reddy images, Kancharla Bhupal Reddy Nalgonda, Bhupal Reddy BRS"
        path="/gallery"
        structuredData={gallerySchema}
      />

      <section className="bg-slatebg py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={isTe ? 'చిత్ర సమాహారం' : 'Kancharla Bhupal Reddy'}
            title={isTe ? 'ఫోటో గ్యాలరీ' : 'Photo Gallery'}
            subtitle={
              isTe
                ? 'కంచర్ల భూపాల్ రెడ్డి అధికారిక చిత్రాలు, రైతు భరోసా పర్యటనలు, బహిరంగ సభలు మరియు ప్రజా కార్యక్రమాలు.'
                : 'Photographs of Kancharla Bhupal Reddy across Nalgonda Constituency, farmer outreach visits, public rallies, and leadership meetings.'
            }
            light
          />

          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  category === cat
                    ? 'bg-primary text-white'
                    : 'border border-white/40 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {isTe ? CATEGORY_TE[cat] : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded border border-border bg-background shadow-subtle flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open image: ${isTe ? item.titleTe : item.titleEn}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#eaeaea] text-left"
                >
                  <ResponsiveImage
                    src={item.image}
                    fallbackSrc={item.fallbackImage}
                    srcSet={item.srcSet}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    alt={isTe ? item.captionTe : item.captionEn}
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      item.objectPosition === 'top' ? 'object-top' : 'object-center'
                    }`}
                  />
                  <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-dark/70 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="p-5">
                  <h2 className="font-sans text-base font-bold text-ink">
                    {isTe ? item.titleTe : item.titleEn}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">
                    {isTe ? item.captionTe : item.captionEn}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-12 rounded border border-border bg-background p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Instagram className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-serif text-lg font-normal text-ink sm:text-xl">
                  {isTe ? 'ఇన్‌స్టాగ్రామ్‌లో మరిన్ని చిత్రాలు' : 'More Photos on Instagram'}
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {isTe
                    ? `కంచర్ల భూపాల్ రెడ్డి (${instagram.handle}) తాజా పర్యటనలు మరియు కార్యక్రమాల ఫోటోలను ఇన్‌స్టాగ్రామ్‌లో చూడండి.`
                    : `Follow ${instagram.handle} on Instagram for daily constituency updates and event albums.`}
                </p>
              </div>
            </div>
            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded bg-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-primary-dark"
            >
              <span>{instagram.handle}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <LightboxModal
        items={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
