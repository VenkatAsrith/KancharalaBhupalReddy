export interface TimelineEvent {
  id: string;
  year: string;
  phaseEn: string;
  phaseTe: string;
  titleEn: string;
  titleTe: string;
  descriptionEn: string;
  descriptionTe: string;
  image: string;
  imageAltEn: string;
  imageAltTe: string;
  imagePosition: 'top' | 'center';
}

export const POLITICAL_TIMELINE: TimelineEvent[] = [
  {
    id: 'early-education',
    year: '1993 – 1996',
    phaseEn: 'Foundation & Education',
    phaseTe: 'విద్య & మూలాలు',
    titleEn: 'Formative Years in Urumadla & Hyderabad',
    titleTe: 'ఉరుమడ్ల & హైదరాబాద్‌లో విద్యాభ్యాసం',
    descriptionEn:
      'Raised in an agricultural family in Urumadla village. Completed schooling at ZPHS Urumadla, Intermediate at Ravi College in Chityala (1993), and pursued B.Com studies at Nizam College, Hyderabad (1993–1996).',
    descriptionTe:
      'ఉరుమడ్ల గ్రామంలో వ్యవసాయ కుటుంబంలో పెరిగి, ZPHS ఉరుమడ్లలో పాఠశాల విద్య, రవి కళాశాల చిట్యాలలో ఇంటర్మీడియట్ (1993) మరియు నిజాం కళాశాల హైదరాబాద్‌లో B.Com (1993–1996) అభ్యసించారు.',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait-960.webp',
    imageAltEn: 'Kancharla Bhupal Reddy portrait',
    imageAltTe: 'కంచర్ల భూపాల్ రెడ్డి చిత్రం',
    imagePosition: 'top',
  },
  {
    id: 'grassroots-entry',
    year: 'Pre-2014',
    phaseEn: 'Grassroots Leadership',
    phaseTe: 'క్షేత్రస్థాయి నాయకత్వం',
    titleEn: 'Local Body Representation (MPTC)',
    titleTe: 'స్థానిక సంస్థల ప్రజా సేవ (MPTC)',
    descriptionEn:
      'Entered public service at the grassroots level, serving as an MPTC member and working closely on rural civic amenities, village roads, and agricultural needs across the region.',
    descriptionTe:
      'స్థానిక సంస్థల స్థాయిలో ప్రజా జీవితాన్ని ప్రారంభించి, ఎంపీటీసీ సభ్యునిగా గ్రామీణ మౌలిక వసతులు మరియు రైతు సమస్యల కోసం పనిచేశారు.',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-cadre-joining-960.webp',
    imageAltEn: 'Kancharla Bhupal Reddy engaging with local leaders and cadre',
    imageAltTe: 'స్థానిక నాయకులతో కంచర్ల భూపాల్ రెడ్డి',
    imagePosition: 'top',
  },
  {
    id: 'election-2014',
    year: '2014',
    phaseEn: 'Constituency Mandate',
    phaseTe: 'నియోజకవర్గ పోటీ',
    titleEn: 'Independent Candidate in Nalgonda Constituency',
    titleTe: '2014లో నల్లగొండ నియోజకవర్గం నుండి స్వతంత్ర పోటీ',
    descriptionEn:
      'Contested the 2014 Telangana Assembly election from Nalgonda as an Independent candidate, earning strong grassroots support with 50,227 votes across the constituency.',
    descriptionTe:
      '2014 తెలంగాణ అసెంబ్లీ ఎన్నికల్లో నల్లగొండ నియోజకవర్గం నుండి స్వతంత్ర అభ్యర్థిగా పోటీ చేసి 50,227 ఓట్లు సాధించి ప్రజల ఆదరాభిమానాలు పొందారు.',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-public-address-960.webp',
    imageAltEn: 'Kancharla Bhupal Reddy addressing citizens in Nalgonda',
    imageAltTe: 'నల్లగొండ ప్రజలను ఉద్దేశించి మాట్లాడుతున్న కంచర్ల భూపాల్ రెడ్డి',
    imagePosition: 'top',
  },
  {
    id: 'joined-trs-2017',
    year: '2017',
    phaseEn: 'BRS / TRS Movement',
    phaseTe: 'బిఆర్ఎస్ / టిఆర్ఎస్ ప్రస్థానం',
    titleEn: 'Joining Telangana Rashtra Samithi (TRS)',
    titleTe: 'తెలంగాణ రాష్ట్ర సమితి (TRS) లో చేరిక',
    descriptionEn:
      'Joined the Telangana Rashtra Samithi (now Bharat Rashtra Samithi — BRS) alongside senior party leadership to accelerate civic, medical, and infrastructure development across Nalgonda Constituency.',
    descriptionTe:
      'నల్లగొండ నియోజకవర్గ సమగ్ర అభివృద్ధి లక్ష్యంతో తెలంగాణ రాష్ట్ర సమితి (ప్రస్తుత బిఆర్ఎస్)లో చేరారు.',
    image: '/images/gallery/kancharla-bhupal-reddy-brs-leadership-nalgonda-640.webp',
    imageAltEn: 'Kancharla Bhupal Reddy with KTR and BRS senior leadership',
    imageAltTe: 'కేటీఆర్ మరియు బిఆర్ఎస్ అగ్రనేతలతో కంచర్ల భూపాల్ రెడ్డి',
    imagePosition: 'top',
  },
  {
    id: 'mla-victory-2018',
    year: 'Dec 2018',
    phaseEn: 'Legislative Mandate',
    phaseTe: 'శాసనసభ విజయం',
    titleEn: 'Elected MLA for Nalgonda Constituency',
    titleTe: 'నల్లగొండ శాసనసభ్యునిగా ఘన విజయం',
    descriptionEn:
      'Elected Member of Legislative Assembly for Nalgonda in December 2018 with 98,792 votes, securing a 23,698-vote majority across Nalgonda town, Thipparthy, Kanagal, and Madgulapally mandals.',
    descriptionTe:
      '2018 డిసెంబర్ అసెంబ్లీ ఎన్నికల్లో నల్లగొండ నుండి 98,792 ఓట్లు సాధించి 23,698 ఓట్ల మెజారిటీతో శాసనసభ్యునిగా ఎన్నికయ్యారు.',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-nalgonda-sabha-960.webp',
    imageAltEn: 'Kancharla Bhupal Reddy with KCR at Nalgonda Praja Ashirwada Sabha',
    imageAltTe: 'నల్లగొండ సభలో కేసీఆర్ గారితో కంచర్ల భూపాల్ రెడ్డి',
    imagePosition: 'top',
  },
  {
    id: 'tenure-works-2018-2023',
    year: '2018 – 2023',
    phaseEn: 'Development Works',
    phaseTe: 'అభివృద్ధి పర్వం',
    titleEn: 'Five Years of Constituency Transformation',
    titleTe: 'ఐదేళ్ల నియోజకవర్గ అభివృద్ధి ప్రస్థానం',
    descriptionEn:
      'Championed major civic and institutional projects across Nalgonda constituency including the Government Medical College, Nalgonda IT Tower, Panagal Tank Bund beautification, arterial roads, underground drainage, and welfare outreach.',
    descriptionTe:
      'ప్రభుత్వ మెడికల్ కళాశాల, నల్లగొండ ఐటీ టవర్, పానగల్ ఉదయ సముద్రం ట్యాంక్ బండ్, రహదారుల విస్తరణ, భూగర్భ డ్రైనేజీ మరియు సంక్షేమ కార్యక్రమాలను నియోజకవర్గంలో అమలు చేశారు.',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-bike-rally-960.webp',
    imageAltEn: 'Nalgonda Constituency public campaign rally with Kancharla Bhupal Reddy',
    imageAltTe: 'నల్లగొండ నియోజకవర్గ భారీ ర్యాలీలో కంచర్ల భూపాల్ రెడ్డి',
    imagePosition: 'center',
  },
  {
    id: 'post-2023-advocacy',
    year: '2023 – Present',
    phaseEn: 'Public Advocacy',
    phaseTe: 'నిరంతర ప్రజా పోరాటం',
    titleEn: 'Standing with Farmers & Citizens in Nalgonda',
    titleTe: 'నల్లగొండ రైతులు & ప్రజల తరపున నిరంతర గళం',
    descriptionEn:
      'Actively inspecting paddy fields in Kanagal Mandal, reviewing Nalgonda Government Hospital services, and holding press briefings for farmers and residents across Nalgonda, Thipparthy, Kanagal, and Madgulapally.',
    descriptionTe:
      'కనగల్ మండలంలో వరి పొలాల పరిశీలన, నల్లగొండ ప్రభుత్వ ఆసుపత్రి సేవలపై సమీక్ష మరియు నియోజకవర్గ ప్రజల సమస్యలపై నిరంతర పోరాటం కొనసాగిస్తున్నారు.',
    image: '/images/gallery/kancharla-bhupal-reddy-kanagal-farmers-nalgonda-640.webp',
    imageAltEn: 'Kancharla Bhupal Reddy inspecting paddy crops with farmers in Kanagal Mandal',
    imageAltTe: 'కనగల్ మండలంలో రైతులతో కలిసి వరి పొలాలను పరిశీలిస్తున్న కంచర్ల భూపాల్ రెడ్డి',
    imagePosition: 'top',
  },
];
