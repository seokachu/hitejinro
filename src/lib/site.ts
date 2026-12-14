import type { Lang } from './i18n';

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const SITE_URL = 'https://seokachu.github.io' + BASE_PATH;

/** public 폴더 정적 파일 경로 (basePath 포함) — <img src>용 */
export function asset(path: string): string {
  return BASE_PATH + (path.startsWith('/') ? path : '/' + path);
}

/** 언어 경로 — next/link가 basePath를 붙여주므로 여기선 붙이지 않음 */
export function href(lang: Lang, path = ''): string {
  const p = path.replace(/^\/+|\/+$/g, '');
  return `/${lang}/${p ? p + '/' : ''}`;
}

/** Kakao 지도 JS 키 (v1에서 사용하던 키, 도메인 제한) */
export const KAKAO_MAP_KEY = process.env.NEXT_PUBLIC_KAKAO_MAP_KEY ?? '0faf0a6c4f46485578cfab2308033186';

/** Formspree 엔드포인트 — 비어 있으면 데모 모드(전송 없이 완료 화면) */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? '';
