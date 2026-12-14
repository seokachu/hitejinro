'use client';

import { useId, useRef, useState } from 'react';

/** 접근성 탭 (WAI-ARIA Tabs, 좌우 화살표 이동) */
export default function Tabs({
  tabs,
  className = 'btabs',
  listWrap,
  panelClass,
}: {
  tabs: { label: string; content: React.ReactNode }[];
  className?: string;
  /** 탭 리스트를 감쌀 래퍼 클래스 (예: 'wrap') */
  listWrap?: string;
  panelClass?: string;
}) {
  const id = useId();
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const n = (on + d + tabs.length) % tabs.length;
    setOn(n);
    refs.current[n]?.focus();
  };
  const list = (
    <div className={className} role="tablist" onKeyDown={onKey}>
      {tabs.map((tb, i) => (
        <button
          key={tb.label}
          ref={(el) => {
            refs.current[i] = el;
          }}
          role="tab"
          id={`${id}t${i}`}
          aria-selected={on === i}
          aria-controls={`${id}p${i}`}
          tabIndex={on === i ? 0 : -1}
          onClick={() => setOn(i)}
        >
          {tb.label}
        </button>
      ))}
    </div>
  );
  return (
    <>
      {listWrap ? <div className={listWrap}>{list}</div> : list}
      {tabs.map((tb, i) => (
        <div key={tb.label} role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={on !== i} className={panelClass} tabIndex={0}>
          {tb.content}
        </div>
      ))}
    </>
  );
}
