import type { L } from '@/lib/i18n';

export type Faq = { cat: string; q: L; a: L };
export type FaqCat = { key: string; label: L };

export const FAQ_CATS: FaqCat[] = [
  { key: 'all', label: { ko: '전체', en: 'All' } },
  { key: 'product', label: { ko: '제품', en: 'Products' } },
  { key: 'complaint', label: { ko: '제품 불만', en: 'Complaints' } },
  { key: 'tour', label: { ko: '공장견학', en: 'Factory Tours' } },
  { key: 'web', label: { ko: '광고/웹사이트', en: 'Ads & Website' } },
  { key: 'etc', label: { ko: '기타', en: 'Other' } },
];

export const FAQ: Faq[] = [
  { cat: 'product', q: { ko: '참이슬 fresh와 참이슬 오리지날은 무엇이 다른가요?', en: 'What is the difference between Chamisul Fresh and Original?' }, a: { ko: '알코올 도수와 맛의 깔끔함에 차이가 있어요. 제품별 상세 정보는 브랜드 페이지에서 확인할 수 있어요.', en: 'They differ in alcohol content and crispness. See each brand page for details.' } },
  { cat: 'product', q: { ko: '제품의 유통기한은 어떻게 확인하나요?', en: 'How do I check the best-before date?' }, a: { ko: '맥주는 캔 바닥이나 병 라벨에 제조일자와 유통기한이 표시되어 있어요. 소주는 별도 유통기한이 없지만 직사광선을 피해 보관해주세요.', en: 'Beer shows its dates on the can bottom or bottle label. Soju has no expiry date but should be kept out of direct sunlight.' } },
  { cat: 'complaint', q: { ko: '제품에 이물질이 들어 있어요.', en: 'I found a foreign object in a product.' }, a: { ko: '불편을 드려 죄송합니다. 맥주 080-210-0150, 소주 080-022-3276(평일 09:00–18:00)으로 연락주시면 빠르게 도와드릴게요.', en: 'We apologize. Please call 080-210-0150 (beer) or 080-022-3276 (soju), weekdays 09:00–18:00.' } },
  { cat: 'complaint', q: { ko: '제품 교환이나 환불이 가능한가요?', en: 'Can I exchange or get a refund?' }, a: { ko: '구매처 또는 고객센터를 통해 제품 상태를 확인한 뒤 교환·환불을 도와드려요.', en: 'Please contact the store or our customer center so we can check the product.' } },
  { cat: 'tour', q: { ko: '공장 견학은 어떻게 신청하나요?', en: 'How do I book a factory tour?' }, a: { ko: '회사소개 > 공장소개에서 원하는 공장을 확인한 뒤 견학을 신청할 수 있어요.', en: 'Choose a plant under Company > Factories and apply for a tour.' } },
  { cat: 'tour', q: { ko: '견학 비용이 있나요?', en: 'Is there a fee for tours?' }, a: { ko: '공장 견학은 무료로 운영되며, 만 19세 이상만 시음에 참여할 수 있어요.', en: 'Tours are free. Tastings are for visitors aged 19 and over.' } },
  { cat: 'web', q: { ko: '광고 영상은 어디서 볼 수 있나요?', en: 'Where can I watch your ads?' }, a: { ko: '소식 > 광고 갤러리 또는 각 브랜드 페이지의 TV CF 탭에서 볼 수 있어요.', en: 'Visit News > Ad Gallery or the TV CF tab on each brand page.' } },
  { cat: 'web', q: { ko: '영문 사이트가 있나요?', en: 'Is there an English site?' }, a: { ko: '헤더의 KO / EN 버튼으로 언제든 영문으로 전환할 수 있어요.', en: 'Use the KO / EN toggle in the header at any time.' } },
  { cat: 'etc', q: { ko: '협찬이나 제휴는 어떻게 문의하나요?', en: 'How do I inquire about sponsorships?' }, a: { ko: '고객센터 > 1:1 문의에서 “기타” 유형으로 남겨주시면 담당 부서에서 연락드려요.', en: 'Leave a message under Support > Contact Us with the type “Other”.' } },
];

export const CAREER_FAQ: Faq[] = [
  { cat: 'apply', q: { ko: '채용 공고는 어디서 확인하나요?', en: 'Where are job openings posted?' }, a: { ko: '인재채용 > 채용절차 페이지와 채용 사이트에서 진행 중인 공고를 확인할 수 있어요.', en: 'See Careers > Process and our recruiting site.' } },
  { cat: 'apply', q: { ko: '중복 지원이 가능한가요?', en: 'Can I apply to multiple positions?' }, a: { ko: '한 채용 기간에는 하나의 직무에만 지원할 수 있어요.', en: 'You may apply to one position per recruiting period.' } },
  { cat: 'process', q: { ko: '전형 결과는 어떻게 알 수 있나요?', en: 'How will I receive results?' }, a: { ko: '각 전형 결과는 지원 시 입력한 이메일과 문자로 안내해 드려요.', en: 'Results are sent by email and text message.' } },
  { cat: 'process', q: { ko: '면접은 어떻게 진행되나요?', en: 'What is the interview like?' }, a: { ko: '실무 면접과 임원 면접 2단계로 진행돼요.', en: 'There are two rounds: team and executive interviews.' } },
];
export const CAREER_FAQ_CATS: FaqCat[] = [
  { key: 'all', label: { ko: '전체', en: 'All' } },
  { key: 'apply', label: { ko: '지원', en: 'Applying' } },
  { key: 'process', label: { ko: '전형', en: 'Process' } },
];
