export type VideoCategory =
  | 'All'
  | 'Interviews'
  | 'Press Meets'
  | 'Speeches & Events'
  | 'Development Visits';

export interface VideoItem {
  id: string;
  title: string;
  channel: string;
  category: Exclude<VideoCategory, 'All'>;
  url: string;
  thumbnail: string;
}

export const VIDEO_CATEGORIES: VideoCategory[] = [
  'All',
  'Interviews',
  'Press Meets',
  'Speeches & Events',
  'Development Visits',
];

export const VIDEO_CATEGORY_TE: Record<VideoCategory, string> = {
  All: 'అన్ని వీడియోలు',
  Interviews: 'ఇంటర్వ్యూలు',
  'Press Meets': 'ప్రెస్ మీట్లు',
  'Speeches & Events': 'ప్రసంగాలు & సభలు',
  'Development Visits': 'అభివృద్ధి పర్యటనలు',
};

export const VERIFIED_VIDEOS: VideoItem[] = [
  {
    id: 'EllmDkiqfg8',
    title: 'MLA Kancharla Bhupal Reddy Face-to-Face on Nalgonda IT Hub | Minister KTR | T News',
    channel: 'T News Telugu',
    category: 'Development Visits',
    url: 'https://www.youtube.com/watch?v=EllmDkiqfg8',
    thumbnail: 'https://i.ytimg.com/vi/EllmDkiqfg8/hqdefault.jpg',
  },
  {
    id: 'ss1f_YzGG8o',
    title: 'Nalgonda MLA Kancharla Bhupal Reddy Exclusive Interview | Mic TV Interviews',
    channel: 'Mic TV Interviews',
    category: 'Interviews',
    url: 'https://www.youtube.com/watch?v=ss1f_YzGG8o',
    thumbnail: 'https://i.ytimg.com/vi/ss1f_YzGG8o/hqdefault.jpg',
  },
  {
    id: 'GqjmccEjCQI',
    title: 'BRS MLA Kancharla Bhupal Reddy Exclusive Interview | Nalgonda Politics | Mic TV News',
    channel: 'Mic TV News',
    category: 'Interviews',
    url: 'https://www.youtube.com/watch?v=GqjmccEjCQI',
    thumbnail: 'https://i.ytimg.com/vi/GqjmccEjCQI/hqdefault.jpg',
  },
  {
    id: 'CUuxLImK1co',
    title: 'Kancharla Bhupal Reddy Comments on Nalgonda Development Claims | T News',
    channel: 'T News Telugu',
    category: 'Press Meets',
    url: 'https://www.youtube.com/watch?v=CUuxLImK1co',
    thumbnail: 'https://i.ytimg.com/vi/CUuxLImK1co/hqdefault.jpg',
  },
  {
    id: 'uS1fw7VR6jk',
    title: 'నల్గొండ ఎమ్మెల్యే కంచర్ల భూపాల్ రెడ్డి ప్రెస్ మీట్ | Nalgonda Press Meet',
    channel: 'Telangana Muchatlu',
    category: 'Press Meets',
    url: 'https://www.youtube.com/watch?v=uS1fw7VR6jk',
    thumbnail: 'https://i.ytimg.com/vi/uS1fw7VR6jk/hqdefault.jpg',
  },
  {
    id: 'GLUlY9KcN5s',
    title: 'Kancharla Bhupal Reddy Press Meet at Nalgonda | TR9 Telugu Live TV',
    channel: 'TR9 Telugu Live TV',
    category: 'Press Meets',
    url: 'https://www.youtube.com/watch?v=GLUlY9KcN5s',
    thumbnail: 'https://i.ytimg.com/vi/GLUlY9KcN5s/hqdefault.jpg',
  },
  {
    id: 'KTT5m1Epioo',
    title: 'Kancharla Bhupal Reddy Speech at BRS Sarpanches Honour Meeting in Nalgonda | T News',
    channel: 'T News Telugu',
    category: 'Speeches & Events',
    url: 'https://www.youtube.com/watch?v=KTT5m1Epioo',
    thumbnail: 'https://i.ytimg.com/vi/KTT5m1Epioo/hqdefault.jpg',
  },
  {
    id: 'rbTRWKKsQxc',
    title: 'Kancharla Bhupal Reddy Address at KTR Nalgonda Public Meeting | BIG TV',
    channel: 'BIG TV Telugu Live',
    category: 'Speeches & Events',
    url: 'https://www.youtube.com/watch?v=rbTRWKKsQxc',
    thumbnail: 'https://i.ytimg.com/vi/rbTRWKKsQxc/hqdefault.jpg',
  },
  {
    id: 'Ad7j4yDawE0',
    title: 'జర్నలిస్టుల ఇళ్ల స్థలాలకోసం కలెక్టరేట్ వద్ద నిరాహార దీక్షలకు మద్దతుపలికిన కంచర్ల భూపాల్ రెడ్డి గారు',
    channel: 'RSLn Sharma',
    category: 'Speeches & Events',
    url: 'https://www.youtube.com/watch?v=Ad7j4yDawE0',
    thumbnail: 'https://i.ytimg.com/vi/Ad7j4yDawE0/hqdefault.jpg',
  },
  {
    id: '-kZEGmdEKrE',
    title: 'కంచర్ల వంటా వార్పు నల్లగొండ',
    channel: 'RSLn Sharma',
    category: 'Speeches & Events',
    url: 'https://www.youtube.com/watch?v=-kZEGmdEKrE',
    thumbnail: 'https://i.ytimg.com/vi/-kZEGmdEKrE/hqdefault.jpg',
  },
  {
    id: '4MSpkhnyXdw',
    title: 'విద్యార్థులు యువకులతో కాంగ్రెస్ వెయ్యి రోజుల విఫల పాలనపై ర్యాలీ సభ',
    channel: 'RSLn Sharma',
    category: 'Speeches & Events',
    url: 'https://www.youtube.com/watch?v=4MSpkhnyXdw',
    thumbnail: 'https://i.ytimg.com/vi/4MSpkhnyXdw/hqdefault.jpg',
  },
  {
    id: 'RjCAYprwTII',
    title: 'కంచర్ల పాట నల్లగొండ గద్దర్ నోట',
    channel: 'RSLn Sharma',
    category: 'Speeches & Events',
    url: 'https://www.youtube.com/watch?v=RjCAYprwTII',
    thumbnail: 'https://i.ytimg.com/vi/RjCAYprwTII/hqdefault.jpg',
  },
];
