export interface ConstituencyHub {
  id: string;
  nameEn: string;
  nameTe: string;
  typeEn: string;
  typeTe: string;
  descriptionEn: string;
  descriptionTe: string;
  lat: number;
  lng: number;
  image?: string;
  imageSrcSet?: string;
}

export interface ConstituencyMandal {
  nameEn: string;
  nameTe: string;
  roleEn: string;
  roleTe: string;
  highlightsEn: string;
  highlightsTe: string;
}

export interface ConstituencyPillar {
  id: string;
  titleEn: string;
  titleTe: string;
  bodyEn: string;
  bodyTe: string;
}

export const CONSTITUENCY_OVERVIEW = {
  code: '#92',
  parliamentary: 'Nalgonda Lok Sabha',
  parliamentaryTe: 'నల్లగొండ లోక్‌సభ నియోజకవర్గం',
  municipalWards: '48 Wards (Nalgonda Municipality)',
  municipalWardsTe: '48 వార్డులు (నల్లగొండ మున్సిపాలిటీ)',
  mandalCount: 4,
};

export const CONSTITUENCY_MANDALS: ConstituencyMandal[] = [
  {
    nameEn: 'Nalgonda Mandal & Municipality',
    nameTe: 'నల్లగొండ మండలం & మున్సిపాలిటీ',
    roleEn: 'Urban & Administrative Core (48 Municipal Wards)',
    roleTe: 'పట్టణ & పరిపాలనా కేంద్రం (48 వార్డులు)',
    highlightsEn:
      'Encompasses Nalgonda town, Clock Tower Center, Panagal, Cherlapally, Gollaguda, SLBC, Collectorate, IT Tower, Mahatma Gandhi University, NG College, and surrounding gram panchayats.',
    highlightsTe:
      'నల్లగొండ పట్టణం, గడియారం సెంటర్, పానగల్, చర్లపల్లి, గొల్లగూడ, SLBC, కలెక్టరేట్, ఐటీ టవర్, MGU, NG కళాశాల మరియు పరిసర గ్రామ పంచాయతీలు ఇందులో ఉన్నాయి.',
  },
  {
    nameEn: 'Thipparthy Mandal',
    nameTe: 'తిప్పర్తి మండలం',
    roleEn: 'Eastern Rural & Agricultural Belt',
    roleTe: 'తూర్పు గ్రామీణ & వ్యవసాయ ప్రాంతం',
    highlightsEn:
      'Major paddy-growing and canal-fed rural mandal situated along the Nalgonda–Miryalaguda corridor with strong rural road and Gram Panchayat connectivity.',
    highlightsTe:
      'నల్లగొండ–మిర్యాలగూడ మార్గంలో విస్తరించి ఉన్న ప్రముఖ వరి సాగు మరియు గ్రామీణ వ్యవసాయ మండలం.',
  },
  {
    nameEn: 'Kanagal Mandal',
    nameTe: 'కనగల్ మండలం',
    roleEn: 'Southern Rural & Tank-Irrigated Belt',
    roleTe: 'దక్షిణ గ్రామీణ & చెరువు ఆయకట్టు ప్రాంతం',
    highlightsEn:
      'Rural mandal known for minor irrigation tanks, sweet lime (bathai) orchards, paddy cultivation, and village road development.',
    highlightsTe:
      'చెరువు ఆయకట్టు, బత్తాయి తోటలు, వరి సాగు మరియు గ్రామ రహదారులతో అభివృద్ధి చెందుతున్న గ్రామీణ మండలం.',
  },
  {
    nameEn: 'Madgulapally Mandal',
    nameTe: 'మాడుగులపల్లి మండలం',
    roleEn: 'Southeastern Canal-Command Mandal',
    roleTe: 'ఆగ్నేయ కాలువ ఆయకట్టు మండలం',
    highlightsEn:
      'Agricultural mandal supported by Nagarjuna Sagar Left Canal distributaries and rural infrastructure works connecting villages to Nalgonda and Miryalaguda.',
    highlightsTe:
      'నాగార్జున సాగర్ ఎడమ కాలువ ఉపకాలువల ఆయకట్టుతో వరి మరియు వాణిజ్య పంటలు సాగయ్యే ప్రధాన వ్యవసాయ మండలం.',
  },
];

