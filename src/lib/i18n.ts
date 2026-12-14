export const LANGS = ['ko', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'ko';

/** 다국어 문자열 — 영어가 없으면 한국어로 대체 */
export type L = { ko: string; en?: string };

export function t(v: L | string, lang: Lang): string {
  if (typeof v === 'string') return v;
  return (lang === 'en' ? v.en : v.ko) ?? v.ko;
}

export function isLang(v: string): v is Lang {
  return (LANGS as readonly string[]).includes(v);
}

export function langParams() {
  return LANGS.map((lang) => ({ lang }));
}

const DICT = {
  ko: {
    skip: '본문 바로가기',
    menuOpen: '전체 메뉴 열기',
    menuClose: '메뉴 닫기',
    search: '검색',
    searchPlaceholder: '검색어를 입력하세요',
    home: 'HOME',
    more: '전체보기',
    viewBrand: '브랜드 보러가기',
    adVideo: '광고 영상',
    pause: '자동 재생 일시정지',
    play: '자동 재생 시작',
    prevBrand: '이전 브랜드',
    nextBrand: '다음 브랜드',
    toTop: '맨 위로',
    v1: 'v1 (2021) 이전 버전 보기',
    family: '패밀리사이트',
    privacy: '개인정보처리방침',
    emailReject: '이메일무단수집거부',
    ethics: '윤리경영',
    fairTrade: '공정거래자율준수',
    address: '서울특별시 강남구 영동대로 714 하이트진로빌딩 · 대표전화 02-3219-0114',
    disclaimer: '※ 포트폴리오 목적의 리뉴얼 작업물이며, 하이트진로 공식 웹사이트가 아닙니다.',
    total: '총',
    count: '건',
    noResult: '검색 결과가 없어요. 다른 키워드로 검색해보세요.',
    close: '닫기',
    translated: '',
    ageTitle: '만 19세 이상이신가요?',
    ageDesc: '하이트진로 웹사이트는 주류 정보를 제공하고 있어\n만 19세 이상 성인만 이용할 수 있어요.',
    ageYes: '네, 19세 이상입니다',
    ageNo: '아니요',
    ageDenied: '죄송합니다. 만 19세 미만은 이용할 수 없어요.',
    list: '목록으로',
    prev: '이전',
    next: '다음',
    page: '페이지',
  },
  en: {
    skip: 'Skip to content',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    search: 'Search',
    searchPlaceholder: 'Enter a keyword',
    home: 'HOME',
    more: 'View all',
    viewBrand: 'Explore brand',
    adVideo: 'Watch ad',
    pause: 'Pause autoplay',
    play: 'Start autoplay',
    prevBrand: 'Previous brand',
    nextBrand: 'Next brand',
    toTop: 'Back to top',
    v1: 'View v1 (2021)',
    family: 'Family sites',
    privacy: 'Privacy Policy',
    emailReject: 'No Email Collection',
    ethics: 'Ethics',
    fairTrade: 'Fair Trade Compliance',
    address: 'HITEJINRO Bldg., 714 Yeongdong-daero, Gangnam-gu, Seoul · +82-2-3219-0114',
    disclaimer: '※ A portfolio redesign project. This is not the official HITEJINRO website.',
    total: 'Total',
    count: '',
    noResult: 'No results found. Try another keyword.',
    close: 'Close',
    translated: 'This content is available in Korean only.',
    ageTitle: 'Are you of legal drinking age?',
    ageDesc: 'This website contains information about alcoholic beverages\nand is intended for adults aged 19 and over.',
    ageYes: 'Yes, I am 19 or older',
    ageNo: 'No',
    ageDenied: 'Sorry, you must be 19 or older to enter.',
    list: 'Back to list',
    prev: 'Prev',
    next: 'Next',
    page: 'Page',
  },
} as const;

export type Dict = { [K in keyof (typeof DICT)['ko']]: string };
export function dict(lang: Lang): Dict {
  return DICT[lang];
}
