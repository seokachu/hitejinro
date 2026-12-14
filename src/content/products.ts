import type { L } from '@/lib/i18n';

export type ProductCategory = 'beer' | 'soju' | 'whiskey' | 'wine' | 'sake' | 'international' | 'etc';
export type Product = { name: L; category: ProductCategory; image: string };

export const PRODUCT_CATEGORIES: { key: ProductCategory | 'all'; label: L }[] = [
  { key: 'all', label: { ko: '전체', en: 'All' } },
  { key: 'beer', label: { ko: '맥주', en: 'Beer' } },
  { key: 'soju', label: { ko: '소주', en: 'Soju' } },
  { key: 'etc', label: { ko: '과일리큐르', en: 'Fruit Liqueur' } },
  { key: 'whiskey', label: { ko: '위스키', en: 'Whiskey' } },
  { key: 'wine', label: { ko: '와인', en: 'Wine' } },
  { key: 'sake', label: { ko: '사케', en: 'Sake' } },
  { key: 'international', label: { ko: '수입맥주', en: 'Imported Beer' } },
];

const p = (category: ProductCategory, n: number, ko: string, en: string): Product => ({
  category,
  name: { ko, en },
  image: `/images/sub/product/product_${category}_${String(n).padStart(2, '0')}.png`,
});

export const PRODUCTS: Product[] = [
  p('beer', 4, '테라', 'TERRA'),
  p('beer', 7, '하이트', 'HITE'),
  p('beer', 3, '필라이트', 'Filite'),
  p('beer', 2, '필라이트 후레쉬', 'Filite Fresh'),
  p('beer', 1, '필라이트 라들러', 'Filite Radler'),
  p('beer', 5, '맥스', 'MAX'),
  p('beer', 6, '스타우트', 'Stout'),
  p('beer', 8, '에스', 'S'),
  p('soju', 6, '참이슬 fresh', 'Chamisul Fresh'),
  p('soju', 5, '참이슬 오리지날', 'Chamisul Original'),
  p('soju', 3, '진로', 'JINRO'),
  p('soju', 4, '진로골드', 'JINRO Gold'),
  p('soju', 2, '일품진로', 'Ilpoom Jinro'),
  p('soju', 1, '일품진로 21년산', 'Ilpoom Jinro 21'),
  p('soju', 7, '참이슬 담금주', 'Chamisul for Infusion'),
  p('etc', 6, '메로나에 이슬', 'Melona Isul'),
  p('etc', 4, '청포도에 이슬', 'Green Grape Isul'),
  p('etc', 5, '자몽에 이슬', 'Grapefruit Isul'),
  p('etc', 2, '이슬톡톡 복숭아', 'Isul Tok Tok Peach'),
  p('etc', 3, '이슬톡톡 파인애플', 'Isul Tok Tok Pineapple'),
  p('etc', 1, '망고링고', 'Mango Ringo'),
  p('whiskey', 1, '더 클래스', 'The Class'),
  p('whiskey', 2, '더 클래스33', 'The Class 33'),
  p('whiskey', 3, '더 클래스1933', 'The Class 1933'),
  p('wine', 6, '진로 와인', 'JINRO Wine'),
  p('wine', 8, '진로 레드와인', 'JINRO Red Wine'),
  p('wine', 1, '메짜코로나 디노떼 레드 블렌드', 'Mezzacorona Dinotte Red Blend'),
  p('wine', 2, '미오네토 프로세코 브뤼', 'Mionetto Prosecco Brut'),
  p('wine', 3, '본투비와인', 'Born to be Wine'),
  p('wine', 4, '세구라 비우다스 에레다드 레세르바 브뤼', 'Segura Viudas Heredad Reserva Brut'),
  p('wine', 5, '제프 까렐 비스톨로지 블랑', 'Bistrologie Blanc by Jeff Carrel'),
  p('wine', 7, '카를로 사니 프리미티보 디 만두리아 리제르바', 'Carlo Sani Primitivo di Manduria Riserva'),
  p('sake', 1, '마보로시 준마이 긴죠', 'Maboroshi Junmai Ginjo'),
  p('sake', 2, '준마이 다이긴죠', 'Junmai Daiginjo'),
  p('sake', 3, '키쿠스이 준마이다이긴죠 겐슈 사카마이', 'Kikusui Junmai Daiginjo Genshu'),
  p('sake', 4, '키쿠스이 카라구치', 'Kikusui Karakuchi'),
  p('sake', 5, '다카시미즈 혼죠조', 'Takashimizu Honjozo'),
  p('international', 1, '기린이치방', 'Kirin Ichiban'),
  p('international', 2, '블랑', 'Blanc'),
  p('international', 3, '스컬핀 IPA', 'Sculpin IPA'),
  p('international', 4, '싱하', 'Singha'),
  p('international', 5, '펑크 IPA', 'Punk IPA'),
];

export const NEW_PRODUCTS: { name: L; desc: L; pc: string; mobile: string; tag: L; color: string }[] = [
  {
    name: { ko: '메로나에 이슬', en: 'Melona Isul' },
    desc: { ko: '달콤한 메로나 맛을 그대로 담은 과일리큐르. 상큼한 기분 맛있는 이슬.', en: 'A fruit liqueur with the sweet taste of Melona.' },
    pc: '/images/sub/new_product_1_pc.png',
    mobile: '/images/sub/new_product_1_mobile.png',
    tag: { ko: '과일리큐르', en: 'Fruit Liqueur' },
    color: '#e9f8ec',
  },
  {
    name: { ko: '이슬톡톡 X 레모나', en: 'Isul Tok Tok × Lemona' },
    desc: { ko: '상큼한 레몬 맛에 톡톡 터지는 탄산. 기분 좋게 발그레.', en: 'Zesty lemon with a fizzy pop.' },
    pc: '/images/sub/new_product_2_pc.png',
    mobile: '/images/sub/new_product_2_mobile.png',
    tag: { ko: '탄산주', en: 'Sparkling' },
    color: '#fff8d9',
  },
  {
    name: { ko: '맥주의 제왕 MAX', en: 'MAX, King of Beer' },
    desc: { ko: '100% 보리 맥주의 풍부한 맛과 크림 거품.', en: 'Rich all-barley taste with creamy foam.' },
    pc: '/images/sub/new_product_3_pc.png',
    mobile: '/images/sub/new_product_3_mobile.png',
    tag: { ko: '맥주', en: 'Beer' },
    color: '#fdf0e1',
  },
  {
    name: { ko: '아이셔에 이슬', en: 'Aisher Isul' },
    desc: { ko: '새콤달콤한 아이셔 맛 과일리큐르.', en: 'A sweet-and-sour Aisher fruit liqueur.' },
    pc: '/images/sub/new_product_4_pc.png',
    mobile: '/images/sub/new_product_4_mobile.png',
    tag: { ko: '과일리큐르', en: 'Fruit Liqueur' },
    color: '#f2f9e6',
  },
];
