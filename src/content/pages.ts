import type { L } from '@/lib/i18n';

type Link = { label: L; path: string };
export type Block =
  | { type: 'split'; eyebrow?: string; title: L; strong?: L; text: L[]; image: string; reverse?: boolean }
  | { type: 'cards'; eyebrow?: string; title?: L; cols?: number; items: { title: L; text: L; icon?: string; image?: string; link?: Link }[] }
  | { type: 'stats'; eyebrow?: string; title?: L; items: { value: L; label: L }[]; note?: L }
  | { type: 'steps'; eyebrow?: string; title?: L; items: { title: L; text: L }[] }
  | { type: 'table'; eyebrow?: string; title?: L; head: L[]; rows: L[][]; note?: L }
  | { type: 'banner'; title: L; text: L; link: Link }
  | { type: 'note'; text: L };

export type InfoPage = { group: string; path: string; desc?: L; blocks: Block[] };

const EXAMPLE: L = { ko: '※ 포트폴리오용 예시 콘텐츠입니다. 실제 수치·내용과 다를 수 있어요.', en: '※ Sample content for portfolio purposes. Figures may differ from actual data.' };

export const PAGES: InfoPage[] = [
  /* ───── 회사소개 ───── */
  {
    group: 'company',
    path: 'company',
    blocks: [
      {
        type: 'split',
        eyebrow: 'About',
        title: { ko: '국민기업에서', en: 'From a national favorite' },
        strong: { ko: '세계기업으로', en: 'to a global company' },
        text: [
          { ko: '1924년 진로, 1933년 조선맥주에서 시작한 두 뿌리가 2011년 하이트진로라는 하나의 이름이 되었습니다.', en: 'Two roots — JINRO (1924) and Chosun Breweries (1933) — became one name, HITEJINRO, in 2011.' },
          { ko: '맑고 깨끗한 술을 향한 100년의 고집으로, 이제 세계인의 식탁을 향합니다.', en: 'With a century of dedication to clean, clear drinks, we now set our sights on tables around the world.' },
        ],
        image: '/images/sub/sub1_1_1.png',
      },
      {
        type: 'stats',
        items: [
          { value: { ko: '1924', en: '1924' }, label: { ko: '창립', en: 'Founded' } },
          { value: { ko: '100+', en: '100+' }, label: { ko: '년의 역사', en: 'Years of history' } },
          { value: { ko: '2', en: '2' }, label: { ko: '맥주 · 소주 사업', en: 'Beer & Soju' } },
          { value: { ko: 'Global', en: 'Global' }, label: { ko: '해외 시장 진출', en: 'Overseas markets' } },
        ],
      },
      {
        type: 'cards',
        eyebrow: 'Vision',
        title: { ko: '하이트진로가 지키는 가치', en: 'Our values' },
        items: [
          { icon: '①', title: { ko: '품질', en: 'Quality' }, text: { ko: '원료부터 병입까지, 깨끗함을 타협하지 않아요.', en: 'No compromise on cleanliness, from ingredients to bottling.' } },
          { icon: '②', title: { ko: '도전', en: 'Challenge' }, text: { ko: '새로운 맛과 경험으로 시장을 이끌어요.', en: 'Leading the market with new tastes and experiences.' } },
          { icon: '③', title: { ko: '상생', en: 'Together' }, text: { ko: '고객·파트너·지역사회와 함께 성장해요.', en: 'Growing with customers, partners and communities.' } },
        ],
      },
      {
        type: 'cards',
        eyebrow: 'Explore',
        title: { ko: '더 알아보기', en: 'Learn more' },
        items: [
          { image: '/images/company1.png', title: { ko: '연혁', en: 'History' }, text: { ko: '1924년부터 이어온 100년의 기록', en: 'A hundred years since 1924' }, link: { label: { ko: '연혁 보기', en: 'View history' }, path: 'company/history' } },
          { image: '/images/company2.png', title: { ko: '공장소개', en: 'Factories' }, text: { ko: '맥주·소주가 만들어지는 곳', en: 'Where our beer and soju are made' }, link: { label: { ko: '공장 보기', en: 'View factories' }, path: 'company/factory' } },
          { image: '/images/company3.png', title: { ko: '오시는 길', en: 'Location' }, text: { ko: '본사·지점·공장 위치 안내', en: 'HQ, branches and plants' }, link: { label: { ko: '위치 보기', en: 'View map' }, path: 'company/location' } },
        ],
      },
    ],
  },

  /* ───── 브랜드 · 주류 가이드 ───── */
  {
    group: 'brands',
    path: 'brands/guide',
    desc: { ko: '더 맛있고 건강하게 즐기는 방법을 알려드려요.', en: 'Tips for enjoying drinks better and more responsibly.' },
    blocks: [
      {
        type: 'cards',
        eyebrow: 'Serving',
        title: { ko: '맛있게 즐기는 온도', en: 'Best serving temperature' },
        items: [
          { icon: '🍺', title: { ko: '맥주 4–6℃', en: 'Beer 4–6℃' }, text: { ko: '차갑게 보관해 마시기 직전에 따르면 탄산과 청량감이 살아나요.', en: 'Keep it cold and pour right before drinking for the best fizz.' } },
          { icon: '🥃', title: { ko: '소주 6–8℃', en: 'Soju 6–8℃' }, text: { ko: '살짝 차갑게 마시면 깔끔하고 부드러운 맛이 좋아요.', en: 'Slightly chilled soju tastes clean and smooth.' } },
          { icon: '🍑', title: { ko: '과일리큐르 4–6℃', en: 'Fruit liqueur 4–6℃' }, text: { ko: '얼음과 함께 마시면 달콤함이 더 산뜻해져요.', en: 'Serve over ice for a fresher sweetness.' } },
        ],
      },
      {
        type: 'steps',
        eyebrow: 'Pouring',
        title: { ko: '맥주 잘 따르는 4단계', en: 'Pour a perfect beer in 4 steps' },
        items: [
          { title: { ko: '잔 준비', en: 'Prepare' }, text: { ko: '깨끗하고 물기 없는 잔', en: 'A clean, dry glass' } },
          { title: { ko: '45도 기울이기', en: 'Tilt 45°' }, text: { ko: '잔을 기울여 천천히', en: 'Pour slowly at an angle' } },
          { title: { ko: '세우기', en: 'Straighten' }, text: { ko: '절반쯤에서 잔을 세워요', en: 'Straighten halfway' } },
          { title: { ko: '거품 3cm', en: '3cm foam' }, text: { ko: '탄산을 지켜주는 거품', en: 'Foam keeps the fizz' } },
        ],
      },
      {
        type: 'banner',
        title: { ko: '건전한 음주 문화', en: 'Drink responsibly' },
        text: { ko: '미성년자 음주와 음주운전은 법으로 금지되어 있어요. 적정량을 지켜주세요.', en: 'Underage drinking and drunk driving are prohibited by law. Please drink in moderation.' },
        link: { label: { ko: 'FAQ 보기', en: 'View FAQ' }, path: 'support' },
      },
    ],
  },

  /* ───── ESG ───── */
  {
    group: 'esg',
    path: 'esg',
    blocks: [
      {
        type: 'split',
        eyebrow: 'ESG',
        title: { ko: '깨끗한 술을 만드는 마음으로', en: 'With the same care we put into clean drinks,' },
        strong: { ko: '깨끗한 내일을', en: 'a cleaner tomorrow' },
        text: [{ ko: '환경(E)·사회(S)·지배구조(G) 전 영역에서 책임 있는 기업이 되기 위해 노력합니다.', en: 'We strive to be responsible across Environment, Social and Governance.' }],
        image: '/images/brand_bg_1.png',
      },
      {
        type: 'cards',
        items: [
          { icon: 'E', title: { ko: '환경', en: 'Environment' }, text: { ko: '친환경 패키지, 에너지 효율 개선, 수자원 보호', en: 'Eco packaging, energy efficiency, water stewardship' }, link: { label: { ko: '경영·인증방침', en: 'Policies' }, path: 'esg/policy' } },
          { icon: 'S', title: { ko: '사회', en: 'Social' }, text: { ko: '지역사회 나눔, 스포츠 후원, 동반성장', en: 'Community giving, sports sponsorship, shared growth' }, link: { label: { ko: '사회공헌', en: 'Social contribution' }, path: 'esg/csr' } },
          { icon: 'G', title: { ko: '지배구조', en: 'Governance' }, text: { ko: '투명한 경영과 공정한 거래', en: 'Transparent management and fair trade' }, link: { label: { ko: 'IR 정보', en: 'Investors' }, path: 'esg/ir' } },
        ],
      },
      { type: 'note', text: EXAMPLE },
    ],
  },
  {
    group: 'esg',
    path: 'esg/policy',
    blocks: [
      {
        type: 'cards',
        eyebrow: 'Policy',
        title: { ko: '경영 방침', en: 'Management policies' },
        cols: 2,
        items: [
          { icon: '⚖', title: { ko: '윤리경영', en: 'Ethics' }, text: { ko: '정직과 공정을 바탕으로 모든 이해관계자와 신뢰를 쌓아요.', en: 'Building trust with all stakeholders through honesty and fairness.' } },
          { icon: '🌿', title: { ko: '환경경영', en: 'Environment' }, text: { ko: '생산 전 과정의 환경 영향을 줄이기 위해 노력해요.', en: 'Reducing environmental impact across production.' } },
          { icon: '🛡', title: { ko: '안전보건', en: 'Safety & Health' }, text: { ko: '임직원과 협력사의 안전을 최우선으로 생각해요.', en: 'Safety of employees and partners comes first.' } },
          { icon: '✓', title: { ko: '품질경영', en: 'Quality' }, text: { ko: '원료부터 출고까지 엄격하게 관리해요.', en: 'Strict control from ingredients to shipment.' } },
        ],
      },
      {
        type: 'table',
        eyebrow: 'Certification',
        title: { ko: '인증 현황', en: 'Certifications' },
        head: [{ ko: '구분', en: 'Area' }, { ko: '인증', en: 'Certification' }, { ko: '내용', en: 'Description' }],
        rows: [
          [{ ko: '품질', en: 'Quality' }, { ko: 'ISO 9001', en: 'ISO 9001' }, { ko: '품질경영시스템', en: 'Quality management system' }],
          [{ ko: '환경', en: 'Environment' }, { ko: 'ISO 14001', en: 'ISO 14001' }, { ko: '환경경영시스템', en: 'Environmental management system' }],
          [{ ko: '안전보건', en: 'Safety' }, { ko: 'ISO 45001', en: 'ISO 45001' }, { ko: '안전보건경영시스템', en: 'Occupational health & safety' }],
          [{ ko: '식품안전', en: 'Food safety' }, { ko: 'FSSC 22000', en: 'FSSC 22000' }, { ko: '식품안전경영시스템', en: 'Food safety system' }],
        ],
        note: EXAMPLE,
      },
    ],
  },
  {
    group: 'esg',
    path: 'esg/csr',
    blocks: [
      {
        type: 'split',
        eyebrow: 'Together',
        title: { ko: '함께 나누는', en: 'Sharing' },
        strong: { ko: '맑은 마음', en: 'a clear heart' },
        text: [{ ko: '지역사회와 이웃을 위한 다양한 나눔 활동을 이어가고 있어요.', en: 'We continue a range of activities for our neighbors and communities.' }],
        image: '/images/company2.png',
      },
      {
        type: 'cards',
        title: { ko: '주요 활동', en: 'Key programs' },
        items: [
          { image: '/images/blog.png', title: { ko: '지역사회 지원', en: 'Community support' }, text: { ko: '복지기관 차량·물품 지원', en: 'Vehicles and supplies for welfare centers' } },
          { image: '/images/blog1.png', title: { ko: '임직원 봉사', en: 'Employee volunteering' }, text: { ko: '하천 정화, 나눔 봉사활동', en: 'Stream clean-ups and volunteer work' } },
          { image: '/images/blog2.png', title: { ko: '재난 구호', en: 'Disaster relief' }, text: { ko: '재난 지역 생수 지원', en: 'Bottled water for disaster areas' } },
        ],
      },
      { type: 'note', text: EXAMPLE },
    ],
  },
  {
    group: 'esg',
    path: 'esg/sports',
    blocks: [
      {
        type: 'split',
        eyebrow: 'Sports',
        title: { ko: '땀 흘리는 모든 순간을', en: 'Cheering every moment' },
        strong: { ko: '응원합니다', en: 'of effort' },
        text: [{ ko: '골프·마라톤 등 다양한 스포츠와 선수들을 후원하며 건강한 문화를 만들어요.', en: 'We sponsor athletes and sports such as golf and marathons to build a healthy culture.' }],
        image: '/images/sub/people_info_bg2.jpg',
      },
      {
        type: 'cards',
        items: [
          { icon: '⛳', title: { ko: '골프', en: 'Golf' }, text: { ko: '골프 대회 개최 및 선수 후원', en: 'Tournaments and player sponsorship' } },
          { icon: '🏃', title: { ko: '마라톤', en: 'Marathon' }, text: { ko: '시민 참여 마라톤 후원', en: 'Community marathon sponsorship' } },
          { icon: '⚽', title: { ko: '생활체육', en: 'Community sports' }, text: { ko: '지역 생활체육 활성화', en: 'Promoting local community sports' } },
        ],
      },
      { type: 'note', text: EXAMPLE },
    ],
  },
  {
    group: 'esg',
    path: 'esg/partnership',
    blocks: [
      {
        type: 'steps',
        eyebrow: 'Shared Growth',
        title: { ko: '협력사와 함께 성장해요', en: 'Growing with our partners' },
        items: [
          { title: { ko: '공정거래', en: 'Fair trade' }, text: { ko: '공정거래 자율준수 프로그램 운영', en: 'Fair trade compliance program' } },
          { title: { ko: '금융 지원', en: 'Financing' }, text: { ko: '협력사 대금 조기 지급', en: 'Early payment to partners' } },
          { title: { ko: '역량 강화', en: 'Capability' }, text: { ko: '품질·안전 교육 지원', en: 'Quality and safety training' } },
          { title: { ko: '소통', en: 'Communication' }, text: { ko: '정기 간담회와 고충 처리', en: 'Regular meetings and grievance channel' } },
        ],
      },
      {
        type: 'banner',
        title: { ko: '공정거래 관련 제보', en: 'Report a fair trade issue' },
        text: { ko: '불공정 거래 관련 제보는 1:1 문의로 접수해주세요.', en: 'Please report unfair practices via our contact form.' },
        link: { label: { ko: '1:1 문의', en: 'Contact us' }, path: 'support/inquiry' },
      },
      { type: 'note', text: EXAMPLE },
    ],
  },
  {
    group: 'esg',
    path: 'esg/ir',
    blocks: [
      {
        type: 'cards',
        eyebrow: 'Investors',
        title: { ko: '투자자 정보', en: 'Investor information' },
        items: [
          { icon: '📈', title: { ko: '주가 정보', en: 'Stock' }, text: { ko: '유가증권시장 상장 (종목코드 000080)', en: 'Listed on KOSPI (000080)' } },
          { icon: '📄', title: { ko: '전자공시', en: 'Disclosures' }, text: { ko: '사업·감사보고서 등 공시 자료는 DART에서 확인할 수 있어요.', en: 'Business and audit reports are available on DART.' }, link: { label: { ko: 'DART 바로가기', en: 'Go to DART' }, path: 'https://dart.fss.or.kr' } },
          { icon: '🏛', title: { ko: '지배구조', en: 'Governance' }, text: { ko: '이사회 중심의 투명한 의사결정', en: 'Transparent, board-led decision-making' } },
        ],
      },
      {
        type: 'table',
        title: { ko: 'IR 자료실', en: 'IR library' },
        head: [{ ko: '구분', en: 'Type' }, { ko: '제목', en: 'Title' }, { ko: '등록일', en: 'Date' }],
        rows: [
          [{ ko: '실적', en: 'Earnings' }, { ko: '분기 실적 발표 자료 (예시)', en: 'Quarterly earnings (sample)' }, { ko: '2026.11.05', en: '2026.11.05' }],
          [{ ko: '실적', en: 'Earnings' }, { ko: '반기 실적 발표 자료 (예시)', en: 'Half-year earnings (sample)' }, { ko: '2026.08.06', en: '2026.08.06' }],
          [{ ko: '공시', en: 'Filing' }, { ko: '정기 주주총회 소집 공고 (예시)', en: 'AGM notice (sample)' }, { ko: '2026.03.02', en: '2026.03.02' }],
        ],
        note: EXAMPLE,
      },
    ],
  },

  /* ───── 인재채용 ───── */
  {
    group: 'careers',
    path: 'careers',
    blocks: [
      {
        type: 'split',
        eyebrow: 'People',
        title: { ko: '다음 100년을', en: 'Shaping the next' },
        strong: { ko: '함께 빚을 사람', en: 'hundred years, together' },
        text: [{ ko: '맑은 생각과 뜨거운 열정으로 새로운 내일을 만드는 사람을 기다립니다.', en: 'We look for people with clear minds and warm passion to create a new tomorrow.' }],
        image: '/images/sub/people_info_bg1.jpg',
      },
      {
        type: 'cards',
        eyebrow: 'Talent',
        title: { ko: '하이트진로 인재상', en: 'Who we look for' },
        items: [
          { image: '/images/sub/people_info_01.jpg', title: { ko: '도전하는 사람', en: 'Challenger' }, text: { ko: '익숙함에 머무르지 않고 새로운 길을 찾아요.', en: 'Never settles; always finds a new way.' } },
          { image: '/images/sub/people_info_02.jpg', title: { ko: '전문성을 갖춘 사람', en: 'Professional' }, text: { ko: '자기 분야에서 최고가 되기 위해 노력해요.', en: 'Strives to be the best in their field.' } },
          { image: '/images/sub/people_info_03.jpg', title: { ko: '함께하는 사람', en: 'Team player' }, text: { ko: '동료를 존중하고 함께 성과를 만들어요.', en: 'Respects colleagues and achieves together.' } },
        ],
      },
    ],
  },
  {
    group: 'careers',
    path: 'careers/jobs',
    blocks: [
      {
        type: 'cards',
        eyebrow: 'Jobs',
        title: { ko: '직무 소개', en: 'Job families' },
        items: [
          { icon: '📣', title: { ko: '영업', en: 'Sales' }, text: { ko: '유통 채널과 거래처를 관리하고 시장을 넓혀요.', en: 'Manage channels and accounts to grow the market.' } },
          { icon: '💡', title: { ko: '마케팅', en: 'Marketing' }, text: { ko: '브랜드 전략과 캠페인을 기획해요.', en: 'Plan brand strategy and campaigns.' } },
          { icon: '🏭', title: { ko: '생산', en: 'Production' }, text: { ko: '공장에서 최고의 품질로 제품을 만들어요.', en: 'Make products at the highest quality.' } },
          { icon: '🔬', title: { ko: 'R&D', en: 'R&D' }, text: { ko: '새로운 맛과 기술을 연구해요.', en: 'Research new tastes and technologies.' } },
          { icon: '🌏', title: { ko: '해외사업', en: 'Global' }, text: { ko: '해외 시장 진출과 수출을 담당해요.', en: 'Lead overseas expansion and exports.' } },
          { icon: '📊', title: { ko: '경영지원', en: 'Corporate' }, text: { ko: '재무·인사·IT 등 회사 운영을 지원해요.', en: 'Finance, HR, IT and more.' } },
        ],
      },
    ],
  },
  {
    group: 'careers',
    path: 'careers/process',
    blocks: [
      {
        type: 'steps',
        eyebrow: 'Process',
        title: { ko: '채용 절차', en: 'Hiring process' },
        items: [
          { title: { ko: '서류 전형', en: 'Application' }, text: { ko: '온라인 지원서 접수', en: 'Submit online application' } },
          { title: { ko: '인적성 검사', en: 'Assessment' }, text: { ko: '직무 적합성 확인', en: 'Aptitude test' } },
          { title: { ko: '면접 전형', en: 'Interviews' }, text: { ko: '실무 · 임원 면접', en: 'Team and executive interviews' } },
          { title: { ko: '최종 합격', en: 'Offer' }, text: { ko: '건강검진 후 입사', en: 'Health check, then onboarding' } },
        ],
      },
      {
        type: 'banner',
        title: { ko: '채용 공고 확인', en: 'See open positions' },
        text: { ko: '진행 중인 채용은 공식 채용 사이트에서 확인해주세요.', en: 'Please check the official recruiting site for openings.' },
        link: { label: { ko: '공식 사이트', en: 'Official site' }, path: 'https://www.hitejinro.com' },
      },
      { type: 'note', text: EXAMPLE },
    ],
  },
  {
    group: 'careers',
    path: 'careers/benefits',
    blocks: [
      {
        type: 'cards',
        eyebrow: 'Benefits',
        title: { ko: '복리후생', en: 'Benefits' },
        cols: 4,
        items: [
          { icon: '🏠', title: { ko: '생활 안정', en: 'Living' }, text: { ko: '주거·학자금 지원', en: 'Housing and tuition support' } },
          { icon: '🩺', title: { ko: '건강', en: 'Health' }, text: { ko: '종합 건강검진', en: 'Annual health check' } },
          { icon: '🌴', title: { ko: '휴식', en: 'Rest' }, text: { ko: '휴양시설·장기근속 휴가', en: 'Resorts and long-service leave' } },
          { icon: '📚', title: { ko: '성장', en: 'Growth' }, text: { ko: '직무·어학 교육', en: 'Job and language training' } },
        ],
      },
      { type: 'note', text: EXAMPLE },
    ],
  },
];

export function getPage(path: string) {
  const p = PAGES.find((x) => x.path === path);
  if (!p) throw new Error('page not found: ' + path);
  return p;
}
