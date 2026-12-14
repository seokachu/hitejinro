import type { Metadata } from 'next';
import NewsList from '@/components/NewsList';
import SubHero from '@/components/SubHero';
import { findMenu } from '@/content/menu';
import { NEWS, NEWS_PER_PAGE } from '@/content/news';
import { t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang } from '@/lib/route';

type Props = { params: Promise<{ lang: string; n: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  const pages = Math.ceil(NEWS.length / NEWS_PER_PAGE);
  return Array.from({ length: Math.max(0, pages - 1) }, (_, i) => ({ n: String(i + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await getLang(params);
  const { n } = await params;
  return pageMeta(lang, `${lang === 'ko' ? '뉴스' : 'Newsroom'} ${n}`, t(findMenu('news').desc, lang), `news/page/${n}`);
}

export default async function NewsPage({ params }: Props) {
  const lang = await getLang(params);
  const { n } = await params;
  return (
    <>
      <SubHero lang={lang} group="news" current="news" />
      <div className="wrap sub-body">
        <NewsList lang={lang} page={Number(n)} />
      </div>
    </>
  );
}
