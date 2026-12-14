import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import SearchClient from '@/components/SearchClient';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import { href } from '@/lib/site';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return { ...pageMeta(lang, lang === 'ko' ? '검색' : 'Search', lang === 'ko' ? '사이트 통합 검색' : 'Site search', 'search'), robots: { index: false } };
}

export default async function Search({ params }: LangProps) {
  const lang = await getLang(params);
  const ko = lang === 'ko';
  return (
    <>
      <section className="sv">
        <div className="wrap" style={{ paddingBottom: 'var(--sp-7)' }}>
          <nav className="crumb" aria-label={ko ? '현재 위치' : 'Breadcrumb'}>
            <Link href={href(lang)}>HOME</Link>›<span aria-current="page">{ko ? '검색' : 'Search'}</span>
          </nav>
          <h1>{ko ? '통합 검색' : 'Search'}</h1>
          <p className="d">{ko ? '메뉴, 브랜드, 제품, 소식, FAQ를 한 번에 찾아보세요.' : 'Find pages, brands, products, news and FAQ at once.'}</p>
        </div>
      </section>
      <div className="wrap sub-body">
        <Suspense>
          <SearchClient lang={lang} />
        </Suspense>
      </div>
    </>
  );
}
