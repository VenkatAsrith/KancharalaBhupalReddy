export interface ContactPhoneItem {
  id: string;
  raw: string;
  display: string;
  href: string;
  schema: string;
}

export const CONTACT_INFO = {
  officeAddressEn: 'H.No. 6-2-1242/1, New V.T. Colony, Hyderabad Road, Nalgonda Town, Telangana — 508001',
  officeAddressTe: 'ఇంటి నం. 6-2-1242/1, న్యూ వి.టి. కాలనీ, హైదరాబాద్ రోడ్, నల్లగొండ పట్టణం, తెలంగాణ — 508001',
  phones: [
    {
      id: 'primary',
      raw: '7665117799',
      display: '+91 76651 17799',
      href: 'tel:+917665117799',
      schema: '+91-7665117799',
    },
    {
      id: 'office',
      raw: '99593 04307',
      display: '+91 99593 04307',
      href: 'tel:+919959304307',
      schema: '+91-9959304307',
    },
  ] as ContactPhoneItem[],
};

export interface SocialLinkItem {
  id: 'instagram' | 'facebook' | 'twitter' | 'youtube';
  name: string;
  handle: string;
  url: string;
  descriptionEn: string;
  descriptionTe: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@bhupalreddytrs',
    url: 'https://www.instagram.com/bhupalreddytrs/',
    descriptionEn: 'Official Instagram feed featuring constituency visits, events, and public interactions.',
    descriptionTe: 'నియోజకవర్గ పర్యటనలు, కార్యక్రమాలు మరియు ప్రజా సంబంధాల అధికారిక ఇన్‌స్టాగ్రామ్ ఖాతా.',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'KancharlaBhupalReddyOfficial',
    url: 'https://www.facebook.com/KancharlaBhupalReddyOfficial/',
    descriptionEn: 'Official Facebook page with community updates, event photos, and live broadcasts.',
    descriptionTe: 'ప్రజా కార్యక్రమాలు, ఫోటోలు మరియు లైవ్ అప్‌డేట్స్ కోసం అధికారిక ఫేస్‌బుక్ పేజీ.',
  },
  {
    id: 'twitter',
    name: 'X (Twitter)',
    handle: '@BhupalReddyTRS',
    url: 'https://x.com/BhupalReddyTRS',
    descriptionEn: 'Official X (Twitter) handle for public statements, constituency updates, and press notes.',
    descriptionTe: 'ప్రజా ప్రకటనలు, నియోజకవర్గ అప్‌డేట్స్ మరియు పత్రికా స్పందనల కోసం X (ట్విట్టర్) ఖాతా.',
  },
  {
    id: 'youtube',
    name: 'YouTube Media',
    handle: 'Video Archive',
    url: '/videos',
    descriptionEn: 'Interviews, press meets, and public speeches covered across Telangana news networks.',
    descriptionTe: 'వార్తా ఛానెళ్లలో ప్రసారమైన ఇంటర్వ్యూలు, ప్రెస్ మీట్లు మరియు బహిరంగ సభల ప్రసంగాలు.',
  },
];
