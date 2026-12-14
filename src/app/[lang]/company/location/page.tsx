import type { Metadata } from 'next';
import CopyButton from '@/components/CopyButton';
import KakaoMap from '@/components/KakaoMap';
import SubHero from '@/components/SubHero';
import Tabs from '@/components/Tabs';
import { BRANCHES, FACTORIES, LOCATIONS } from '@/content/company';
import { t } from '@/lib/i18n';
import { pageMeta } from '@/lib/meta';
import { getLang, type LangProps } from '@/lib/route';

const DESC = { ko: '하이트진로를 방문하는 방법을 안내해요.', en: 'How to find us.' };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  const lang = await getLang(params);
  return pageMeta(lang, lang === 'ko' ? '오시는 길' : 'Location', t(DESC, lang), 'company/location');
}

export default async function Location({ params }: LangProps) {
  const lang = await getLang(params);
  const ko = lang === 'ko';
  const hq = LOCATIONS[0];
  const addr = t(hq.address, lang);
  const mapUrl = `https://map.kakao.com/link/map/${encodeURIComponent(t(hq.name, lang))},${hq.lat},${hq.lng}`;
  const table = (rows: { name: string; address: string; tel?: string }[]) => (
    <div className="tbl-wrap" style={{ marginTop: 'var(--sp-6)' }}>
      <table className="tbl">
        <thead>
          <tr>
            <th scope="col">{ko ? '이름' : 'Name'}</th>
            <th scope="col">{ko ? '주소' : 'Address'}</th>
            {rows[0]?.tel !== undefined && <th scope="col">{ko ? '전화' : 'Phone'}</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td>{r.name}</td>
              <td>{r.address}</td>
              {r.tel !== undefined && <td>{r.tel}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      <SubHero lang={lang} group="company" current="company/location" desc={t(DESC, lang)} />
      <div className="wrap sub-body">
        <Tabs
          className="btabs"
          tabs={[
            {
              label: ko ? '본사' : 'HQ',
              content: (
                <div className="loc" style={{ marginTop: 'var(--sp-6)' }}>
                  <KakaoMap lat={hq.lat} lng={hq.lng} label={t(hq.name, lang)} fallbackNote={ko ? 'Kakao Map · 지도는 배포 도메인에서 표시돼요' : 'Kakao Map · shown on the deployed domain'} />
                  <div className="addr">
                    <div>
                      <p className="eyebrow">Head Office</p>
                      <h2>{t(hq.name, lang)}</h2>
                    </div>
                    <dl>
                      <dt>{ko ? '주소' : 'Address'}</dt>
                      <dd>{addr}</dd>
                      <dt>{ko ? '대표전화' : 'Phone'}</dt>
                      <dd>
                        <a href={`tel:${hq.tel.replaceAll('-', '')}`}>{hq.tel}</a>
                      </dd>
                      <dt>{ko ? '지하철' : 'Subway'}</dt>
                      <dd>{t(hq.subway, lang)}</dd>
                      <dt>{ko ? '버스' : 'Bus'}</dt>
                      <dd>{t(hq.bus, lang)}</dd>
                    </dl>
                    <div className="acts">
                      <CopyButton text={addr} label={ko ? '주소 복사' : 'Copy address'} done={ko ? '주소를 복사했어요' : 'Address copied'} />
                      <a className="btn btn-primary btn-sm" href={mapUrl} target="_blank" rel="noopener noreferrer">
                        {ko ? '지도 앱에서 보기' : 'Open in maps'} ↗
                      </a>
                    </div>
                  </div>
                </div>
              ),
            },
            { label: ko ? '지점' : 'Branches', content: table(BRANCHES.map((b) => ({ name: t(b.name, lang), address: t(b.address, lang), tel: b.tel }))) },
            { label: ko ? '공장' : 'Plants', content: table(FACTORIES.map((f) => ({ name: t(f.name, lang), address: t(f.region, lang) }))) },
          ]}
        />
      </div>
    </>
  );
}
