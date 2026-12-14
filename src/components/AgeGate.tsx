'use client';

import { useState } from 'react';
import { dict, type Lang } from '@/lib/i18n';

/** 연령 확인 — 표시 여부는 <head> 인라인 스크립트가 html.age-ok 클래스로 제어(깜빡임 방지) */
export default function AgeGate({ lang }: { lang: Lang }) {
  const d = dict(lang);
  const [denied, setDenied] = useState(false);
  const yes = () => {
    try {
      sessionStorage.setItem('age-ok', '1');
    } catch {}
    document.documentElement.classList.add('age-ok');
  };
  return (
    <div className="gate" role="dialog" aria-modal="true" aria-labelledby="gateT">
      <div className="m">
        <div className="logo">
          HITE<span>JINRO</span>
        </div>
        <h2 id="gateT">{d.ageTitle}</h2>
        <p style={{ whiteSpace: 'pre-line' }}>{d.ageDesc}</p>
        <div className="row">
          <button className="btn btn-primary" onClick={yes} autoFocus>
            {d.ageYes}
          </button>
          <button className="btn btn-line" onClick={() => setDenied(true)}>
            {d.ageNo}
          </button>
        </div>
        {denied && (
          <p className="no-msg" role="alert">
            {d.ageDenied}
          </p>
        )}
      </div>
    </div>
  );
}
