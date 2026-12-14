import type { Metadata } from 'next';
import SubHero from '@/components/SubHero';
import VideoButton from '@/components/VideoButton';
import { ADS } from '@/content/news';
import { dict, t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import { asset } from '@/lib/site';

const DESC = { ko: '하이트진로 브랜드의 광고를 모아봤어요.', en: 'Commercials from our brands.' };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, lang === 'ko' ? '광고 갤러리' : 'Ad Gallery', t(DESC, lang), 'news/ads');
}

export default async function Ads({ params }: LangProps) {
  const lang = await getLang(params);
  const d = dict(lang);
  const ko = lang === 'ko';
  return (
    <>
      <SubHero lang={lang} group="news" current="news/ads" desc={t(DESC, lang)} />
      <div className="wrap sub-body">
        <div className="cfs lg">
          {ADS.map((a) => (
            <VideoButton
              key={a.title.ko}
              className="cf reveal"
              title={t(a.title, lang)}
              thumb={a.thumb}
              closeLabel={d.close}
              pendingLabel={ko ? '실제 광고 영상으로 교체 예정이에요' : 'The actual commercial will be embedded here'}
            >
              <img src={asset(a.thumb)} alt="" loading="lazy" />
              <small className="chip">
                {t(a.brand, lang)} · {a.year}
              </small>
              <span aria-hidden="true">▶</span>
              <em>{t(a.title, lang)}</em>
            </VideoButton>
          ))}
        </div>
      </div>
    </>
  );
}
