import Link from 'next/link';
import { findMenu } from '@/content/menu';
import { t, type Lang } from '@/lib/i18n';
import { asset, href } from '@/lib/site';

type Props = {
  lang: Lang;
  group: string;
  /** 현재 메뉴 경로 (LNB 활성 표시) */
  current: string;
  title?: string;
  desc?: string;
  image?: string;
};

/** 서브 비주얼 — 브레드크럼 + 제목 + LNB */
export default function SubHero({ lang, group, current, title, desc, image }: Props) {
  const g = findMenu(group);
  const item = g.items.find((i) => i.path === current);
  const h1 = title ?? (item ? t(item.label, lang) : t(g.label, lang));
  return (
    <section className={`sv${image ? ' has-bg' : ''}`} style={image ? ({ '--sv-img': `url(${asset(image)})` } as React.CSSProperties) : undefined}>
      <div className="wrap">
        <nav className="crumb" aria-label={lang === 'ko' ? '현재 위치' : 'Breadcrumb'}>
          <Link href={href(lang)}>HOME</Link>›<Link href={href(lang, g.path)}>{t(g.label, lang)}</Link>›<span aria-current="page">{h1}</span>
        </nav>
        <h1>{h1}</h1>
        <p className="d">{desc ?? t(g.desc, lang)}</p>
        <nav className="lnb" aria-label={`${t(g.label, lang)} ${lang === 'ko' ? '메뉴' : 'menu'}`}>
          {g.items.map((it) => (
            <Link key={it.path} href={href(lang, it.path)} aria-current={it.path === current ? 'page' : undefined}>
              {t(it.label, lang)}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