export const CONSTITUENCY_PILLARS: ConstituencyPillar[] = [
  {
    id: 'heritage',
    titleEn: 'Historic Roots & Panagal Heritage',
    titleTe: 'చారిత్రక వారసత్వం & పానగల్ ఆలయాలు',
    bodyEn:
      'Historically known as Neelagiri and later Nalla-Konda ("Black Hill"), the constituency preserves 11th–12th century Kunduru Chola and Kakatiya architecture at Panagal—including the Chaya Someswara Swamy Temple, Pachala Someswara Temple, and the Panagal Heritage Museum.',
    bodyTe:
      'ప్రాచీన కాలంలో నీలగిరిగా ప్రసిద్ధి చెందిన నల్లగొండలో పానగల్ వద్ద 11–12వ శతాబ్దపు కుందూరు చోళ మరియు కాకతీయ శిల్పకళా సంపదైన ఛాయా సోమేశ్వర స్వామి ఆలయం, పచ్చల సోమేశ్వర ఆలయం మరియు పానగల్ మ్యూజియం ఉన్నాయి.',
  },
  {
    id: 'education-health',
    titleEn: 'Education & Healthcare Hub',
    titleTe: 'విద్య & వైద్య సదుపాయాలు',
    bodyEn:
      'Nalgonda constituency serves students and patients from across the region through Mahatma Gandhi University, Nagarjuna Government College (NG College), the Government Medical College near SLBC, Government Polytechnic College, and upgraded government schools.',
    bodyTe:
      'మహాత్మా గాంధీ విశ్వవిద్యాలయం (MGU), నాగార్జున ప్రభుత్వ కళాశాల (NG College), SLBC వద్ద ప్రభుత్వ మెడికల్ కళాశాల, పాలిటెక్నిక్ కళాశాల మరియు "మన ఊరు–మన బడి" పాఠశాలలు నియోజకవర్గ విద్యా, వైద్య ప్రగతికి నిదర్శనాలు.',
  },
  {
    id: 'irrigation-agri',
    titleEn: 'Irrigation, Water Tanks & Agriculture',
    titleTe: 'సాగునీరు, చెరువులు & వ్యవసాయం',
    bodyEn:
      'Paddy, cotton, and sweet lime sustain the rural economy across Thipparthy, Kanagal, Madgulapally, and Nalgonda mandals, supported by Udaya Samudram (Panagal), Vallabharao Cheruvu, SLBC / AMRP canals, and Rythu Bazaars.',
    bodyTe:
      'ఉదయ సముద్రం (పానగల్), వల్లభరావు చెరువు, SLBC/AMRP కాలువలు మరియు సాగునీటి చెరువుల ఆధారంగా తిప్పర్తి, కనగల్, మాడుగులపల్లి మరియు నల్లగొండ మండలాల్లో వరి, పత్తి మరియు బత్తాయి పంటలు సమృద్ధిగా సాగవుతున్నాయి.',
  },
  {
    id: 'urban-it',
    titleEn: 'Urban Modernization & IT Tower',
    titleTe: 'పట్టణ ఆధునికీకరణ & ఐటీ టవర్',
    bodyEn:
      'Nalgonda town features the 6-lane Collectorate–Clock Tower corridor, Marriguda and Munugode bypass links, bronze statues at major junctions, Nilagiri Urban Oxygen Park at Cherlapally, indoor/outdoor sports stadiums, and the G+5 Nalgonda IT Tower.',
    bodyTe:
      'నల్లగొండ పట్టణంలో 6 లేన్ల కలెక్టరేట్–గడియారం రహదారి, మర్రిగూడ–మునుగోడు బైపాస్ రోడ్లు, జంక్షన్ల సుందరీకరణ, చర్లపల్లి నీలగిరి అర్బన్ ఆక్సిజన్ పార్క్, క్రీడా మైదానాలు మరియు G+5 నల్లగొండ ఐటీ టవర్ ప్రధాన పట్టణ మైలురాళ్లు.',
  },
  {
    id: 'connectivity',
    titleEn: 'Roads & Rail Connectivity',
    titleTe: 'రహదారుల & రైల్వే అనుసంధానం',
    bodyEn:
      'Well connected to Hyderabad and Vijayawada via the Narketpally–Addanki highway corridor, NH-65 access at Narketpally/Chityal, Nalgonda Railway Station on the Bibinagar–Nadikudi broad-gauge line, and upgraded village BT & CC roads.',
    bodyTe:
      'నార్కట్‌పల్లి–అద్దంకి హైవే, NH-65 మార్గం, నల్లగొండ రైల్వే స్టేషన్ మరియు నియోజకవర్గంలోని అన్ని గ్రామాలను అనుసంధానించే CC మరియు BT రహదారులతో బలమైన రవాణా వ్యవస్థ ఉంది.',
  },
  {
    id: 'civic-institutions',
    titleEn: 'Public Institutions & Civic Spaces',
    titleTe: 'ప్రభుత్వ సంస్థలు & పౌర సదుపాయాలు',
    bodyEn:
      'Key civic landmarks include the Integrated District Collectorate Complex, R&B Guest House & District Office, Integrated Veg/Non-Veg Market Complex, Clock Tower Center, Vaikunthadhamams, and open-air gyms across town.',
    bodyTe:
      'సమీకృత కలెక్టరేట్ భవనం, R&B అతిథి గృహం, సమీకృత మార్కెట్ సముదాయం, గడియారం సెంటర్, వైకుంఠధామాలు మరియు 60 ఓపెన్ జిమ్‌లు పట్టణ ప్రజలకు అందుబాటులో ఉన్నాయి.',
  },
];

