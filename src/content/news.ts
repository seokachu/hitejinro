import type { L } from '@/lib/i18n';

export type NewsCategory = 'press' | 'notice' | 'esg';
export type News = {
  id: string;
  date: string;
  category: NewsCategory;
  title: L;
  summary: L;
  thumb: string;
  body: L[];
};

export const NEWS_CATEGORY: Record<NewsCategory, L> = {
  press: { ko: '보도자료', en: 'Press' },
  notice: { ko: '공지', en: 'Notice' },
  esg: { ko: 'ESG', en: 'ESG' },
};

export const NEWS_PER_PAGE = 9;

const thumbs = [
  '/images/news_1.png', '/images/news_2.png', '/images/news_3.png', '/images/social1.jpg', '/images/social3.jpg',
  '/images/company2.png', '/images/insta1.png', '/images/insta2.png', '/images/insta3.png', '/images/insta4.png',
  '/images/insta5.png', '/images/insta6.png', '/images/company3.png',
];

const BASE: Omit<News, 'id' | 'thumb' | 'body'>[] = [
  { date: '2026-12-14', category: 'press', title: { ko: '진로, 두꺼비 굿즈 기획 세트 한정 출시', en: 'JINRO launches limited toad goods set' }, summary: { ko: '두꺼비 캐릭터를 담은 한정판 굿즈 세트로 소비자와의 접점을 넓힌다.', en: 'A limited goods set featuring the beloved toad mascot.' } },
  { date: '2026-12-10', category: 'press', title: { ko: '테라, 청정 라거 캠페인 영상 공개', en: 'TERRA releases new clean-lager campaign film' }, summary: { ko: '청정 이미지를 담은 새로운 캠페인 영상을 공개했다.', en: 'A new film capturing the clean image of TERRA.' } },
  { date: '2026-12-05', category: 'notice', title: { ko: '홈페이지 시스템 정기점검 안내', en: 'Scheduled website maintenance' }, summary: { ko: '더 나은 서비스를 위해 홈페이지 정기점검을 진행합니다.', en: 'We will perform scheduled maintenance to improve our service.' } },
  { date: '2026-11-28', category: 'press', title: { ko: '참이슬, 연말 한정 패키지 출시', en: 'Chamisul unveils year-end limited package' }, summary: { ko: '연말 분위기를 담은 한정 패키지로 소비자를 찾아간다.', en: 'A festive limited package for the holiday season.' } },
  { date: '2026-11-20', category: 'esg', title: { ko: '지역사회 이동차량 지원사업 진행', en: 'Mobility vehicle support for local communities' }, summary: { ko: '지역 복지기관에 이동차량을 지원하며 나눔을 실천했다.', en: 'Vehicles donated to local welfare organizations.' } },
  { date: '2026-11-12', category: 'press', title: { ko: '메로나에 이슬, 과일리큐르 라인업 확대', en: 'Melona Isul expands fruit liqueur lineup' }, summary: { ko: '상큼한 맛의 과일리큐르 신제품으로 라인업을 확대했다.', en: 'A refreshing new addition to the fruit liqueur range.' } },
  { date: '2026-11-03', category: 'esg', title: { ko: '임직원 봉사단, 하천 정화 활동', en: 'Employee volunteers clean up local streams' }, summary: { ko: '임직원 봉사단이 공장 인근 하천 정화 활동에 참여했다.', en: 'Volunteers joined a stream clean-up near our plant.' } },
  { date: '2026-10-27', category: 'press', title: { ko: '진로, 해외 시장 판매 확대', en: 'JINRO expands sales in overseas markets' }, summary: { ko: '해외 현지 유통망을 넓히며 K-소주 알리기에 나선다.', en: 'Bringing K-soju to more global consumers.' } },
  { date: '2026-10-15', category: 'notice', title: { ko: '공장 견학 프로그램 재개 안내', en: 'Factory tour program resumes' }, summary: { ko: '맥주·소주 공장 견학 프로그램을 다시 운영합니다.', en: 'Our beer and soju factory tours are open again.' } },
  { date: '2026-10-02', category: 'press', title: { ko: '테라, 스포츠 마케팅 파트너십 체결', en: 'TERRA signs sports marketing partnership' }, summary: { ko: '스포츠 팬과 함께하는 다양한 응원 캠페인을 선보인다.', en: 'New cheering campaigns with sports fans.' } },
  { date: '2026-09-21', category: 'esg', title: { ko: '친환경 패키지 확대 적용', en: 'Expanding eco-friendly packaging' }, summary: { ko: '재활용이 쉬운 패키지를 주요 제품에 확대 적용한다.', en: 'Easier-to-recycle packaging for key products.' } },
  { date: '2026-09-08', category: 'press', title: { ko: '하이트, 브랜드 리뉴얼', en: 'HITE brand renewal' }, summary: { ko: '새로운 디자인과 맛으로 브랜드를 새롭게 단장했다.', en: 'A refreshed design and taste for HITE.' } },
  { date: '2026-08-25', category: 'press', title: { ko: '일품진로, 프리미엄 한정판 출시', en: 'Ilpoom Jinro premium limited edition' }, summary: { ko: '원료부터 다른 프리미엄 증류주 한정판을 선보인다.', en: 'A premium distilled soju limited edition.' } },
];

