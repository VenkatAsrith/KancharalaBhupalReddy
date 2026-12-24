import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const PUB = path.join(ROOT, 'public');
const SITE_URL = 'https://kancharlabhupalreddy.in';

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stripFundsEn(text = '') {
  return text
    .replace(
      /\s*(?:—|-)?\s*(?:at|with|worth|for|of)?\s*₹[\d,.\s]+(?:Crore|Cr|Lakh|Thousand)?(?:\s*\+\s*₹[\d,.\s]+(?:Crore|Cr|Lakh)?)?(?:\s*\([^)]*\))?/gi,
      '',
    )
    .replace(/\bRs\.?\s*[\d,.\s]+(?:Crore|Lakh|Thousand)?/gi, '')
    .replace(/Sanctioned allocations:\s*for/gi, 'Sanctioned allocations for')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([.,;)])/g, '$1')
    .trim();
}

const brochure = JSON.parse(readText('research/brochure-extraction-en.json')).entries;
const galleryRaw = readText('src/data/gallery.ts');
const galleryItems = [...galleryRaw.matchAll(
  /id:\s*'([^']+)'.*?titleEn:\s*'([^']*)'.*?captionEn:\s*\n?\s*'([^']*)'.*?fallbackImage:\s*'([^']+)'/gs,
)].map((m) => ({
  id: m[1],
  title: m[2],
  caption: m[3],
  image: `${SITE_URL}${m[4]}`,
}));

