import type { L } from '@/lib/i18n';

export type Brand = {
  slug: string;
  name: L;
  category: 'soju' | 'beer';
  eyebrow: L;
  headline: [L, L];
  description: L;
  image: string;
  thumb: string;
  theme: { bg: string; accent: string; accent2: string; orb: string };
  spec: { label: L; value: L }[];
  process: { title: L; desc: L }[];
  cf: { title: L; thumb: string; youtubeId?: string }[];
};

export const BRANDS: Brand[] = [
  {
    slug: 'chamisul',
    name: { ko: '참이슬 fresh', en: 'Chamisul Fresh' },
    category: 'soju',
    eyebrow: { ko: 'SOJU · SINCE 1998', en: 'SOJU · SINCE 1998' },
    headline: [
      { ko: '가장 맑은 순간을', en: 'The clearest moment,' },
      { ko: '한 잔에 담다', en: 'in a single glass' },
    ],
    description: {
      ko: '대나무 활성숯으로 걸러낸 깨끗함. 100년의 기술로 오늘의 청량함을 빚습니다.',
      en: 'Filtered through bamboo charcoal for a clean finish, crafted with a century of know-how.',
    },
    image: '/images/brand_3.png',
    thumb: '/images/brand_3.png',
    theme: { bg: 'linear-gradient(180deg,#f5fbff,#eaf6ff)', accent: '#0078c8', accent2: '#7cc8f5', orb: 'rgba(124,200,245,.4)' },
    spec: [
      { label: { ko: '종류', en: 'Type' }, value: { ko: '희석식 소주', en: 'Diluted soju' } },
      { label: { ko: '용량', en: 'Volume' }, value: { ko: '병 360mL · 페트 400 / 640mL', en: 'Bottle 360mL · PET 400 / 640mL' } },
      { label: { ko: '특징', en: 'Feature' }, value: { ko: '대나무 활성숯 정제', en: 'Bamboo charcoal filtration' } },
    ],
    process: [
      { title: { ko: '원료 선별', en: 'Selection' }, desc: { ko: '엄선한 주정과 깨끗한 물', en: 'Carefully selected spirits and water' } },
      { title: { ko: '대나무숯 정제', en: 'Bamboo filtering' }, desc: { ko: '대나무 활성숯으로 여러 번 걸러요', en: 'Filtered multiple times with bamboo charcoal' } },
      { title: { ko: '블렌딩', en: 'Blending' }, desc: { ko: '부드러운 맛의 균형', en: 'Balanced for smoothness' } },
      { title: { ko: '병입', en: 'Bottling' }, desc: { ko: '위생적인 자동화 공정', en: 'Hygienic automated line' } },
    ],
    cf: [
      { title: { ko: '참이슬 CF', en: 'Chamisul CF' }, thumb: '/images/social3.jpg' },
      { title: { ko: '참이슬 캠페인', en: 'Chamisul Campaign' }, thumb: '/images/news_2.png' },
      { title: { ko: '참이슬 SNS 영상', en: 'Chamisul Social Film' }, thumb: '/images/insta2.png' },
    ],
  },
  {
    slug: 'terra',
    name: { ko: '테라', en: 'TERRA' },
    category: 'beer',
    eyebrow: { ko: 'BEER · LAGER', en: 'BEER · LAGER' },
    headline: [
      { ko: '청정 라거의', en: 'A clean lager with' },
      { ko: '리얼 탄산', en: 'real carbonation' },
    ],
    description: {
      ko: '호주 골든트라이앵글 맥아와 발효 과정에서 나온 리얼 탄산으로 완성한 청량한 라거.',
      en: 'A crisp lager made with Golden Triangle malt from Australia and natural carbonation from fermentation.',
    },
    image: '/images/brand_2.png',
    thumb: '/images/brand_2.png',
    theme: { bg: 'linear-gradient(180deg,#f3fbf5,#e2f4e8)', accent: '#1f7a3a', accent2: '#5cc48a', orb: 'rgba(56,185,138,.32)' },
    spec: [
      { label: { ko: '종류', en: 'Type' }, value: { ko: '라거 맥주', en: 'Lager' } },
      { label: { ko: '용량', en: 'Volume' }, value: { ko: '캔 355 / 500mL · 병 330 / 500mL', en: 'Can 355 / 500mL · Bottle 330 / 500mL' } },
      { label: { ko: '특징', en: 'Feature' }, value: { ko: '호주 골든트라이앵글 맥아 · 리얼 탄산', en: 'Golden Triangle malt · Real carbonation' } },
    ],
    process: [
      { title: { ko: '청정 맥아', en: 'Clean malt' }, desc: { ko: '호주 골든트라이앵글 맥아', en: 'Australian Golden Triangle malt' } },
      { title: { ko: '발효', en: 'Fermentation' }, desc: { ko: '발효 중 생긴 탄산만 사용', en: 'Only natural fermentation CO₂' } },
      { title: { ko: '숙성', en: 'Maturation' }, desc: { ko: '저온 숙성으로 깔끔하게', en: 'Cold-matured for a clean taste' } },
      { title: { ko: '병입', en: 'Packaging' }, desc: { ko: '신선함을 그대로', en: 'Sealed fresh' } },
    ],
    cf: [
      { title: { ko: '테라 CF', en: 'TERRA CF' }, thumb: '/images/social1.jpg' },
      { title: { ko: '테라 캠페인', en: 'TERRA Campaign' }, thumb: '/images/insta4.png' },
      { title: { ko: '테라 SNS 영상', en: 'TERRA Social Film' }, thumb: '/images/insta5.png' },
    ],
  },
  {
    slug: 'jinro',
    name: { ko: '진로', en: 'JINRO' },
    category: 'soju',
    eyebrow: { ko: 'SOJU · SINCE 1924', en: 'SOJU · SINCE 1924' },
    headline: [
      { ko: '소주의 원조,', en: 'The original soju,' },
      { ko: '두꺼비가 돌아왔다', en: 'the toad is back' },
    ],
    description: {
      ko: '1924년의 진로를 오늘의 감성으로. 깨끗하고 부드러운 맛의 뉴트로 소주.',
      en: 'The 1924 classic reimagined for today — a clean, smooth newtro soju.',
    },
    image: '/images/brand_1.png',
    thumb: '/images/brand_1.png',
    theme: { bg: 'linear-gradient(180deg,#f3f9ff,#e2f0fd)', accent: '#1f6fbf', accent2: '#6fb5f0', orb: 'rgba(47,143,224,.3)' },
    spec: [
      { label: { ko: '종류', en: 'Type' }, value: { ko: '희석식 소주', en: 'Diluted soju' } },
      { label: { ko: '용량', en: 'Volume' }, value: { ko: '병 360mL', en: 'Bottle 360mL' } },
      { label: { ko: '특징', en: 'Feature' }, value: { ko: '뉴트로 디자인 · 두꺼비 캐릭터', en: 'Newtro design · Toad mascot' } },
    ],
    process: [
      { title: { ko: '원료 선별', en: 'Selection' }, desc: { ko: '엄선한 원료만 사용해요', en: 'Only selected ingredients' } },
      { title: { ko: '정제', en: 'Refining' }, desc: { ko: '깨끗함을 위한 정제 공정', en: 'Refined for clarity' } },
      { title: { ko: '블렌딩', en: 'Blending' }, desc: { ko: '부드러운 목넘김', en: 'For a smooth finish' } },
      { title: { ko: '병입', en: 'Bottling' }, desc: { ko: '하늘색 병에 담아요', en: 'In the iconic sky-blue bottle' } },
    ],
    cf: [
      { title: { ko: '진로 CF', en: 'JINRO CF' }, thumb: '/images/news_1.png' },
      { title: { ko: '진로 캠페인', en: 'JINRO Campaign' }, thumb: '/images/insta1.png' },
      { title: { ko: '진로 SNS 영상', en: 'JINRO Social Film' }, thumb: '/images/insta3.png' },
    ],
  },
];

export function getBrand(slug: string) {
  return BRANDS.find((b) => b.slug === slug);
}
