export type GalleryCategory =
  | 'All'
  | 'Official Portraits'
  | 'Public Meetings & Rallies'
  | 'Constituency Outreach';

export interface GalleryItem {
  id: string;
  titleEn: string;
  titleTe: string;
  captionEn: string;
  captionTe: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  fallbackImage: string;
  srcSet: string;
  objectPosition: 'top' | 'center';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'kancharla-bhupal-reddy-portrait',
    titleEn: 'Kancharla Bhupal Reddy — Official Portrait',
    titleTe: 'కంచర్ల భూపాల్ రెడ్డి — అధికారిక చిత్రం',
    captionEn:
      'Kancharla Bhupal Reddy, Former MLA of Nalgonda Assembly Constituency, Telangana.',
    captionTe:
      'నల్లగొండ నియోజకవర్గ మాజీ శాసన సభ్యులు కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-nalgonda-mla-portrait-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-bouquet-jagadish-reddy',
    titleEn: 'Presenting Bouquet to K. Chandrashekar Rao with Jagadish Reddy',
    titleTe: 'కేసీఆర్ గారికి పుష్పగుచ్ఛం అందజేస్తున్న కంచర్ల భూపాల్ రెడ్డి, జగదీష్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy greeting BRS President K. Chandrashekar Rao alongside G. Jagadish Reddy.',
    captionTe:
      'మాజీ మంత్రి జగదీష్ రెడ్డితో కలిసి బీఆర్ఎస్ అధినేత కేసీఆర్ గారికి పుష్పగుచ్ఛం అందజేస్తున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-bouquet-jagadish-reddy-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-bouquet-jagadish-reddy.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-bouquet-jagadish-reddy-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-bouquet-jagadish-reddy-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-b-form-jagadish-reddy',
    titleEn: 'Receiving BRS Constituency Authorization from KCR',
    titleTe: 'కేసీఆర్ గారి చేతుల మీదుగా బి-ఫాం స్వీకరిస్తున్న కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy receiving official BRS party nomination papers from K. Chandrashekar Rao in the presence of G. Jagadish Reddy.',
    captionTe:
      'కేసీఆర్ గారి నుండి నల్లగొండ నియోజకవర్గ బి-ఫాం స్వీకరిస్తున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-b-form-jagadish-reddy-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-b-form-jagadish-reddy.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-b-form-jagadish-reddy-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-b-form-jagadish-reddy-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-ktr-stage-discussion',
    titleEn: 'Kancharla Bhupal Reddy & K.T. Rama Rao Reviewing Constituency Notes',
    titleTe: 'సభా వేదికపై కేటీఆర్ గారితో కంచర్ల భూపాల్ రెడ్డి చర్చ',
    captionEn:
      'Kancharla Bhupal Reddy and BRS Working President K.T. Rama Rao reviewing constituency documents together on stage.',
    captionTe:
      'నల్లగొండ కార్యక్రమ వేదికపై కేటీఆర్ గారితో నియోజకవర్గ వివరాలను పరిశీలిస్తున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Public Meetings & Rallies',
    image: '/images/gallery/kancharla-bhupal-reddy-ktr-stage-discussion-nalgonda-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-ktr-stage-discussion-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-ktr-stage-discussion-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-ktr-stage-discussion-nalgonda-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-leadership-meeting',
    titleEn: 'Kancharla Bhupal Reddy with KCR & BRS Leadership',
    titleTe: 'కేసీఆర్ గారితో కంచర్ల భూపాల్ రెడ్డి ప్రత్యేక భేటీ',
    captionEn:
      'Kancharla Bhupal Reddy with K. Chandrashekar Rao and party leaders during a leadership meeting.',
    captionTe:
      'బీఆర్ఎస్ అధినేత కేసీఆర్ మరియు పార్టీ నేతలతో కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-leadership-meeting-telangana-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-leadership-meeting-telangana.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-leadership-meeting-telangana-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-leadership-meeting-telangana-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-petition-review',
    titleEn: 'Briefing KCR on Nalgonda Constituency Representations',
    titleTe: 'కేసీఆర్ గారికి నల్లగొండ నియోజకవర్గ నివేదిక అందజేస్తున్న కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'K. Chandrashekar Rao reviewing Nalgonda Constituency representations submitted by Kancharla Bhupal Reddy alongside G. Jagadish Reddy.',
    captionTe:
      'నల్లగొండ అభివృద్ధి ప్రతిపాదనలను కేసీఆర్ గారికి వివరిస్తున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Constituency Outreach',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-petition-review-nalgonda-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-petition-review-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-petition-review-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-petition-review-nalgonda-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-ktr-campaign-stage',
    titleEn: 'With K.T. Rama Rao at Nalgonda Public Event',
    titleTe: 'నల్లగొండ బహిరంగ కార్యక్రమంలో కేటీఆర్ గారితో కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy greeting BRS Working President K.T. Rama Rao on stage during a Nalgonda public outreach programme.',
    captionTe:
      'నల్లగొండ కార్యక్రమంలో కేటీఆర్ గారితో కలిసి ప్రజలకు అభివాదం చేస్తున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Public Meetings & Rallies',
    image: '/images/gallery/kancharla-bhupal-reddy-ktr-campaign-stage-nalgonda-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-ktr-campaign-stage-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-ktr-campaign-stage-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-ktr-campaign-stage-nalgonda-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-official-portrait',
    titleEn: 'Kancharla Bhupal Reddy with K. Chandrashekar Rao',
    titleTe: 'కేసీఆర్ గారితో కంచర్ల భూపాల్ రెడ్డి ఆత్మీయ చిత్రం',
    captionEn:
      'Official photograph of Kancharla Bhupal Reddy alongside former Chief Minister and BRS President K. Chandrashekar Rao.',
    captionTe:
      'బీఆర్ఎస్ అధినేత కేసీఆర్ గారితో కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-official-portrait-telangana-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-official-portrait-telangana.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-official-portrait-telangana-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-official-portrait-telangana-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-trs-corridor-walk',
    titleEn: 'Walking with K. Chandrashekar Rao in Party Scarves',
    titleTe: 'గులాబీ కండువాలతో కేసీఆర్ గారి వెంట కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy walking alongside BRS President K. Chandrashekar Rao in ceremonial TRS scarves.',
    captionTe:
      'పార్టీ కండువాలతో కేసీఆర్ గారి వెంట నడుస్తున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-trs-corridor-walk-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-trs-corridor-walk.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-trs-corridor-walk-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-trs-corridor-walk-960.webp 906w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-stage-greeting',
    titleEn: 'Greeting K. Chandrashekar Rao on Nalgonda Sabha Stage',
    titleTe: 'నల్లగొండ సభా వేదికపై కేసీఆర్ గారిని ఆహ్వానిస్తున్న కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy respectfully greeting K. Chandrashekar Rao on stage at a Nalgonda public meeting.',
    captionTe:
      'నల్లగొండ బహిరంగ సభ వేదికపై కేసీఆర్ గారికి స్వాగతం పలుకుతున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Public Meetings & Rallies',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-stage-greeting-nalgonda-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-stage-greeting-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-stage-greeting-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-stage-greeting-nalgonda-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-podium-address',
    titleEn: 'Alongside KCR During Public Address in Nalgonda',
    titleTe: 'నల్లగొండ బహిరంగ సభలో కేసీఆర్ ప్రసంగం వద్ద కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy standing behind K. Chandrashekar Rao as he addresses a public gathering from the podium.',
    captionTe:
      'నల్లగొండ బహిరంగ సభలో కేసీఆర్ గారు ప్రసంగిస్తుండగా వేదికపై ఉన్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Public Meetings & Rallies',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-podium-address-nalgonda-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-podium-address-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-podium-address-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-podium-address-nalgonda-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-brs-leaders-meeting',
    titleEn: 'Nalgonda BRS Leaders Meeting with KCR',
    titleTe: 'నల్లగొండ బిఆర్ఎస్ నేతలతో కలిసి కేసీఆర్ గారితో సమావేశం',
    captionEn:
      'Kancharla Bhupal Reddy and Nalgonda BRS leaders meeting with K. Chandrashekar Rao.',
    captionTe:
      'నల్లగొండ నియోజకవర్గ నేతలతో కలిసి కేసీఆర్ గారిని కలిసిన కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Constituency Outreach',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-brs-leaders-meeting-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-brs-leaders-meeting.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-brs-leaders-meeting-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-brs-leaders-meeting-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-group-portrait',
    titleEn: 'With KCR & Telangana Party Leadership',
    titleTe: 'కేసీఆర్ గారు మరియు పార్టీ నాయకులతో కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy posing alongside K. Chandrashekar Rao and party leaders.',
    captionTe:
      'కేసీఆర్ గారు మరియు బిఆర్ఎస్ నాయకులతో కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-group-portrait-nalgonda-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-group-portrait-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-group-portrait-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-group-portrait-nalgonda-960.webp 744w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-ktr-poster',
    titleEn: 'BRS Leadership Tribute — KCR, KTR & Kancharla Bhupal Reddy',
    titleTe: 'కేసీఆర్, కేటీఆర్ గార్లతో కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'BRS graphic featuring K. Chandrashekar Rao and Kancharla Bhupal Reddy with K.T. Rama Rao and party leadership.',
    captionTe:
      'బీఆర్ఎస్ అగ్రనేతలతో కంచర్ల భూపాల్ రెడ్డి చిత్రం.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-ktr-poster-nalgonda-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-ktr-poster-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-ktr-poster-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-ktr-poster-nalgonda-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-ceremonial-shawl',
    titleEn: 'Kancharla Bhupal Reddy Honoured at Community Event',
    titleTe: 'నల్లగొండ సాంస్కృతిక వేడుకలలో కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy felicitated with a ceremonial shawl during community celebrations in Nalgonda.',
    captionTe:
      'నల్లగొండ వేడుకలలో శాలువాతో సత్కరించబడిన కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Constituency Outreach',
    image: '/images/gallery/kancharla-bhupal-reddy-ceremonial-shawl-nalgonda-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-ceremonial-shawl-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-ceremonial-shawl-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-ceremonial-shawl-nalgonda-960.webp 576w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-outdoor-portrait',
    titleEn: 'Kancharla Bhupal Reddy — Constituency Field Portrait',
    titleTe: 'కంచర్ల భూపాల్ రెడ్డి — పర్యటన చిత్రం',
    captionEn:
      'Outdoor portrait of Kancharla Bhupal Reddy in white shirt during constituency activities.',
    captionTe:
      'నల్లగొండ నియోజకవర్గ పర్యటనలో కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-outdoor-portrait-nalgonda-480.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-outdoor-portrait-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-outdoor-portrait-nalgonda-480.webp 447w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-bouquet-indoors',
    titleEn: 'Indoor Reception with KCR and Senior Leaders',
    titleTe: 'కేసీఆర్ గారి సమక్షంలో పుష్పగుచ్ఛం అందజేస్తున్న దృశ్యం',
    captionEn:
      'Kancharla Bhupal Reddy alongside K. Chandrashekar Rao during an indoor reception.',
    captionTe:
      'కేసీఆర్ గారితో కలిసి పుష్పగుచ్ఛం స్వీకరిస్తున్న కార్యక్రమంలో కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-bouquet-indoors-telangana-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-bouquet-indoors-telangana.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-bouquet-indoors-telangana-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-bouquet-indoors-telangana-960.webp 554w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-warm-meeting',
    titleEn: 'Kancharla Bhupal Reddy Warm Interaction with KCR',
    titleTe: 'కేసీఆర్ గారితో కంచర్ల భూపాల్ రెడ్డి ఆత్మీయ పలకరింపు',
    captionEn:
      'BRS President K. Chandrashekar Rao warmly greeting Kancharla Bhupal Reddy.',
    captionTe:
      'కంచర్ల భూపాల్ రెడ్డిని ఆత్మీయంగా పలకరిస్తున్న కేసీఆర్ గారు.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-warm-meeting-telangana-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-warm-meeting-telangana.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-warm-meeting-telangana-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-warm-meeting-telangana-960.webp 726w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-ktr-handshake',
    titleEn: 'Kancharla Bhupal Reddy Greeting K.T. Rama Rao',
    titleTe: 'కేటీఆర్ గారిని ఆత్మీయంగా కలిసిన కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy shaking hands with BRS Working President K.T. Rama Rao during a party leadership meeting.',
    captionTe:
      'బిఆర్ఎస్ వర్కింగ్ ప్రెసిడెంట్ కేటీఆర్ గారిని ఆత్మీయంగా పలకరిస్తున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-ktr-handshake-nalgonda-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-ktr-handshake-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-ktr-handshake-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-ktr-handshake-nalgonda-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-medical-college-it-hub',
    titleEn: 'Kancharla Bhupal Reddy — Nalgonda Medical College & IT Hub Showcase',
    titleTe: 'కంచర్ల భూపాల్ రెడ్డి — నల్లగొండ మెడికల్ కాలేజ్ & ఐటీ హబ్',
    captionEn:
      'Kancharla Bhupal Reddy featured alongside Nalgonda Government Medical College and Nalgonda IT Hub infrastructure milestones.',
    captionTe:
      'నల్లగొండ ప్రభుత్వ మెడికల్ కాలేజ్ మరియు ఐటీ టవర్ అభివృద్ధి చిహ్నాలతో కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-medical-college-it-hub-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-nalgonda-medical-college-it-hub.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-nalgonda-medical-college-it-hub-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-nalgonda-medical-college-it-hub-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-na-nalgonda-na-badhyatha',
    titleEn: 'Kancharla Bhupal Reddy — Na Nalgonda Na Badhyatha',
    titleTe: 'కంచర్ల భూపాల్ రెడ్డి — నా నల్లగొండ నా బాధ్యత',
    captionEn:
      'Kancharla Bhupal Reddy campaign portrait featuring the Telugu message "Na Nalgonda Na Badhyatha" (My Nalgonda, My Responsibility).',
    captionTe:
      '"నా నల్లగొండ నా బాధ్యత" నినాదంతో కంచర్ల భూపాల్ రెడ్డి నియోజకవర్గ చిత్రం.',
    category: 'Constituency Outreach',
    image: '/images/gallery/kancharla-bhupal-reddy-na-nalgonda-na-badhyatha-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-na-nalgonda-na-badhyatha.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-na-nalgonda-na-badhyatha-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-na-nalgonda-na-badhyatha-960.webp 960w',
    objectPosition: 'center',
  },
  {
    id: 'kancharla-bhupal-reddy-peoples-leader',
    titleEn: 'Kancharla Bhupal Reddy — Peoples Leader Portrait',
    titleTe: 'కంచర్ల భూపాల్ రెడ్డి — ప్రజా నాయకుడు',
    captionEn:
      'Kancharla Bhupal Reddy wearing traditional white shirt and ceremonial pink and gold shawl.',
    captionTe:
      'సంప్రదాయ వస్త్రధారణలో నల్లగొండ ప్రజా నాయకుడు కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-peoples-leader-nalgonda-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-peoples-leader-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-peoples-leader-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-peoples-leader-nalgonda-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-supporter-tribute-artwork',
    titleEn: 'Kancharla Bhupal Reddy — Supporter Tribute Artwork',
    titleTe: 'కంచర్ల భూపాల్ రెడ్డి — అభిమానుల డిజిటల్ చిత్రం',
    captionEn:
      'Digital tribute artwork created by supporters featuring Kancharla Bhupal Reddy.',
    captionTe:
      'అభిమానులు రూపొందించిన కంచర్ల భూపాల్ రెడ్డి డిజిటల్ చిత్రం.',
    category: 'Constituency Outreach',
    image: '/images/gallery/kancharla-bhupal-reddy-supporter-tribute-artwork-nalgonda-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-supporter-tribute-artwork-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-supporter-tribute-artwork-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-supporter-tribute-artwork-nalgonda-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-brs-telangana-leadership',
    titleEn: 'Kancharla Bhupal Reddy — BRS Telangana Leadership Graphic',
    titleTe: 'కంచర్ల భూపాల్ రెడ్డి — బలమైన నాయకత్వం బలమైన తెలంగాణ',
    captionEn:
      'BRS Telangana leadership poster featuring Kancharla Bhupal Reddy and K. Chandrashekar Rao.',
    captionTe:
      'బలమైన నాయకత్వం - బలమైన తెలంగాణ బిఆర్ఎస్ ప్రచార చిత్రం — కంచర్ల భూపాల్ రెడ్డి మరియు కేసీఆర్.',
    category: 'Public Meetings & Rallies',
    image: '/images/gallery/kancharla-bhupal-reddy-brs-telangana-leadership-nalgonda-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-brs-telangana-leadership-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-brs-telangana-leadership-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-brs-telangana-leadership-nalgonda-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kanagal-farmers',
    titleEn: 'Inspecting Paddy Fields with Farmers in Kanagal Mandal',
    titleTe: 'కనగల్ మండలం తెలకంటిగూడెంలో రైతులతో కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy inspecting paddy crops and substation logbooks with farmers in Telakantigudem, Kanagal Mandal, Nalgonda Constituency.',
    captionTe:
      'నల్లగొండ నియోజకవర్గం కనగల్ మండలం తెలకంటిగూడెం గ్రామంలో వరి పొలాలను పరిశీలిస్తున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Constituency Outreach',
    image: '/images/gallery/kancharla-bhupal-reddy-kanagal-farmers-nalgonda-640.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kanagal-farmers-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kanagal-farmers-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kanagal-farmers-nalgonda-640.webp 640w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-bike-rally',
    titleEn: 'Nalgonda Constituency Bike Rally',
    titleTe: 'నల్లగొండ నియోజకవర్గ భారీ బైక్ ర్యాలీ',
    captionEn:
      'Kancharla Bhupal Reddy leading a massive public campaign rally across Nalgonda Constituency.',
    captionTe:
      'నల్లగొండ నియోజకవర్గంలో నిర్వహించిన భారీ ప్రచార ర్యాలీలో కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Public Meetings & Rallies',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-bike-rally-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-nalgonda-bike-rally.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-nalgonda-bike-rally-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-nalgonda-bike-rally-960.webp 960w',
    objectPosition: 'center',
  },
  {
    id: 'kancharla-bhupal-reddy-hospital-visit',
    titleEn: 'Nalgonda Government Hospital Inspection',
    titleTe: 'నల్లగొండ ప్రభుత్వ ఆసుపత్రి సందర్శన',
    captionEn:
      'Kancharla Bhupal Reddy interacting with patients and reviewing healthcare services at Nalgonda Government General Hospital.',
    captionTe:
      'నల్లగొండ ప్రభుత్వ జనరల్ ఆసుపత్రిలో రోగులతో మాట్లాడి, వైద్య సేవలను పరిశీలిస్తున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Constituency Outreach',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-hospital-visit-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-nalgonda-hospital-visit.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-nalgonda-hospital-visit-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-nalgonda-hospital-visit-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-brs-outreach',
    titleEn: 'Kancharla Bhupal Reddy — BRS Public Outreach',
    titleTe: 'బిఆర్ఎస్ ప్రజా సేవలో కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy wearing the pink BRS party stole during constituency outreach.',
    captionTe:
      'గులాబీ కండువాతో నల్లగొండ ప్రజల మధ్య కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-brs-nalgonda-outreach-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-brs-nalgonda-outreach.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-brs-nalgonda-outreach-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-brs-nalgonda-outreach-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-public-address',
    titleEn: 'Addressing Citizens in Nalgonda Constituency',
    titleTe: 'నల్లగొండ ప్రజలను ఉద్దేశించి ప్రసంగిస్తున్న కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy addressing residents and party workers from an open campaign vehicle in Nalgonda.',
    captionTe:
      'నల్లగొండ నియోజకవర్గ ప్రజలను ఉద్దేశించి ప్రసంగిస్తున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Public Meetings & Rallies',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-public-address-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-nalgonda-public-address.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-nalgonda-public-address-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-nalgonda-public-address-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-kcr-sabha',
    titleEn: 'Nalgonda Praja Ashirwada Sabha with KCR',
    titleTe: 'కేసీఆర్ గారితో నల్లగొండ ప్రజా ఆశీర్వాద సభ',
    captionEn:
      'Kancharla Bhupal Reddy with BRS President K. Chandrashekar Rao addressing a large public gathering in Nalgonda.',
    captionTe:
      'నల్లగొండ ప్రజా ఆశీర్వాద సభలో బీఆర్ఎస్ అధినేత కేసీఆర్ గారితో కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Public Meetings & Rallies',
    image: '/images/gallery/kancharla-bhupal-reddy-kcr-nalgonda-sabha-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-kcr-nalgonda-sabha.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-kcr-nalgonda-sabha-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-kcr-nalgonda-sabha-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-brs-leadership',
    titleEn: 'With BRS Senior Leadership',
    titleTe: 'బిఆర్ఎస్ అగ్రనేతలతో కంచర్ల భూపాల్ రెడ్డి',
    captionEn:
      'Kancharla Bhupal Reddy meeting with BRS Working President K.T. Rama Rao and senior leaders.',
    captionTe:
      'బిఆర్ఎస్ వర్కింగ్ ప్రెసిడెంట్ కేటీఆర్ మరియు ఇతర నాయకులతో కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Official Portraits',
    image: '/images/gallery/kancharla-bhupal-reddy-brs-leadership-nalgonda-640.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-brs-leadership-nalgonda.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-brs-leadership-nalgonda-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-brs-leadership-nalgonda-640.webp 640w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-press-meet',
    titleEn: 'Press Briefing in Nalgonda Constituency',
    titleTe: 'నల్లగొండలో మీడియా సమావేశం',
    captionEn:
      'Kancharla Bhupal Reddy addressing regional media on Nalgonda Constituency issues alongside party leaders.',
    captionTe:
      'నల్లగొండ నియోజకవర్గ సమస్యలపై మీడియా సమావేశంలో మాట్లాడుతున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Public Meetings & Rallies',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-press-meet-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-nalgonda-press-meet.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-nalgonda-press-meet-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-nalgonda-press-meet-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-municipal-meeting',
    titleEn: 'Nalgonda Constituency Party Strategy Meet',
    titleTe: 'నల్లగొండ నియోజకవర్గ కార్యకర్తల సమావేశం',
    captionEn:
      'Kancharla Bhupal Reddy reviewing municipal and constituency preparations with BRS cadre in Nalgonda.',
    captionTe:
      'నల్లగొండ నియోజకవర్గ బిఆర్ఎస్ నాయకులు మరియు కార్యకర్తలతో కంచర్ల భూపాల్ రెడ్డి సమావేశం.',
    category: 'Constituency Outreach',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-municipal-meeting-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-nalgonda-municipal-meeting.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-nalgonda-municipal-meeting-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-nalgonda-municipal-meeting-960.webp 960w',
    objectPosition: 'top',
  },
  {
    id: 'kancharla-bhupal-reddy-cadre-joining',
    titleEn: 'Welcoming Local Leaders into BRS in Nalgonda',
    titleTe: 'నల్లగొండలో బిఆర్ఎస్ లో చేరికలు',
    captionEn:
      'Kancharla Bhupal Reddy welcoming new members into the Bharat Rashtra Samithi in Nalgonda.',
    captionTe:
      'నల్లగొండలో పలువురు నాయకులకు గులాబీ కండువా కప్పి బిఆర్ఎస్ లోకి ఆహ్వానిస్తున్న కంచర్ల భూపాల్ రెడ్డి.',
    category: 'Constituency Outreach',
    image: '/images/gallery/kancharla-bhupal-reddy-nalgonda-cadre-joining-960.webp',
    fallbackImage: '/images/gallery/kancharla-bhupal-reddy-nalgonda-cadre-joining.jpg',
    srcSet:
      '/images/gallery/kancharla-bhupal-reddy-nalgonda-cadre-joining-480.webp 480w, /images/gallery/kancharla-bhupal-reddy-nalgonda-cadre-joining-960.webp 960w',
    objectPosition: 'top',
  },
];