const videosRaw = readText('src/data/videos.ts');
const videoItems = [...videosRaw.matchAll(
  /id:\s*'([^']+)'.*?title:\s*'([^']*)'.*?channel:\s*'([^']*)'.*?category:\s*'([^']*)'.*?url:\s*'([^']*)'/gs,
)].map((m) => ({
  id: m[1],
  title: m[2],
  channel: m[3],
  category: m[4],
  url: m[5],
  thumbnail: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`,
}));

const profileDataset = {
  schemaVersion: '1.0',
  updated: '2026-12-24',
  canonicalUrl: `${SITE_URL}/`,
  representative: {
    fullName: 'Kancharla Bhupal Reddy',
    teluguName: 'కంచర్ల భూపాల్ రెడ్డి',
    alternateSpellings: ['Kancharala Bhupal Reddy', 'Bhupal Reddy Kancharla'],
    office: 'Former Member of Legislative Assembly (MLA), Nalgonda Assembly Constituency (#92)',
    tenure: '2018-2023',
    party: 'Bharat Rashtra Samithi (BRS)',
    nativePlace: 'Urumadla Village, Chityal Mandal, Nalgonda, Telangana',
    parents: 'Late Malla Reddy & Kausalya',
    family: 'Spouse: Ramadevi; Daughter: Srilaxmi',
    education: [
      'Zilla Parishad High School (ZPHS), Urumadla',
      'Ravi College, Chityala (1990-1993)',
      'Nizam College, Hyderabad — B.Com (1993-1996)',
    ],
  },
  contact: {
    officeAddress:
      'H.No. 6-2-1242/1, New V.T. Colony, Hyderabad Road, Nalgonda Town, Telangana — 508001',
    phones: ['+91-7665117799', '+91-9959304307'],
    social: {
      instagram: 'https://www.instagram.com/bhupalreddytrs/',
      facebook: 'https://www.facebook.com/KancharlaBhupalReddyOfficial/',
      x: 'https://x.com/BhupalReddyTRS',
      videos: `${SITE_URL}/videos`,
    },
  },
  constituency: {
    name: 'Nalgonda Assembly Constituency (#92)',
    state: 'Telangana',
    mandals: ['Nalgonda', 'Thipparthy', 'Kanagal', 'Madgulapally'],
    urbanLocalBody: 'Nalgonda Municipality (48 Wards)',
    parliamentarySegment: 'Nalgonda Lok Sabha Constituency',
  },
  governmentOrders: [
    {
      goNumber: 'G.O.Rt.No.244',
      date: '10-08-2022',
      department: 'Planning (VI) Department, Government of Telangana',
      title: 'Special Development Fund — Nalgonda Municipality Works (₹233.82 Crore)',
      pdfUrl: `${SITE_URL}/documents/go-rt-no-244-nalgonda-special-development-fund-2022.pdf`,
    },
    {
      goNumber: 'G.O.Rt.No.762',
      date: '29-09-2023',
      department: 'MA&UD (UBS) Department, Government of Telangana',
      title:
        'AMRUT 2.0 Water Supply & Sewerage Projects — Package II Nalgonda & Khammam PH Divisions (₹1,758.360 Crore)',
      pdfUrl: `${SITE_URL}/documents/go-rt-no-762-amrut-2-0-nalgonda-2023.pdf`,
    },
  ],
  developmentInitiatives: brochure.map((entry) => ({
    title: entry.title,
    category: entry.category,
    location: entry.location,
    status: entry.brochureStatus,
    description: stripFundsEn(entry.englishDescription),
  })),
  gallery: galleryItems,
  videos: videoItems,
  developer: {
    name: 'Venkat Asrith Konam',
    role: 'Full Stack MERN Application Developer & Web Designer',
    linkedin: 'https://www.linkedin.com/in/venkat-asrith-konam-9a7b57284',
    image: `${SITE_URL}/images/developer/venkat-asrith-konam.png`,
  },
};

const profileJsonStr = JSON.stringify(profileDataset, null, 2);
fs.writeFileSync(path.join(PUB, 'profile.json'), profileJsonStr, 'utf8');
fs.writeFileSync(path.join(DIST, 'profile.json'), profileJsonStr, 'utf8');

const baseHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Who is Kancharla Bhupal Reddy?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kancharla Bhupal Reddy is a leader of the Bharat Rashtra Samithi (BRS) who served as Member of Legislative Assembly (MLA) for Nalgonda Assembly Constituency (#92), Telangana from 2018 to 2023.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which mandals belong to Nalgonda Assembly Constituency?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nalgonda Assembly Constituency (#92) comprises Nalgonda, Thipparthy, Kanagal, and Madgulapally mandals along with the 48 wards of Nalgonda Municipality.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can citizens contact Kancharla Bhupal Reddy in Nalgonda?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Local Nalgonda office address: H.No. 6-2-1242/1, New V.T. Colony, Hyderabad Road, Nalgonda Town, Telangana 508001. Phone numbers: 7665117799 and 99593 04307.',
      },
    },
  ],
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Kancharla Bhupal Reddy',
  alternateName: ['కంచర్ల భూపాల్ రెడ్డి', 'Kancharala Bhupal Reddy'],
  url: `${SITE_URL}/`,
  jobTitle: 'Former Member of Legislative Assembly, Nalgonda Constituency (2018–2023)',
  image: `${SITE_URL}/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait.jpg`,
  telephone: ['+91-7665117799', '+91-9959304307'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'H.No. 6-2-1242/1, New V.T. Colony, Hyderabad Road',
    addressLocality: 'Nalgonda',
    addressRegion: 'Telangana',
    postalCode: '508001',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.instagram.com/bhupalreddytrs/',
    'https://www.facebook.com/KancharlaBhupalReddyOfficial/',
    'https://x.com/BhupalReddyTRS',
  ],
};

const routes = [
  {
    file: 'index.html',
    path: '/',
    title: 'Kancharla Bhupal Reddy — Former MLA, Nalgonda Constituency | Telangana',
    description:
      'Official bilingual (English & Telugu) profile of Kancharla Bhupal Reddy (Kancharala Bhupal Reddy), Former MLA of Nalgonda Assembly Constituency (#92), Telangana. Biography, Nalgonda works, G.O. proofs, gallery, videos, and contact details.',
    keywords:
      'Kancharla Bhupal Reddy, Kancharala Bhupal Reddy, Bhupal Reddy Nalgonda, Nalgonda Former MLA, Nalgonda BRS, Nalgonda Constituency 92, కంచర్ల భూపాల్ రెడ్డి, నల్లగొండ మాజీ ఎమ్మెల్యే',
    image: `${SITE_URL}/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait.jpg`,
    schemas: [personSchema, homeFaqSchema],
    noscriptHtml: `
      <main>
        <h1>Kancharla Bhupal Reddy (కంచర్ల భూపాల్ రెడ్డి) — Former MLA, Nalgonda Constituency (#92)</h1>
        <p>Official public representative archive for Kancharla Bhupal Reddy, Former Member of Legislative Assembly (2018–2023) representing Nalgonda, Thipparthy, Kanagal, and Madgulapally mandals and Nalgonda Municipality (48 wards).</p>
        <p>Contact Numbers: 7665117799, 99593 04307 · Office: H.No. 6-2-1242/1, New V.T. Colony, Hyderabad Road, Nalgonda Town, Telangana 508001.</p>
        <nav>
          <a href="/about">Biography</a> | <a href="/political-journey">Political Journey</a> | <a href="/nalgonda">Nalgonda Constituency</a> | <a href="/development">Development & G.O.s</a> | <a href="/gallery">Gallery</a> | <a href="/videos">Videos</a> | <a href="/contact">Contact</a> | <a href="/developer">Developer</a>
        </nav>
      </main>`,
  },
  {
    file: 'about.html',
    path: '/about',
    title: 'Biography — Kancharla Bhupal Reddy | Former MLA, Nalgonda Constituency',
    description:
      'Verified biography, education (ZPHS Urumadla, Ravi College Chityala, Nizam College Hyderabad B.Com), family background, and public portfolio of Kancharla Bhupal Reddy.',
    keywords:
      'Kancharla Bhupal Reddy biography, Kancharala Bhupal Reddy family, Kancharla Bhupal Reddy education Nizam College, Urumadla Chityal Nalgonda, కంచర్ల భూపాల్ రెడ్డి జీవిత చరిత్ర',
    image: `${SITE_URL}/images/gallery/kancharla-bhupal-reddy-na-nalgonda-na-badhyatha.jpg`,
    schemas: [personSchema],
    noscriptHtml: `
      <main>
        <h1>Biography — Kancharla Bhupal Reddy</h1>
        <p>Born in Urumadla Village, Chityal Mandal, Nalgonda to Late Malla Reddy and Kausalya. Educated at ZPHS Urumadla, Ravi College Chityala (1990–1993), and Nizam College Hyderabad (B.Com, 1993–1996). Served as MLA for Nalgonda Constituency from 2018 to 2023.</p>
      </main>`,
  },
  {
    file: 'political-journey.html',
    path: '/political-journey',
    title: 'Political Journey — Kancharla Bhupal Reddy | Nalgonda MLA Timeline',
    description:
      'Chronological political timeline of Kancharla Bhupal Reddy from grassroots MPTC representative to Member of Legislative Assembly for Nalgonda Constituency (2018–2023).',
    keywords:
      'Kancharla Bhupal Reddy political journey, Kancharala Bhupal Reddy timeline, Nalgonda MLA 2018 2023, BRS Nalgonda leadership, కంచర్ల భూపాల్ రెడ్డి రాజకీయ ప్రస్థానం',
    image: `${SITE_URL}/images/gallery/kancharla-bhupal-reddy-ktr-campaign-stage-nalgonda.jpg`,
    schemas: [personSchema],
    noscriptHtml: `
      <main>
        <h1>Political Journey — Kancharla Bhupal Reddy</h1>
        <p>Timeline tracing public leadership from Mandal Parishad grassroots work through serving as MLA of Nalgonda Assembly Constituency (2018–2023) and ongoing public advocacy.</p>
      </main>`,
  },
  {
    file: 'nalgonda.html',
    path: '/nalgonda',
    title: 'Nalgonda Assembly Constituency (#92) — Mandals, Heritage & Infrastructure',
    description:
      'Profile of Nalgonda Assembly Constituency (#92): Nalgonda, Thipparthy, Kanagal, and Madgulapally mandals, 48 Municipal wards, Panagal Chaya & Pachala Someswara temples, Udaya Samudram, IT Hub & Medical College.',
    keywords:
      'Nalgonda Assembly Constituency 92, Nalgonda Thipparthy Kanagal Madgulapally mandals, Panagal Chaya Someswara Temple, Udaya Samudram Nalgonda, Nalgonda Municipality 48 wards',
    image: `${SITE_URL}/images/nalgonda/chaya-someswara-temple.jpg`,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Place',
        name: 'Nalgonda Assembly Constituency (#92)',
        address: { '@type': 'PostalAddress', addressLocality: 'Nalgonda', addressRegion: 'Telangana', addressCountry: 'IN' },
      },
    ],
    noscriptHtml: `
      <main>
        <h1>Nalgonda Assembly Constituency (#92)</h1>
        <p>Comprises Nalgonda, Thipparthy, Kanagal, and Madgulapally mandals and Nalgonda Municipality (48 wards) under Nalgonda Lok Sabha Constituency, Telangana.</p>
      </main>`,
  },
  {
    file: 'development.html',
    path: '/development',
    title: 'Nalgonda Development Works (2018–2023) — Kancharla Bhupal Reddy | Pragathi Nivedika',
    description:
      '54 documented Pragathi Nivedika development & welfare initiatives across Nalgonda Assembly Constituency (Medical College, IT Tower, roads, drainage, irrigation) plus linked official Telangana Government Orders.',
    keywords:
      'Kancharla Bhupal Reddy development works, Kancharala Bhupal Reddy Nalgonda works, Nalgonda Medical College, Nalgonda IT Tower, Pragathi Nivedika, నల్లగొండ ప్రగతి నివేదిక',
    image: `${SITE_URL}/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait.jpg`,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Nalgonda Constituency Development Works (2018–2023)',
        numberOfItems: brochure.length,
        itemListElement: brochure.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.title,
          description: `${stripFundsEn(p.englishDescription)} (${p.location})`,
        })),
      },
    ],
    noscriptHtml: `
      <main>
        <h1>Nalgonda Development Works (2018–2023)</h1>
        <p><a href="${SITE_URL}/government-orders">View Official Telangana Government Orders (G.O.Rt.No.244 &amp; G.O.Rt.No.762)</a></p>
        <ul>${brochure.map((p) => `<li><strong>${escapeHtml(p.title)}</strong> (${escapeHtml(p.location)}): ${escapeHtml(stripFundsEn(p.englishDescription))}</li>`).join('')}</ul>
      </main>`,
  },
  {
    file: 'government-orders.html',
    path: '/government-orders',
    title: 'Government Orders (G.O.s) — G.O.Rt.No.244 & G.O.Rt.No.762 | Kancharla Bhupal Reddy',
    description:
      'Official Telangana Government Orders G.O.Rt.No.244 (10-08-2022, ₹233.82 Cr Nalgonda Municipality Special Development Fund) and G.O.Rt.No.762 (29-09-2023, AMRUT 2.0 Package II Nalgonda & Khammam PH Divisions).',
    keywords:
      'G.O.Rt.No.244 Nalgonda, G.O.Rt.No.762 AMRUT 2.0 Nalgonda, Nalgonda Government Orders GOs, Special Development Fund Nalgonda 233.82 Crore, Kalabharathi Udaya Samudram GO',
    image: `${SITE_URL}/images/documents/go-rt-no-244-page-1.jpg`,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Official Telangana Government Orders — Nalgonda Constituency',
        numberOfItems: 2,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'G.O.Rt.No.244 (10-08-2022) — Special Development Fund Nalgonda Municipality (₹233.82 Crore)',
            url: `${SITE_URL}/documents/go-rt-no-244-nalgonda-special-development-fund-2022.pdf`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'G.O.Rt.No.762 (29-09-2023) — AMRUT 2.0 Water Supply & Sewerage Package II Nalgonda & Khammam PH Divisions (₹1,758.360 Crore)',
            url: `${SITE_URL}/documents/go-rt-no-762-amrut-2-0-nalgonda-2023.pdf`,
          },
        ],
      },
    ],
    noscriptHtml: `
      <main>
        <h1>Official Telangana Government Orders (G.O.s)</h1>
        <ul>
          <li><a href="${SITE_URL}/documents/go-rt-no-244-nalgonda-special-development-fund-2022.pdf">G.O.Rt.No.244 (10-08-2022) — Planning (VI) Dept.: ₹233.82 Crore Special Development Fund for Nalgonda Municipality (Udaya Samudram, Vallabrao Cheruvu, Temples &amp; IT Park approach road ₹139.21 Cr; Kalabharathi ₹90.61 Cr; Helipad &amp; Storm Water drain ₹4.00 Cr)</a></li>
          <li><a href="${SITE_URL}/documents/go-rt-no-762-amrut-2-0-nalgonda-2023.pdf">G.O.Rt.No.762 (29-09-2023) — MA&amp;UD (UBS) Dept.: AMRUT 2.0 Package II Water Supply (26 ULBs) &amp; Sewerage (4 ULBs) under Nalgonda &amp; Khammam PH Divisions (₹1,758.360 Crore; State Order Total ₹5,385.050 Crore)</a></li>
        </ul>
      </main>`,
  },
  {
    file: 'gallery.html',
    path: '/gallery',
    title: 'Kancharla Bhupal Reddy Photo Gallery — Nalgonda Constituency',
    description: `${galleryItems.length} photographs and official portraits of Kancharla Bhupal Reddy across Nalgonda Constituency, public meetings, rallies, hospital visits, and farmer outreach.`,
    keywords:
      'Kancharla Bhupal Reddy photos, Kancharala Bhupal Reddy images, Kancharla Bhupal Reddy Nalgonda photos, Bhupal Reddy BRS gallery, కంచర్ల భూపాల్ రెడ్డి ఫోటోలు',
    image: `${SITE_URL}/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait.jpg`,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'ImageGallery',
        name: 'Kancharla Bhupal Reddy Photo Gallery — Nalgonda Constituency',
        associatedMedia: galleryItems.map((g) => ({
          '@type': 'ImageObject',
          contentUrl: g.image,
          name: g.title,
          caption: g.caption,
        })),
      },
    ],
    noscriptHtml: `
      <main>
        <h1>Kancharla Bhupal Reddy Photo Gallery (${galleryItems.length} Photos)</h1>
        <ul>${galleryItems.map((g) => `<li><strong>${escapeHtml(g.title)}</strong> — ${escapeHtml(g.caption)} (${escapeHtml(g.image)})</li>`).join('')}</ul>
      </main>`,
  },
  {
    file: 'videos.html',
    path: '/videos',
    title: 'Video Archive — Speeches, Interviews & Press Meets | Kancharla Bhupal Reddy',
    description:
      'Interviews, Nalgonda IT Hub coverage, press briefings, and public event speeches featuring Kancharla Bhupal Reddy across regional Telugu news channels.',
    keywords:
      'Kancharla Bhupal Reddy videos, Kancharala Bhupal Reddy speeches, Nalgonda BRS interviews, Kancharla Bhupal Reddy YouTube, కంచర్ల భూపాల్ రెడ్డి వీడియోలు',
    image: `${SITE_URL}/images/gallery/kancharla-bhupal-reddy-nalgonda-public-address.jpg`,
    schemas: [personSchema],
    noscriptHtml: `
      <main>
        <h1>Kancharla Bhupal Reddy Video Archive</h1>
        <ul>${videoItems.map((v) => `<li><a href="${escapeHtml(v.url)}">${escapeHtml(v.title)}</a> — ${escapeHtml(v.channel)} (${escapeHtml(v.category)})</li>`).join('')}</ul>
      </main>`,
  },
  {
    file: 'news.html',
    path: '/news',
    title: 'News & Press Coverage — Kancharla Bhupal Reddy | Nalgonda',
    description:
      'Regional news coverage and public inspections featuring Kancharla Bhupal Reddy in Nalgonda Constituency.',
    keywords:
      'Kancharla Bhupal Reddy news, Nalgonda hospital inspection news, Nalgonda IT Hub news, Telangana Today Nalgonda',
    image: `${SITE_URL}/images/gallery/kancharla-bhupal-reddy-nalgonda-hospital-visit.jpg`,
    schemas: [personSchema],
    noscriptHtml: `<main><h1>News & Media — Kancharla Bhupal Reddy</h1><p>Documented press coverage and public reviews across Nalgonda Constituency.</p></main>`,
  },
  {
    file: 'contact.html',
    path: '/contact',
    title: 'Contact, Phone Numbers & Office Address — Kancharla Bhupal Reddy | Nalgonda',
    description:
      'Direct contact numbers (+91 76651 17799, +91 99593 04307), Nalgonda office address (New V.T. Colony, Hyderabad Road, Nalgonda 508001), and official Instagram, Facebook, X social links.',
    keywords:
      'Kancharla Bhupal Reddy contact number, 7665117799, 99593 04307, Kancharla Bhupal Reddy Nalgonda office address, New VT Colony Nalgonda',
    image: `${SITE_URL}/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait.jpg`,
    schemas: [personSchema],
    noscriptHtml: `
      <main>
        <h1>Contact Kancharla Bhupal Reddy — Nalgonda Constituency</h1>
        <p>Office Address: H.No. 6-2-1242/1, New V.T. Colony, Hyderabad Road, Nalgonda Town, Telangana — 508001</p>
        <p>Phone Numbers: +91 76651 17799 (7665117799), +91 99593 04307 (99593 04307)</p>
      </main>`,
  },
  {
    file: 'disclaimer.html',
    path: '/disclaimer',
    title: 'Copyright & Public Information Disclaimer — Kancharla Bhupal Reddy',
    description:
      'Copyright, editorial attribution, Government Order archive notes, and public information disclaimer for kancharlabhupalreddy.in.',
    keywords: 'Kancharla Bhupal Reddy website disclaimer, copyright public information Nalgonda',
    image: `${SITE_URL}/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait.jpg`,
    schemas: [personSchema],
    noscriptHtml: `<main><h1>Copyright & Public Information Disclaimer</h1><p>Public archive of verified biography, Nalgonda Constituency records, 2018–2023 Pragathi Nivedika, and Government Orders G.O.Rt.No.244 & G.O.Rt.No.762.</p></main>`,
  },
  {
    file: 'developer.html',
    path: '/developer',
    title: 'Developer — Venkat Asrith Konam | Full Stack MERN Application',
    description:
      'Venkat Asrith Konam — Full Stack MERN Application Developer & Web Designer behind the official bilingual website for Kancharla Bhupal Reddy. Connect on LinkedIn.',
    keywords:
      'Venkat Asrith Konam, Venkat Asrith Konam LinkedIn, Full Stack MERN Application Developer, MongoDB Express React Node Developer, Kancharla Bhupal Reddy Website Developer',
    image: `${SITE_URL}/images/developer/venkat-asrith-konam.png`,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Venkat Asrith Konam',
        jobTitle: 'Full Stack MERN Application Developer & Web Designer',
        image: `${SITE_URL}/images/developer/venkat-asrith-konam.png`,
        url: 'https://www.linkedin.com/in/venkat-asrith-konam-9a7b57284',
        sameAs: ['https://www.linkedin.com/in/venkat-asrith-konam-9a7b57284'],
      },
    ],
    noscriptHtml: `
      <main>
        <h1>Developer — Venkat Asrith Konam</h1>
        <p>Full Stack MERN Application Architecture (MongoDB, Express.js, React 18, Node.js), TypeScript, Tailwind CSS & Bilingual Localization Engineering.</p>
        <p>LinkedIn: <a href="https://www.linkedin.com/in/venkat-asrith-konam-9a7b57284">Venkat Asrith Konam</a></p>
      </main>`,
  },
];

for (const route of routes) {
  const canonical = `${SITE_URL}${route.path}`;
  const headInjection = `
    <meta name="keywords" content="${escapeHtml(route.keywords)}" />
    <meta name="author" content="Kancharla Bhupal Reddy" />
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
    <meta name="geo.region" content="IN-TG" />
    <meta name="geo.placename" content="Nalgonda, Telangana" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Kancharla Bhupal Reddy" />
    <meta property="og:title" content="${escapeHtml(route.title)}" />
    <meta property="og:description" content="${escapeHtml(route.description)}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:image" content="${escapeHtml(route.image)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(route.title)}" />
    <meta name="twitter:description" content="${escapeHtml(route.description)}" />
    <meta name="twitter:image" content="${escapeHtml(route.image)}" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    ${route.schemas
      .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
      .join('\n    ')}`;

  let html = baseHtml
    .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(route.title)}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*content="[^"]*"[^>]*\/?>/s,
      `<meta name="description" content="${escapeHtml(route.description)}" />${headInjection}`,
    )
    .replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    <noscript>${route.noscriptHtml}</noscript>`,
    );

  fs.writeFileSync(path.join(DIST, route.file), html, 'utf8');
}

console.log(`postbuild-seo: wrote profile.json and ${routes.length} pre-rendered SEO HTML pages into dist/.`);
