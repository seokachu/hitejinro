import type { Metadata } from 'next';
import SubHero from '@/components/SubHero';
import { STORIES } from '@/content/news';
import { t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import { asset } from '@/lib/site';

const DESC = { ko: '사랑받는 브랜드는 이렇게 만들어졌어요.', en: 'How our beloved brands were built.' };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, lang === 'ko' ? '성공사례' : 'Success Stories', t(DESC, lang), 'news/stories');
}

export default async function Stories({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <SubHero lang={lang} group="news" current="news/stories" desc={t(DESC, lang)} />
      <div className="wrap sub-body">
        <div className="stories">
          {STORIES.map((s) => (
            <article className="story reveal" key={s.brand.ko}>
              <div className="pic">
                <img src={asset(s.image)} alt="" loading="lazy" />
              </div>
              <div>
                <p className="eyebrow">{t(s.brand, lang)}</p>
                <h2>{t(s.title, lang)}</h2>
                <p>{t(s.desc, lang)}</p>
                <span className="chip">{t(s.stat, lang)}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
