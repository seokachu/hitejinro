import Link from 'next/link';
import { dict, type Lang } from '@/lib/i18n';
import { asset, href } from '@/lib/site';
import FamilySites from './FamilySites';

export default function Footer({ lang }: { lang: Lang }) {
  const d = dict(lang);
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="top">
          <div>
            <div className="logo">
              HITE<span style={{ color: 'var(--blue-300)' }}>JINRO</span>
            </div>
            <div className="links">
              <Link href={href(lang, 'privacy')} className="b">
                {d.privacy}
              </Link>
              <Link href={href(lang, 'privacy') + '#email'}>{d.emailReject}</Link>
              <Link href={href(lang, 'esg/policy')}>{d.ethics}</Link>
              <Link href={href(lang, 'esg/partnership')}>{d.fairTrade}</Link>
            </div>
          </div>
          <FamilySites label={d.family} />
        </div>
        <div className="bottom">
          <p>
            {d.address}
            <br />© HITEJINRO. All rights reserved.
            <br />
            {d.disclaimer}
          </p>
          <a href={asset('/v1/index.html')} className="v1">
            {d.v1} ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
