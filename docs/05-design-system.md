# 디자인 시스템 v2

> 이전 단계: [04 와이어프레임](04-wireframe.md) · 다음 단계: `06-design-mockup` (디자인 시안)
> 토큰: [design-system/tokens.css](design-system/tokens.css) · 스타일 가이드: [design-system/index.html](design-system/index.html) (브라우저로 열기)

## 원칙
1. **역할 토큰만 사용**: 컴포넌트는 `--action`, `--text-muted` 같은 역할 토큰만 쓰고, HEX 값은 직접 쓰지 않는다
2. **접근성 우선**: 본문 텍스트 대비 4.5:1 이상, 키보드 포커스 링 3px, 모션 줄이기 설정 대응
3. **모바일 우선**: min-width 브레이크포인트, 유동 타이포

## v1 → v2 정리 요약

| 항목 | v1 (AS-IS) | v2 |
|---|---|---|
| 대표색 | `#0096d6` (텍스트에도 사용, 3.3:1) | `blue-600 #0078c8` (4.65:1). `#0096d6`은 장식 전용 |
| 컬러 체계 | 하드코딩 HEX, 배경 3종·에러 2종 중복 | Blue 10단계 + Neutral + Semantic 3종 + 역할 토큰 |
| 서체 | Noto Sans KR · Song Myung · Stylish | **Pretendard** 1종 (한·영 공통) |
| 타입 스케일 | 11단계 px | 9단계 rem, 큰 제목은 유동(clamp) |
| 간격 | 규칙 없음 | 4px 기반 10단계 |
| 브레이크포인트 | max-width 7개 | min-width 4개 (640·768·1024·1280) |
| 컨테이너 | 1170px 고정 | 1200px + 여백 16/24/40 |
| 라운드·그림자 | 제각각 | 라운드 5단계, 블루 톤 그림자 3단계, 글래스 |
| 모션 | 0.3s·0.5s·0.7s 혼용 | 150/300/600ms + ease-out, 모션 줄이기 대응 |

## 컬러 (대비: 흰 배경 기준)

| 토큰 | HEX | 용도 | 대비 |
|---|---|---|---|
| blue-50 | `#eaf6ff` | ice 섹션 배경 | — |
| blue-300 | `#7cc8f5` | 다크 배경 위 강조, 장식 | 딥블루 위 6.0:1 |
| blue-500 | `#0096d6` | v1 대표색, **장식 전용** | 3.32 ❌ |
| blue-600 | `#0078c8` | 브랜드 · 버튼 · 링크 | 4.65 ✅ |
| blue-700 | `#006bb3` | 호버, 연한 배경 위 텍스트 | 5.59 ✅ |
| blue-800 | `#0a3d6b` | 딥 블루, 다크 섹션, 기본 CTA | 11.1 ✅ |
| blue-900 | `#0d2236` | 본문 텍스트 | 16.16 ✅ |
| gray-600 | `#5b7186` | 보조 텍스트 | 5.06 ✅ |
| gray-400 | `#8a96a3` | 비활성 (텍스트 금지) | 3.01 ❌ |
| success / warning / error | `#167a4f` / `#9a5b00` / `#c62f2f` | 상태 | 5.3~5.5 ✅ |

## 타이포 스케일 (Pretendard)

| 토큰 | 크기 | 굵기 | 용도 |
|---|---|---|---|
| display | 40 → 84 (유동) | 300 + 900 | 메인 히어로 |
| h1 | 32 → 48 | 700 | 서브 페이지 제목 |
| h2 | 26 → 32 | 700 | 섹션 제목 |
| h3 / h4 | 24 / 20 | 700 | 카드·블록 제목 |
| lead / body | 18 / 16 | 400 | 리드 문장 / 본문 (행간 1.7) |
| small / caption | 14 / 12 | 400~700 | 날짜·메타 / 아이브로우 |

## 컴포넌트

| 컴포넌트 | 변형·상태 | 사용 템플릿 |
|---|---|---|
| Button | primary(딥블루) · brand · line · ghost · small · disabled | 전체 |
| Input · Checkbox | 기본 · focus · error(메시지 연결) | T5 |
| Tabs | pill(필터) · line(LNB·브랜드 탭) | T2~T7 |
| Accordion | 열림/닫힘, `aria-expanded` | T6 |
| Card | glass · news | T1, T3 |
| Chip | 카테고리 라벨 | T3 |
| Pagination · Breadcrumb | 현재 페이지 `aria-current` | T3, 서브 공통 |
| Modal | 연령 확인 · 영상 | T1, T4 |
| Section Dark | 수치·강조 섹션 | T1 |
| Header · Mega menu · Footer | 스크롤 시 숨김/표시, 모바일 드로어 | 공통 (시안 단계에서 상세화) |
