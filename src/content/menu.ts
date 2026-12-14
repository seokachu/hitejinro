import type { L } from '@/lib/i18n';

export type MenuItem = { label: L; path: string };
export type MenuGroup = { key: string; label: L; desc: L; path: string; items: MenuItem[] };

export const MENU: MenuGroup[] = [
  {
    key: 'company',
    label: { ko: '회사소개', en: 'Company' },
    desc: { ko: '국민기업에서 세계기업으로, 하이트진로를 소개합니다.', en: 'From a national favorite to a global company.' },
    path: 'company',
    items: [
      { label: { ko: '개요', en: 'Overview' }, path: 'company' },
      { label: { ko: '연혁', en: 'History' }, path: 'company/history' },
      { label: { ko: 'CI', en: 'CI' }, path: 'company/ci' },
      { label: { ko: '공장소개', en: 'Factories' }, path: 'company/factory' },
      { label: { ko: '오시는 길', en: 'Location' }, path: 'company/location' },
    ],
  },
  {
    key: 'brands',
    label: { ko: '브랜드', en: 'Brands' },
    desc: { ko: '하이트진로의 대표 브랜드와 제품을 만나보세요.', en: 'Discover our signature brands and products.' },
    path: 'brands',
    items: [
      { label: { ko: '대표 브랜드', en: 'Our Brands' }, path: 'brands' },
      { label: { ko: '신제품', en: 'New Products' }, path: 'brands/new' },
      { label: { ko: '전체 제품', en: 'All Products' }, path: 'brands/all' },
      { label: { ko: '주류 가이드', en: 'Drink Guide' }, path: 'brands/guide' },
    ],
  },
  {
    key: 'news',
    label: { ko: '소식', en: 'News' },
    desc: { ko: '하이트진로의 새로운 소식을 전해드려요.', en: 'The latest stories from HITEJINRO.' },
    path: 'news',
    items: [
      { label: { ko: '뉴스', en: 'Newsroom' }, path: 'news' },
      { label: { ko: '광고 갤러리', en: 'Ad Gallery' }, path: 'news/ads' },
      { label: { ko: '성공사례', en: 'Success Stories' }, path: 'news/stories' },
      { label: { ko: 'SNS', en: 'Social' }, path: 'news/social' },
    ],
  },
  {
    key: 'esg',
    label: { ko: 'ESG', en: 'ESG' },
    desc: { ko: '환경과 사람, 사회와 함께 성장합니다.', en: 'Growing together with people, society and the planet.' },
    path: 'esg',
    items: [
      { label: { ko: 'ESG 개요', en: 'ESG Overview' }, path: 'esg' },
      { label: { ko: '경영·인증방침', en: 'Policies' }, path: 'esg/policy' },
      { label: { ko: '사회공헌', en: 'Social Contribution' }, path: 'esg/csr' },
      { label: { ko: '스포츠 후원', en: 'Sports' }, path: 'esg/sports' },
      { label: { ko: '동반성장', en: 'Shared Growth' }, path: 'esg/partnership' },
      { label: { ko: 'IR 정보', en: 'Investors' }, path: 'esg/ir' },
    ],
  },
  {
    key: 'careers',
    label: { ko: '인재채용', en: 'Careers' },
    desc: { ko: '다음 백년을 함께 만들어갈 사람을 기다립니다.', en: 'Join us in shaping the next hundred years.' },
    path: 'careers',
    items: [
      { label: { ko: '인재상', en: 'Who We Want' }, path: 'careers' },
      { label: { ko: '직무소개', en: 'Jobs' }, path: 'careers/jobs' },
      { label: { ko: '채용절차', en: 'Process' }, path: 'careers/process' },
      { label: { ko: '복리후생', en: 'Benefits' }, path: 'careers/benefits' },
      { label: { ko: '지원자 FAQ', en: 'Applicant FAQ' }, path: 'careers/faq' },
    ],
  },
  {
    key: 'support',
    label: { ko: '고객센터', en: 'Support' },
    desc: { ko: '궁금한 점을 빠르게 해결해 드릴게요.', en: 'We are here to help.' },
    path: 'support',
    items: [
      { label: { ko: 'FAQ', en: 'FAQ' }, path: 'support' },
      { label: { ko: '1:1 문의', en: 'Contact Us' }, path: 'support/inquiry' },
    ],
  },
];

export function findMenu(key: string) {
  const g = MENU.find((m) => m.key === key);
  if (!g) throw new Error('menu not found: ' + key);
  return g;
}
