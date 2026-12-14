import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import AgeGate from '@/components/AgeGate';
import { Reveal, Toast, TopButton } from '@/components/Effects';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { dict, isLang, langParams } from '@/lib/i18n';
import { SITE_URL, asset } from '@/lib/site';
import '@/styles/tokens.css';
import '@/styles/globals.css';

export const dynamicParams = false;
export function generateStaticParams() {
  return langParams();
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL.replace(/\/hitejinro$/, '') || 'http://localhost:3000'),
  icons: { icon: asset('/images/favicon/android-icon-96x96.png'), apple: asset('/images/favicon/apple-icon-120x120.png') },
};
export const viewport: Viewport = { themeColor: '#0a3d6b', width: 'device-width', initialScale: 1 };

// 연령확인 통과 여부·JS 활성 여부를 페인트 전에 반영 (깜빡임 방지)
const BOOT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('age-ok')==='1'||/[?&]nogate/.test(location.search))d.classList.add('age-ok')}catch(e){d.classList.add('age-ok')}})();`;

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = dict(lang);
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
        <noscript>
          <style>{'.gate{display:none}html body{overflow:auto}'}</style>
        </noscript>
      </head>
      <body suppressHydrationWarning>
        <a className="skip" href="#main">
          {d.skip}
        </a>
        <AgeGate lang={lang} />
        <Header lang={lang} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer lang={lang} />
        <TopButton label={d.toTop} />
        <Toast />
        <Reveal />
      </body>
    </html>
  );
}