export const NEWS: News[] = BASE.map((n, i) => ({
  ...n,
  id: String(BASE.length - i),
  thumb: thumbs[i % thumbs.length],
  body: [
    n.summary,
    {
      ko: '하이트진로는 고객에게 더 나은 경험을 전하기 위해 다양한 활동을 이어가고 있다. 이번 소식은 그 노력의 일환으로, 앞으로도 소비자와 함께 성장하는 브랜드가 되기 위해 노력할 계획이다.',
      en: 'HITEJINRO continues a range of activities to deliver better experiences to customers. This news is part of that effort, and we will keep growing together with our consumers.',
    },
    {
      ko: '자세한 내용은 하이트진로 공식 채널을 통해 확인할 수 있다.',
      en: 'More details are available on our official channels.',
    },
  ],
}));

export function getNews(id: string) {
  return NEWS.find((n) => n.id === id);
}

export const ADS: { title: L; brand: L; year: number; thumb: string }[] = [
  { title: { ko: '테라 리얼탄산 편', en: 'TERRA “Real Carbonation”' }, brand: { ko: '테라', en: 'TERRA' }, year: 2026, thumb: '/images/social1.jpg' },
  { title: { ko: '참이슬 깨끗한 다음날 편', en: 'Chamisul “Clean Next Day”' }, brand: { ko: '참이슬', en: 'Chamisul' }, year: 2026, thumb: '/images/social3.jpg' },
  { title: { ko: '진로 두꺼비 편', en: 'JINRO “The Toad”' }, brand: { ko: '진로', en: 'JINRO' }, year: 2025, thumb: '/images/news_1.png' },
  { title: { ko: '이슬톡톡 레모나 편', en: 'Isul Tok Tok × Lemona' }, brand: { ko: '이슬톡톡', en: 'Isul Tok Tok' }, year: 2025, thumb: '/images/news_2.png' },
  { title: { ko: '하이트 리뉴얼 편', en: 'HITE Renewal' }, brand: { ko: '하이트', en: 'HITE' }, year: 2024, thumb: '/images/news_3.png' },
  { title: { ko: '메로나에 이슬 편', en: 'Melona Isul' }, brand: { ko: '메로나에 이슬', en: 'Melona Isul' }, year: 2024, thumb: '/images/insta6.png' },
];

export const STORIES: { brand: L; title: L; desc: L; image: string; stat: L }[] = [
  {
    brand: { ko: '참이슬', en: 'Chamisul' },
    title: { ko: '깨끗함으로 만든 국민 소주', en: 'Korea’s favorite soju, built on clarity' },
    desc: { ko: '대나무숯 정제라는 분명한 차별점과 일관된 “깨끗함” 메시지로 오랫동안 사랑받는 브랜드가 되었습니다.', en: 'A clear point of difference — bamboo charcoal filtration — and a consistent “clean” message made Chamisul a long-loved brand.' },
    image: '/images/brand_3.png',
    stat: { ko: '1998년 출시', en: 'Since 1998' },
  },
  {
    brand: { ko: '테라', en: 'TERRA' },
    title: { ko: '“청정 라거”로 맥주 시장에 새 바람', en: 'A fresh wind with “clean lager”' },
    desc: { ko: '청정 원료와 리얼 탄산이라는 제품 스토리를 초록색 병과 함께 강렬하게 각인시켰습니다.', en: 'A product story of clean ingredients and real carbonation, made iconic with a green bottle.' },
    image: '/images/brand_2.png',
    stat: { ko: '2019년 출시', en: 'Since 2019' },
  },
  {
    brand: { ko: '진로', en: 'JINRO' },
    title: { ko: '뉴트로로 돌아온 두꺼비', en: 'The toad returns in newtro style' },
    desc: { ko: '1924년의 헤리티지를 하늘색 병과 두꺼비 캐릭터로 재해석해 새로운 세대와 만났습니다.', en: 'Our 1924 heritage reimagined with a sky-blue bottle and a toad mascot for a new generation.' },
    image: '/images/brand_1.png',
    stat: { ko: '2019년 재출시', en: 'Relaunched 2019' },
  },
];

export const SOCIAL: { name: string; desc: L; color: string; icon: string; url: string }[] = [
  { name: 'Instagram', desc: { ko: '브랜드의 일상을 사진으로', en: 'Everyday brand moments' }, color: 'linear-gradient(45deg,#f9a825,#e91e63,#7b1fa2)', icon: 'IG', url: 'https://www.instagram.com/' },
  { name: 'YouTube', desc: { ko: '광고와 브랜드 필름', en: 'Ads and brand films' }, color: '#e62117', icon: 'YT', url: 'https://www.youtube.com/' },
  { name: 'Facebook', desc: { ko: '새 소식과 이벤트', en: 'News and events' }, color: '#1877f2', icon: 'f', url: 'https://www.facebook.com/' },
  { name: 'Blog', desc: { ko: '하이트진로 이야기', en: 'Stories from HITEJINRO' }, color: '#03c75a', icon: 'B', url: 'https://blog.naver.com/' },
];
