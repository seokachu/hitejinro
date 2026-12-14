import type { Metadata } from 'next';
import NewsList from '@/components/NewsList';
import SubHero from '@/components/SubHero';
import { findMenu } from '@/content/menu';
import { t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, lang === 'ko' ? '뉴스' : 'Newsroom', t(findMenu('news').desc, lang), 'news');
}

export default async function News({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <SubHero lang={lang} group="news" current="news" />
      <div className="wrap sub-body">
        <NewsList lang={lang} page={1} />
      </div>
    </>
  );
}
