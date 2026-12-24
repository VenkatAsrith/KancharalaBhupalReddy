export interface GoWorkRow {
  slNo: string;
  workEn: string;
  workTe: string;
  amount: string;
}

export interface GoPageImage {
  pageNumber: number;
  src: string;
  fallbackSrc: string;
  srcSet: string;
}

export interface GovernmentOrder {
  id: string;
  goNumber: string;
  date: string;
  departmentEn: string;
  departmentTe: string;
  titleEn: string;
  titleTe: string;
  sanctionBadgeEn: string;
  sanctionBadgeTe: string;
  summaryEn: string;
  summaryTe: string;
  signatory: string;
  pdfUrl: string;
  pdfFilename: string;
  pages: GoPageImage[];
  rows: GoWorkRow[];
  totalLabelEn: string;
  totalLabelTe: string;
  totalAmount: string;
}

export const GOVERNMENT_ORDERS: GovernmentOrder[] = [
  {
    id: 'go-rt-244-2022',
    goNumber: 'G.O.Rt.No.244',
    date: '10-08-2022',
    departmentEn: 'Planning (VI) Department · Government of Telangana',
    departmentTe: 'ప్రణాళిక (VI) శాఖ · తెలంగాణ ప్రభుత్వం',
    titleEn: 'Special Development Fund — Nalgonda Municipality Works',
    titleTe: 'ప్రత్యేక అభివృద్ధి నిధి — నల్లగొండ మున్సిపాలిటీ అభివృద్ధి పనులు',
    sanctionBadgeEn: 'Administrative Sanction: ₹233.82 Crore',
    sanctionBadgeTe: 'పరిపాలనా అనుమతి: ₹233.82 కోట్లు',
    summaryEn:
      'Administrative sanction of ₹233.82 Crore under the Special Development Fund (2022–23) following Nalgonda District Collector proposal (Lr.No.E1/325/2022-MCN, Dt.07.07.2022) and CMO Note (Dt.09.07.2022) for Udaya Samudram, Vallabrao Cheruvu, Kalabharathi, temple approach roads, helipad, and storm water drains.',
    summaryTe:
      'నల్లగొండ జిల్లా కలెక్టర్ ప్రతిపాదన (07-07-2022) మరియు సీఎంఓ నోట్ (09-07-2022) ఆధారంగా నల్లగొండ మున్సిపాలిటీలో ఉదయ సముద్రం, వల్లభరావు చెరువు, ఆలయ అభివృద్ధి, కళాభారతి నిర్మాణం, హెలిప్యాడ్ & స్టార్మ్ వాటర్ డ్రైన్ పనుల కోసం ₹233.82 కోట్లతో జారీ అయిన ప్రభుత్వ ఉత్తర్వు.',
    signatory: 'K. Ramakrishna Rao, Special Chief Secretary to Government (FAC)',
    pdfUrl: '/documents/go-rt-no-244-nalgonda-special-development-fund-2022.pdf',
    pdfFilename: 'G.O.Rt.No.244-Nalgonda-Special-Development-Fund-10-08-2022.pdf',
    pages: [
      {
        pageNumber: 1,
        src: '/images/documents/go-rt-no-244-page-1-960.webp',
        fallbackSrc: '/images/documents/go-rt-no-244-page-1.jpg',
        srcSet:
          '/images/documents/go-rt-no-244-page-1-480.webp 480w, /images/documents/go-rt-no-244-page-1-960.webp 960w',
      },
    ],
    rows: [
      {
        slNo: '1',
        workEn:
          'Development of Udaya Samudram, Vallabrao Cheruvu along with Chaya Someswara Temple, Pachhala Someswara Temple & Lord Balaji Temple including approach road from proposed IT Park to Udaya Samudram',
        workTe:
          'ఉదయ సముద్రం, వల్లభరావు చెరువు, ఛాయా సోమేశ్వర ఆలయం, పచ్చల సోమేశ్వర ఆలయం & బాలాజీ ఆలయ అభివృద్ధి మరియు ప్రతిపాదిత ఐటీ పార్క్ నుండి ఉదయ సముద్రం వరకు అప్రోచ్ రోడ్డు',
        amount: '₹139.21 Cr',
      },
      {
        slNo: '2',
        workEn: 'Construction of Kalabharathi',
        workTe: 'నల్లగొండ కళాభారతి నిర్మాణం',
        amount: '₹90.61 Cr',
      },
      {
        slNo: '3',
        workEn: 'Construction of Helipad and Storm Water drain',
        workTe: 'హెలిప్యాడ్ మరియు స్టార్మ్ వాటర్ డ్రైన్ నిర్మాణం',
        amount: '₹4.00 Cr',
      },
    ],
    totalLabelEn: 'Total Sanctioned Estimate (Nalgonda Municipality)',
    totalLabelTe: 'మొత్తం మంజూరు అంచనా వ్యయం (నల్లగొండ మున్సిపాలిటీ)',
    totalAmount: '₹233.82 Crore',
  },
  {
    id: 'go-rt-762-2023',
    goNumber: 'G.O.Rt.No.762',
    date: '29-09-2023',
    departmentEn: 'MA&UD (UBS) Department · Government of Telangana',
    departmentTe: 'పురపాలక & పట్టణాభివృద్ధి (UBS) శాఖ · తెలంగాణ ప్రభుత్వం',
    titleEn: 'AMRUT 2.0 — Water Supply & Sewerage Projects (Package II: Nalgonda & Khammam PH Divisions)',
    titleTe: 'అమృత్ 2.0 — తాగునీరు & మురుగునీటి పథకాలు (ప్యాకేజీ II: నల్లగొండ & ఖమ్మం PH డివిజన్లు)',
    sanctionBadgeEn: 'Package II: ₹1,758.36 Cr (State Order Total: ₹5,385.05 Cr)',
    sanctionBadgeTe: 'ప్యాకేజీ II: ₹1,758.36 కోట్లు (మొత్తం ఉత్తర్వు: ₹5,385.05 కోట్లు)',
    summaryEn:
      'Statewide AMRUT 2.0 administrative sanction (₹5,385.05 Crore across 3 packages covering 98 water supply & 9 sewerage projects), placing 26 ULB water supply and 4 ULB sewerage projects under Nalgonda & Khammam PH Divisions in Package II (₹1,758.360 Crore including O&M and LA) under SE (PH), TUFIDC, Nalgonda.',
    summaryTe:
      'అమృత్ 2.0 కింద రాష్ట్రవ్యాప్తంగా 3 ప్యాకేజీలలో (₹5,385.05 కోట్లు) నల్లగొండ మరియు ఖమ్మం PH డివిజన్ల పరిధిలోని 26 పట్టణ స్థానిక సంస్థల తాగునీటి ప్రాజెక్టులు, 4 మురుగునీటి ప్రాజెక్టులను ప్యాకేజీ II (₹1,758.360 కోట్లు) కింద SE (PH), TUFIDC, నల్లగొండ పర్యవేక్షణలో మంజూరు చేసిన ప్రభుత్వ ఉత్తర్వు.',
    signatory: 'Arvind Kumar, Special Chief Secretary to Government',
    pdfUrl: '/documents/go-rt-no-762-amrut-2-0-nalgonda-2023.pdf',
    pdfFilename: 'G.O.Rt.No.762-AMRUT-2.0-Nalgonda-Package-II-29-09-2023.pdf',
    pages: [
      {
        pageNumber: 1,
        src: '/images/documents/go-rt-no-762-page-1-960.webp',
        fallbackSrc: '/images/documents/go-rt-no-762-page-1.jpg',
        srcSet:
          '/images/documents/go-rt-no-762-page-1-480.webp 480w, /images/documents/go-rt-no-762-page-1-960.webp 951w',
      },
      {
        pageNumber: 2,
        src: '/images/documents/go-rt-no-762-page-2-960.webp',
        fallbackSrc: '/images/documents/go-rt-no-762-page-2.jpg',
        srcSet:
          '/images/documents/go-rt-no-762-page-2-480.webp 480w, /images/documents/go-rt-no-762-page-2-960.webp 960w',
      },
    ],
    rows: [
      {
        slNo: 'Pkg I',
        workEn: '30 Water Supply ULBs & 03 Sewerage ULBs (Adilabad, Karimnagar, Warangal PH Divisions)',
        workTe: '30 తాగునీటి ULBలు & 03 మురుగునీటి ULBలు (ఆదిలాబాద్, కరీంనగర్, వరంగల్ PH డివిజన్లు)',
        amount: '₹1,745.080 Cr',
      },
      {
        slNo: 'Pkg II',
        workEn:
          '26 Water Supply ULBs & 04 Sewerage ULBs under Nalgonda & Khammam PH Divisions (SWAP ₹1,540.74 Cr · Central ₹607.442 Cr · State ₹817.558 Cr · XV FC ₹115.74 Cr · O&M ₹210.62 Cr · LA ₹7.00 Cr)',
        workTe:
          'నల్లగొండ & ఖమ్మం PH డివిజన్ల పరిధిలో 26 తాగునీటి ULBలు & 04 మురుగునీటి ULBలు (SE (PH), TUFIDC, నల్లగొండ నియంత్రణలో)',
        amount: '₹1,758.360 Cr',
      },
      {
        slNo: 'Pkg III',
        workEn:
          '42 Water Supply ULBs & 02 Sewerage ULBs (Sangareddy, Rangareddy, Nizamabad, Mahabubnagar PH Divisions)',
        workTe: '42 తాగునీటి ULBలు & 02 మురుగునీటి ULBలు (సంగారెడ్డి, రంగారెడ్డి, నిజామాబాద్, మహబూబ్‌నగర్ PH డివిజన్లు)',
        amount: '₹1,881.610 Cr',
      },
    ],
    totalLabelEn: 'Statewide 3-Package Total (incl. O&M & LA)',
    totalLabelTe: 'రాష్ట్రవ్యాప్తంగా 3 ప్యాకేజీల మొత్తం వ్యయం',
    totalAmount: '₹5,385.050 Crore',
  },
];
