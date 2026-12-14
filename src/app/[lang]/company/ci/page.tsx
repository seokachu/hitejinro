import type { Metadata } from 'next';
import SubHero from '@/components/SubHero';
import { t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';
import { asset } from '@/lib/site';

const DESC = { ko: '하이트진로의 얼굴, CI를 소개해요.', en: 'Our corporate identity.' };
const COLORS = [
  { name: 'Deep Blue', hex: '#0A3D6B', role: { ko: '메인 · 신뢰', en: 'Primary · Trust' } },
  { name: 'Fresh Blue', hex: '#0078C8', role: { ko: '포인트 · 청량', en: 'Accent · Fresh' } },
  { name: 'Sky', hex: '#7CC8F5', role: { ko: '보조 · 맑음', en: 'Support · Clear' } },
  { name: 'Ice', hex: '#EAF6FF', role: { ko: '배경', en: 'Background' } },
];

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, 'CI', t(DESC, lang), 'company/ci');
}

export default async function CI({ params }: LangProps) {
  const lang = await getLang(params);
  const ko = lang === 'ko';
  return (
    <>
      <SubHero lang={lang} group="company" current="company/ci" desc={t(DESC, lang)} />
      <div className="wrap sub-body">
        <section className="blk split reveal">
          <div>
            <p className="eyebrow">Symbol</p>
            <h2>
              {ko ? '맑고 깨끗한' : 'Clear and clean,'}
              <br />
              <b>{ko ? '하이트진로' : 'HITEJINRO'}</b>
            </h2>
            <p>{ko ? '두 회사의 역사가 하나로 만나 세계로 뻗어가는 의지를 담았어요.' : 'It captures two histories becoming one and reaching out to the world.'}</p>
          </div>
          <div className="ci-logo">
            <img src={asset('/images/logo.png')} alt={ko ? '하이트진로 로고' : 'HITEJINRO logo'} />
          </div>
        </section>
        <section className="blk">
          <div className="sec-head reveal">
            <div>
              <p className="eyebrow">Color</p>
              <h2>{ko ? '컬러 시스템' : 'Color system'}</h2>
            </div>
          </div>
          <div className="swatches">
            {COLORS.map((c) => (
              <div className="swatch reveal" key={c.hex}>
                <i style={{ background: c.hex }} />
                <div>
                  <b>{c.name}</b>
                  <code>{c.hex}</code>
                  <span>{t(c.role, lang)}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="note">{ko ? '※ v2 리뉴얼 디자인 시스템 기준 컬러예요.' : '※ Colors from the v2 redesign system.'}</p>
        </section>
      </div>
    </>
  );
}
