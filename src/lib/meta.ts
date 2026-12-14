import type { Metadata } from 'next';
import { LANGS, type Lang } from './i18n';
import { SITE_URL, asset } from './site';

const SITE_NAME = { ko: '하이트진로', en: 'HITEJINRO' };

/** 페이지 공통 메타데이터 — title, description, canonical, hreflang, OG */
export function pageMeta(lang: Lang, title: string | null, description: string, path = ''): Metadata {
  const p = path.replace(/^\/+|\/+$/g, '');
  const url = (l: Lang) => `${SITE_URL}/${l}/${p ? p + '/' : ''}`;
  const full = title ? `${title} | ${SITE_NAME[lang]}` : `${SITE_NAME[lang]} — ${lang === 'ko' ? '맑고 청량한 100년' : 'A century of clarity'}`;
  return {
    title: full,
    description,
    alternates: {
      canonical: url(lang),
      languages: Object.fromEntries(LANGS.map((l) => [l, url(l)])),
    },
    openGraph: {
      title: full,
      description,
      url: url(lang),
      siteName: SITE_NAME[lang],
      locale: lang === 'ko' ? 'ko_KR' : 'en_US',
      type: 'website',
      images: [{ url: SITE_URL.replace(/\/hitejinro$/, '') + asset('/images/ogp.jpg') }],
    },
  };
}
