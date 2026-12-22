import enBrochure from '../../research/brochure-extraction-en.json';

export type ProjectCategory =
  | 'All'
  | 'Roads and Transportation'
  | 'Water Supply'
  | 'Drainage and Underground Drainage'
  | 'Irrigation'
  | 'Education'
  | 'Healthcare'
  | 'Municipal Infrastructure'
  | 'Rural Development'
  | 'Agriculture'
  | 'Welfare and Public Assistance'
  | 'Public Institutions'
  | 'Other Infrastructure';

export interface DevelopmentProject {
  id: number;
  page: number;
  title: string;
  teluguText: string;
  englishDescription: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  brochureStatus: string;
  historicalPeriod: string;
}

export const CATEGORY_TELUGU_LABELS: Record<ProjectCategory, string> = {
  All: 'అన్ని విభాగాలు',
  'Roads and Transportation': 'రహదారులు & రవాణా',
  'Water Supply': 'తాగునీటి సరఫరా',
  'Drainage and Underground Drainage': 'డ్రైనేజీ & భూగర్భ మురికి కాలువలు',
  Irrigation: 'సాగునీరు & చెరువులు',
  Education: 'విద్యా రంగం',
  Healthcare: 'వైద్య & ఆరోగ్య రంగం',
  'Municipal Infrastructure': 'పట్టణ మౌలిక సదుపాయాలు',
  'Rural Development': 'గ్రామీణాభివృద్ధి',
  Agriculture: 'వ్యవసాయ రంగం',
  'Welfare and Public Assistance': 'సంక్షేమం & ప్రజా సహాయం',
  'Public Institutions': 'ప్రభుత్వ సంస్థలు & భవనాలు',
  'Other Infrastructure': 'ఇతర మౌలిక సదుపాయాలు',
};

function stripFundsEn(text: string): string {
  return text
    .replace(/\s*(?:—|-)?\s*(?:at|with|worth|for|of)?\s*₹[\d,.\s]+(?:Crore|Cr|Lakh|Thousand)?(?:\s*\+\s*₹[\d,.\s]+(?:Crore|Cr|Lakh)?)?(?:\s*\([^)]*\))?/gi, '')
    .replace(/\bRs\.?\s*[\d,.\s]+(?:Crore|Lakh|Thousand)?/gi, '')
    .replace(/Sanctioned allocations:\s*for/gi, 'Sanctioned allocations for')
    .replace(/Proposals\s*\(/gi, 'Proposals (')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([.,;)])/g, '$1')
    .replace(/\s+—\s*\./g, '.')
    .trim();
}

function stripFundsTe(text: string): string {
  return text
    .replace(/[-–—]?\s*రూ\.?\s*[\d.,]+\s*(?:కోట్ల?\s*రూపాయలు|కోట్లు|కోట్ల|లక్షలు|లక్షల\s*[\d.,\s]*వేల?|[0-9,]+\s*రూపాయలు)?/g, '')
    .replace(/[\d.,]+\s*కోట్ల?\s*(?:[\d.,]+\s*లక్షల?\s*)?(?:[\d.,]+\s*వేల?\s*)?(?:[\d.,]+\s*)?(?:రూపాయల?(?:తో|కు| వ్యయంతో)?)/g, '')
    .replace(/రూ\.\s*[\d.,]+\s*లక్షలు/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([.,)])/g, '$1')
    .trim();
}

export const BROCHURE_METADATA = {
  reportTitleEn: enBrochure.reportTitle,
  reportTitleTe: 'ప్రగతి నివేదిక (2018 నుండి 2023) — నల్లగొండ నియోజకవర్గంలో చేపట్టిన అభివృద్ధి, సంక్షేమ కార్యక్రమాలు',
  totalEntries: enBrochure.totalEntries,
};

export const DEVELOPMENT_PROJECTS: DevelopmentProject[] = enBrochure.entries.map((entry) => ({
  id: entry.id,
  page: entry.page,
  title: entry.title,
  teluguText: stripFundsTe(entry.teluguText),
  englishDescription: stripFundsEn(entry.englishDescription),
  category: entry.category as Exclude<ProjectCategory, 'All'>,
  location: entry.location,
  brochureStatus: entry.brochureStatus,
  historicalPeriod: '2018–2023',
}));
