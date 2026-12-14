import type { Metadata } from 'next';
import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import VideoButton from '@/components/VideoButton';
import { NEWS, SOCIAL } from '@/content/news';
import { dict, t, type Lang } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import { asset, href } from '@/lib/site';

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, null, lang === 'ko' ? '참이슬, 테라, 진로 — 1924년부터 이어온 하이트진로의 맑고 청량한 이야기.' : 'Chamisul, TERRA, JINRO — the clear and refreshing story of HITEJINRO since 1924.');
}

const Arrow = () => <span aria-hidden="true">↗</span>;

export default async function Home({ params }: LangProps) {
  const lang: Lang = await getLang(params);
  const d = dict(lang);
  const ko = lang === 'ko';
  const latest = NEWS.find((n) => n.category === 'press')!;
  return (
    <>
      <HeroSlider lang={lang} />

      <section className="sec">
        <div className="wrap">
          <div className="sec-head reveal">
            <div>
              <p className="eyebrow">Hot Click</p>
              <h2>{ko ? <>지금 <b>하이트진로</b>에서는</> : <>What&apos;s new at <b>HITEJINRO</b></>}</h2>
            </div>
            <Link className="more" href={href(lang, 'news')}>
              {ko ? '소식 전체보기' : 'All news'} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="bento">
            <VideoButton
              className="tile big reveal"
              title={ko ? '진로 이즈 백 캠페인' : 'JINRO Is Back campaign'}
              thumb="/images/social1.jpg"
              closeLabel={d.close}
              pendingLabel={ko ? '실제 광고 영상으로 교체 예정이에요' : 'The actual commercial will be embedded here'}
            >
              <img src={asset('/images/social1.jpg')} alt="" />
              <span className="play" aria-hidden="true">▶</span>
              <span className="go" aria-hidden="true">↗</span>
              <small>CAMPAIGN</small>
              <h3 style={{ textAlign: 'left' }}>{ko ? <>두꺼비와 함께하는<br />진로 이즈 백 캠페인</> : <>JINRO Is Back<br />with the toad</>}</h3>
            </VideoButton>
            <Link className="tile light reveal" href={href(lang, 'brands/new')}>
              <img src={asset('/images/sub/new_product_1_pc.png')} alt="" style={{ objectFit: 'contain', objectPosition: 'right center', background: '#eef9f2' }} />
              <span className="go" style={{ background: 'rgba(13,34,54,.08)' }}><Arrow /></span>
              <small style={{ color: 'var(--text-brand)' }}>NEW</small>
              <h3>{ko ? '신제품 소식' : 'New products'}</h3>
            </Link>
            <Link className="tile reveal" href={href(lang, `news/${latest.id}`)}>
              <img src={asset('/images/news_1.png')} alt="" />
              <span className="go"><Arrow /></span>
              <small>PRESS</small>
              <h3>{t(latest.title, lang)}</h3>
            </Link>
            <Link className="tile solid reveal" href={href(lang, 'esg')}>
              <span className="go"><Arrow /></span>
              <small>ESG</small>
              <h3>{ko ? <>함께 만드는<br />깨끗한 내일</> : <>A cleaner<br />tomorrow, together</>}</h3>
            </Link>
            <Link className="tile reveal" href={href(lang, 'careers')}>
              <img src={asset('/images/company1.png')} alt="" />
              <span className="go"><Arrow /></span>
              <small>CAREERS</small>
              <h3>{ko ? '인재채용' : 'Careers'}</h3>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec sns-bg">
        <div className="wrap">
          <div className="sec-head reveal">
            <div>
              <p className="eyebrow">Social</p>
              <h2>{ko ? '오늘의' : "Today's"} <b>@hitejinro</b></h2>
            </div>
            <Link className="more" href={href(lang, 'news/social')}>
              {ko ? 'SNS 전체보기' : 'All channels'} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="sns">
            {['insta1.png', 'insta2.png', 'insta3.png', 'insta4.png'].map((s, i) => {
              const ch = SOCIAL[[0, 0, 1, 3][i]];
              return (
                <a key={s} href={ch.url} target="_blank" rel="noopener noreferrer" className="reveal" data-label={ch.name}>
                  <img src={asset('/images/' + s)} alt={`${ko ? '하이트진로 SNS 게시물' : 'HITEJINRO social post'} ${i + 1} (${ch.name})`} loading="lazy" />
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
