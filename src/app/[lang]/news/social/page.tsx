import type { Metadata } from 'next';
import SubHero from '@/components/SubHero';
import { SOCIAL } from '@/content/news';
import { t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import { asset } from '@/lib/site';

const DESC = { ko: 'SNS에서 하이트진로를 만나보세요.', en: 'Follow HITEJINRO on social media.' };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, 'SNS', t(DESC, lang), 'news/social');
}

export default async function Social({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <SubHero lang={lang} group="news" current="news/social" desc={t(DESC, lang)} />
      <div className="wrap sub-body">
        <div className="socials">
          {SOCIAL.map((s) => (
            <a key={s.name} className="social reveal" href={s.url} target="_blank" rel="noopener noreferrer">
              <i style={{ background: s.color }} aria-hidden="true">
                {s.icon}
              </i>
              <b>{s.name}</b>
              <span>{t(s.desc, lang)}</span>
            </a>
          ))}
        </div>
        <div className="sns">
          {['insta1.png', 'insta2.png', 'insta3.png', 'insta4.png', 'insta5.png', 'insta6.png', 'social1.jpg', 'social3.jpg'].map((s, i) => (
            <a key={s} href={SOCIAL[0].url} target="_blank" rel="noopener noreferrer" className="reveal" data-label="Instagram">
              <img src={asset('/images/' + s)} alt={`${lang === 'ko' ? 'SNS 게시물' : 'Social post'} ${i + 1}`} loading="lazy" />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