export const CONSTITUENCY_HUBS: ConstituencyHub[] = [
  {
    id: 'nalgonda-town',
    nameEn: 'Nalgonda Town & Clock Tower Center',
    nameTe: 'నల్లగొండ పట్టణం & గడియారం సెంటర్',
    typeEn: 'Constituency Headquarters',
    typeTe: 'నియోజకవర్గ ప్రధాన కేంద్రం',
    descriptionEn:
      'Commercial and administrative heart of Nalgonda Assembly Constituency, linking the 48 municipal wards, Collectorate, and main arterial roads.',
    descriptionTe:
      '48 మున్సిపల్ వార్డులు, కలెక్టరేట్ మరియు ప్రధాన రహదారులను కలిపే నల్లగొండ నియోజకవర్గ కేంద్ర బిందువు.',
    lat: 17.0575,
    lng: 79.2684,
  },
  {
    id: 'panagal-temple',
    nameEn: 'Panagal Heritage & Chaya Someswara Temple',
    nameTe: 'పానగల్ వారసత్వం & ఛాయా సోమేశ్వర ఆలయం',
    typeEn: 'Heritage & Culture (Nalgonda)',
    typeTe: 'చారిత్రక వారసత్వం (నల్లగొండ)',
    descriptionEn:
      '12th-century Kunduru Chola trikutalaya temple complex inside Nalgonda Mandal, celebrated for the constant pillar shadow on the sanctum Shiva Lingam.',
    descriptionTe:
      'నల్లగొండ మండలం పానగల్‌లో ఉన్న 12వ శతాబ్దపు ప్రాచీన ఛాయా సోమేశ్వర మరియు పచ్చల సోమేశ్వర ఆలయ సముదాయం.',
    lat: 17.0725,
    lng: 79.2892,
    image: '/images/nalgonda/chaya-someswara-temple-960.webp',
    imageSrcSet:
      '/images/nalgonda/chaya-someswara-temple-480.webp 480w, /images/nalgonda/chaya-someswara-temple-960.webp 960w, /images/nalgonda/chaya-someswara-temple-1600.webp 1600w',
  },
  {
    id: 'udaya-samudram',
    nameEn: 'Udaya Samudram (Panagal) & Tank Bund',
    nameTe: 'ఉదయ సముద్రం (పానగల్) ట్యాంక్ బండ్',
    typeEn: 'Irrigation & Civic Parkland',
    typeTe: 'సాగునీరు & ట్యాంక్ బండ్',
    descriptionEn:
      'Vital balancing reservoir and waterfront landmark on the edge of Nalgonda town serving irrigation and urban recreation.',
    descriptionTe:
      'నల్లగొండ పట్టణ సమీపంలో సాగునీరు మరియు ప్రజల విశ్రాంతికి ప్రధాన కేంద్రంగా ఉన్న ఉదయ సముద్రం రిజర్వాయర్.',
    lat: 17.0785,
    lng: 79.28,
    image: '/images/nalgonda/panagal-temple-complex-960.webp',
    imageSrcSet:
      '/images/nalgonda/panagal-temple-complex-480.webp 480w, /images/nalgonda/panagal-temple-complex-960.webp 960w, /images/nalgonda/panagal-temple-complex-1600.webp 1600w',
  },
  {
    id: 'it-hub-medical',
    nameEn: 'Nalgonda IT Tower & Govt. Medical College (SLBC)',
    nameTe: 'నల్లగొండ ఐటీ టవర్ & ప్రభుత్వ మెడికల్ కళాశాల',
    typeEn: 'Education, Tech & Healthcare',
    typeTe: 'విద్య, ఐటీ & వైద్య రంగం',
    descriptionEn:
      'Flagship institutional hub in Nalgonda combining the G+5 IT Tower near Polytechnic College and the Government Medical College near SLBC.',
    descriptionTe:
      'పాలిటెక్నిక్ కళాశాల వద్ద ఐటీ టవర్ మరియు SLBC వద్ద ప్రభుత్వ మెడికల్ కళాశాల కలిగిన ఆధునిక సంస్థాగత ప్రాంతం.',
    lat: 17.0432,
    lng: 79.2545,
  },
  {
    id: 'thipparthy',
    nameEn: 'Thipparthy Mandal',
    nameTe: 'తిప్పర్తి మండలం',
    typeEn: 'Constituency Mandal',
    typeTe: 'నియోజకవర్గ మండలం',
    descriptionEn:
      'Agricultural and rural gram panchayat mandal forming the eastern wing of Nalgonda Assembly Constituency.',
    descriptionTe:
      'నల్లగొండ నియోజకవర్గ తూర్పు భాగంలోని ప్రముఖ వ్యవసాయ మరియు గ్రామీణ మండలం.',
    lat: 17.0158,
    lng: 79.409,
  },
  {
    id: 'kanagal',
    nameEn: 'Kanagal Mandal',
    nameTe: 'కనగల్ మండలం',
    typeEn: 'Constituency Mandal',
    typeTe: 'నియోజకవర్గ మండలం',
    descriptionEn:
      'Southern mandal of Nalgonda Constituency anchored by village tank irrigation, horticulture, and rural roads.',
    descriptionTe:
      'నల్లగొండ నియోజకవర్గ దక్షిణ భాగంలో చెరువు ఆయకట్టు మరియు ఉద్యానవన పంటలతో కూడిన మండలం.',
    lat: 16.9554,
    lng: 79.2189,
  },
  {
    id: 'madgulapally',
    nameEn: 'Madgulapally Mandal',
    nameTe: 'మాడుగులపల్లి మండలం',
    typeEn: 'Constituency Mandal',
    typeTe: 'నియోజకవర్గ మండలం',
    descriptionEn:
      'Southeastern mandal of Nalgonda Constituency supported by canal irrigation and rural development infrastructure.',
    descriptionTe:
      'నల్లగొండ నియోజకవర్గ ఆగ్నేయ భాగంలో కాలువ సాగునీటి ఆధారిత వ్యవసాయ మండలం.',
    lat: 16.8665,
    lng: 79.4395,
  },
];
