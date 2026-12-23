import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

export const SITE_URL = 'https://kancharlabhupalreddy.in';

interface SeoHeadProps {
  titleEn: string;
  titleTe: string;
  descriptionEn: string;
  descriptionTe: string;
  keywordsEn?: string;
  keywordsTe?: string;
  path?: string;
  image?: string;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function SeoHead({
  titleEn,
  titleTe,
  descriptionEn,
  descriptionTe,
  keywordsEn = 'Kancharla Bhupal Reddy, Nalgonda MLA, Nalgonda Constituency, BRS Telangana, Kancharla Bhupal Reddy Nalgonda',
  keywordsTe = 'కంచర్ల భూపాల్ రెడ్డి, నల్లగొండ ఎమ్మెల్యే, నల్లగొండ నియోజకవర్గం, బిఆర్ఎస్ తెలంగాణ',
  path = '/',
  image = '/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait.jpg',
  structuredData,
}: SeoHeadProps) {
  const { i18n } = useTranslation();
  const isTe = i18n.language === 'te';
  const title = isTe ? titleTe : titleEn;
  const description = isTe ? descriptionTe : descriptionEn;
  const keywords = isTe ? keywordsTe : keywordsEn;
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  const absoluteImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  const isNotFound = path === '/404';

  const schemas = Array.isArray(structuredData)
    ? structuredData
    : structuredData
      ? [structuredData]
      : [];

  return (
    <Helmet>
      <html lang={isTe ? 'te' : 'en'} />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Kancharla Bhupal Reddy" />
      <meta name="geo.region" content="IN-TG" />
      <meta name="geo.placename" content="Nalgonda, Telangana" />
      <meta
        name="robots"
        content={
          isNotFound
            ? 'noindex, follow'
            : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
        }
      />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Kancharla Bhupal Reddy" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:locale" content={isTe ? 'te_IN' : 'en_IN'} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />
      {!isNotFound && <link rel="canonical" href={canonicalUrl} />}
      {schemas.map((schema, idx) => (
        <script key={idx} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
