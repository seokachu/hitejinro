import type { Metadata } from 'next';
import { findMenu } from '@/content/menu';
import { getPage } from '@/content/pages';
import { t, type Lang } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import Blocks from './Blocks';
import SubHero from './SubHero';

function titleOf(path: string, lang: Lang) {
  const p = getPage(path);
  const g = findMenu(p.group);
  const item = g.items.find((i) => i.path === path);
  return { title: item ? t(item.label, lang) : t(g.label, lang), desc: t(p.desc ?? g.desc, lang) };
}

/** 정보형 페이지 팩토리 — content/pages.ts 의 블록을 렌더 */
export function makeInfoPage(path: string) {
  async function generateMetadata({ params }: LangProps): Promise<Metadata> {
    const lang = await getLang(params);
    const { title, desc } = titleOf(path, lang);
    return pageMeta(lang, title, desc, path);
  }
  async function Page({ params }: LangProps) {
    const lang = await getLang(params);
    const p = getPage(path);
    const { desc } = titleOf(path, lang);
    return (
      <>
        <SubHero lang={lang} group={p.group} current={path} desc={desc} />
        <div className="wrap sub-body">
          <Blocks blocks={p.blocks} lang={lang} />
        </div>
      </>
    );
  }
  return { generateMetadata, Page };
}
