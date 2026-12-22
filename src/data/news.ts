export type NewsCategory =
  | 'All'
  | 'Public Advocacy'
  | 'Constituency Events'
  | 'Development';

export interface NewsArticle {
  id: string;
  titleEn: string;
  titleTe: string;
  date: string;
  dateLabelEn: string;
  dateLabelTe: string;
  publisher: string;
  category: Exclude<NewsCategory, 'All'>;
  summaryEn: string;
  summaryTe: string;
  url: string;
  image: string;
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  'All',
  'Public Advocacy',
  'Development',
];

export const NEWS_CATEGORY_TE: Record<NewsCategory, string> = {
  All: 'అన్నీ',
  'Public Advocacy': 'ప్రజా సమస్యలు',
  'Constituency Events': 'నియోజకవర్గ కార్యక్రమాలు',
  Development: 'అభివృద్ధి',
};

export const VERIFIED_NEWS: NewsArticle[] = [
  {
    id: 'nalgonda-hospital-services',
    titleEn: 'Former MLA inspects services at Nalgonda Government Hospital',
    titleTe: 'నల్లగొండ ప్రభుత్వ ఆసుపత్రిలో సేవలపై కంచర్ల భూపాల్ రెడ్డి సమీక్ష',
    date: '2026-11-07',
    dateLabelEn: '7th Nov, 2026',
    dateLabelTe: 'నవంబర్ 7, 2026',
    publisher: 'Telangana Today',
    category: 'Public Advocacy',
    summaryEn:
      'Former MLA Kancharla Bhupal Reddy inspected the Nalgonda Government General Hospital and raised concerns over patient facilities and diagnostic services.',
    summaryTe:
      'నల్లగొండ ప్రభుత్వ జనరల్ ఆసుపత్రిని సందర్శించిన కంచర్ల భూపాల్ రెడ్డి, రోగుల సదుపాయాలు మరియు వైద్య సేవలపై సమీక్షించారు.',
    url: 'https://telanganatoday.com/brs-slams-congress-over-poor-services-at-nalgonda-government-hospital',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-hospital-visit-480.webp',
  },
  {
    id: 'nalgonda-it-hub-coverage',
    titleEn: 'Nalgonda IT Hub Inspection & Inauguration with Minister KTR',
    titleTe: 'నల్లగొండ ఐటీ హబ్ పరిశీలన & ప్రారంభోత్సవం',
    date: '2023-10-02',
    dateLabelEn: '2nd Oct, 2023',
    dateLabelTe: 'అక్టోబర్ 2, 2023',
    publisher: 'T News Telugu',
    category: 'Development',
    summaryEn:
      'Kancharla Bhupal Reddy spoke on local technology employment and infrastructure milestones during the Nalgonda IT Tower inauguration alongside Minister K.T. Rama Rao.',
    summaryTe:
      'మంత్రి కేటీఆర్ చేతుల మీదుగా ప్రారంభమైన నల్లగొండ ఐటీ టవర్ విశేషాలపై కంచర్ల భూపాల్ రెడ్డి ప్రత్యేక ఇంటర్వ్యూ.',
    url: 'https://www.youtube.com/watch?v=EllmDkiqfg8',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-medical-college-it-hub-480.webp',
  },
];
