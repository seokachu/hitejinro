import type { L } from '@/lib/i18n';

export const HISTORY: { range: string; title: L; desc: L; image: string; years: { year: string; items: L[] }[] }[] = [
  {
    range: '1924–1972',
    title: { ko: '창업기', en: 'Foundation' },
    desc: { ko: '진로와 하이트, 두 뿌리의 시작', en: 'Where our two roots began' },
    image: '/images/sub/factory_soju1.jpg',
    years: [
      { year: '1924', items: [{ ko: '진천양조상회 설립, 진로 소주 생산 시작', en: 'Jincheon Brewery founded; JINRO soju production begins' }] },
      { year: '1933', items: [{ ko: '조선맥주 설립 (하이트맥주의 전신)', en: 'Chosun Breweries founded (predecessor of Hite Brewery)' }] },
    ],
  },
  {
    range: '1973–1989',
    title: { ko: '도약기', en: 'Leap' },
    desc: { ko: '대한민국 대표 주류로', en: 'Becoming Korea’s signature drinks' },
    image: '/images/sub/factory_beer1.jpg',
    years: [
      { year: '1970s', items: [{ ko: '소주·맥주 생산 설비 확충', en: 'Expanded soju and beer production' }] },
      { year: '1980s', items: [{ ko: '해외 수출 본격화', en: 'Overseas exports take off' }] },
    ],
  },
  {
    range: '1990–2004',
    title: { ko: '성장기', en: 'Growth' },
    desc: { ko: '새로운 맛의 기준', en: 'Setting a new standard of taste' },
    image: '/images/sub/factory_soju3.jpg',
    years: [
      { year: '1993', items: [{ ko: '하이트 맥주 출시', en: 'HITE beer launched' }] },
      { year: '1998', items: [{ ko: '참이슬 출시 — 대나무 활성숯 정제', en: 'Chamisul launched — bamboo charcoal filtration' }] },
    ],
  },
  {
    range: '2005–',
    title: { ko: '글로벌 성장기', en: 'Global' },
    desc: { ko: '국민기업에서 세계기업으로', en: 'From a national favorite to a global company' },
    image: '/images/sub/factory_beer3.jpg',
    years: [
      { year: '2011', items: [{ ko: '하이트맥주·진로 통합, 하이트진로 출범', en: 'Hite Brewery and JINRO merge into HITEJINRO' }] },
      { year: '2019', items: [{ ko: '테라 출시', en: 'TERRA launched' }, { ko: '진로 뉴트로 재출시', en: 'JINRO relaunched in newtro style' }] },
      { year: '2024', items: [{ ko: '창립 100주년', en: '100th anniversary' }] },
    ],
  },
];

export const FACTORIES: { id: string; type: 'beer' | 'soju'; name: L; region: L; image: string; desc: L; products: L }[] = [
  { id: 'gangwon', type: 'beer', name: { ko: '강원 공장', en: 'Gangwon Plant' }, region: { ko: '강원도 홍천', en: 'Hongcheon, Gangwon' }, image: '/images/sub/factory_beer1.jpg', desc: { ko: '청정 자연 속에서 맥주를 생산하는 대표 맥주 공장입니다.', en: 'Our flagship brewery in the clean nature of Gangwon.' }, products: { ko: '테라, 하이트', en: 'TERRA, HITE' } },
  { id: 'jeonju', type: 'beer', name: { ko: '전주 공장', en: 'Jeonju Plant' }, region: { ko: '전라북도 완주', en: 'Wanju, Jeonbuk' }, image: '/images/sub/factory_beer2.jpg', desc: { ko: '호남 지역의 맥주 생산을 책임지는 공장입니다.', en: 'Producing beer for the Honam region.' }, products: { ko: '하이트, 필라이트', en: 'HITE, Filite' } },
  { id: 'masan', type: 'beer', name: { ko: '마산 공장', en: 'Masan Plant' }, region: { ko: '경상남도 창원', en: 'Changwon, Gyeongnam' }, image: '/images/sub/factory_beer3.jpg', desc: { ko: '영남 지역의 맥주 생산 거점입니다.', en: 'Our beer hub in the Yeongnam region.' }, products: { ko: '테라, 맥스', en: 'TERRA, MAX' } },
  { id: 'icheon', type: 'soju', name: { ko: '이천 공장', en: 'Icheon Plant' }, region: { ko: '경기도 이천', en: 'Icheon, Gyeonggi' }, image: '/images/sub/factory_soju1.jpg', desc: { ko: '참이슬을 생산하는 대표 소주 공장입니다.', en: 'Our flagship soju distillery producing Chamisul.' }, products: { ko: '참이슬, 진로', en: 'Chamisul, JINRO' } },
  { id: 'cheongwon', type: 'soju', name: { ko: '청주 공장', en: 'Cheongju Plant' }, region: { ko: '충청북도 청주', en: 'Cheongju, Chungbuk' }, image: '/images/sub/factory_soju2.jpg', desc: { ko: '중부권 소주 생산을 담당합니다.', en: 'Soju production for central Korea.' }, products: { ko: '참이슬, 과일리큐르', en: 'Chamisul, fruit liqueurs' } },
  { id: 'iksan', type: 'soju', name: { ko: '익산 공장', en: 'Iksan Plant' }, region: { ko: '전라북도 익산', en: 'Iksan, Jeonbuk' }, image: '/images/sub/factory_soju3.jpg', desc: { ko: '호남권 소주 생산 공장입니다.', en: 'Soju production for the Honam region.' }, products: { ko: '참이슬', en: 'Chamisul' } },
];

export const LOCATIONS: { key: string; label: L; name: L; address: L; tel: string; subway: L; bus: L; lat: number; lng: number }[] = [
  {
    key: 'hq',
    label: { ko: '본사', en: 'HQ' },
    name: { ko: '하이트진로 본사', en: 'HITEJINRO Headquarters' },
    address: { ko: '서울특별시 강남구 영동대로 714 하이트진로빌딩', en: 'HITEJINRO Bldg., 714 Yeongdong-daero, Gangnam-gu, Seoul' },
    tel: '02-3219-0114',
    subway: { ko: '7호선 청담역 인근', en: 'Near Cheongdam Station (Line 7)' },
    bus: { ko: '영동대로 정류장 이용', en: 'Yeongdong-daero bus stop' },
    lat: 37.52175013756986,
    lng: 127.05678885539172,
  },
];

export const BRANCHES: { name: L; address: L; tel: string }[] = [
  { name: { ko: '서울 지점', en: 'Seoul Branch' }, address: { ko: '서울특별시 (예시 주소)', en: 'Seoul (sample address)' }, tel: '02-000-0000' },
  { name: { ko: '부산 지점', en: 'Busan Branch' }, address: { ko: '부산광역시 (예시 주소)', en: 'Busan (sample address)' }, tel: '051-000-0000' },
  { name: { ko: '대구 지점', en: 'Daegu Branch' }, address: { ko: '대구광역시 (예시 주소)', en: 'Daegu (sample address)' }, tel: '053-000-0000' },
  { name: { ko: '광주 지점', en: 'Gwangju Branch' }, address: { ko: '광주광역시 (예시 주소)', en: 'Gwangju (sample address)' }, tel: '062-000-0000' },
  { name: { ko: '대전 지점', en: 'Daejeon Branch' }, address: { ko: '대전광역시 (예시 주소)', en: 'Daejeon (sample address)' }, tel: '042-000-0000' },
];
