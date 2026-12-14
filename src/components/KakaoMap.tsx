'use client';

import { useEffect, useRef, useState } from 'react';
import { KAKAO_MAP_KEY } from '@/lib/site';

type KakaoNS = {
  maps: {
    load: (cb: () => void) => void;
    LatLng: new (lat: number, lng: number) => unknown;
    Map: new (el: HTMLElement, opts: { center: unknown; level: number }) => unknown;
    Marker: new (opts: { position: unknown; map: unknown }) => unknown;
  };
};
declare global {
  interface Window {
    kakao?: KakaoNS;
  }
}

let loader: Promise<KakaoNS> | null = null;
function loadKakao(): Promise<KakaoNS> {
  if (loader) return loader;
  loader = new Promise((resolve, reject) => {
    if (window.kakao?.maps) return window.kakao.maps.load(() => resolve(window.kakao!));
    const s = document.createElement('script');
    s.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_MAP_KEY}&autoload=false`;
    s.async = true;
    s.onload = () => (window.kakao?.maps ? window.kakao.maps.load(() => resolve(window.kakao!)) : reject(new Error('kakao')));
    s.onerror = () => reject(new Error('kakao'));
    document.head.appendChild(s);
  });
  loader.catch(() => (loader = null));
  return loader;
}

/** 카카오 지도 — 키 도메인 제한 등으로 실패하면 디자인 플레이스홀더 유지 */
export default function KakaoMap({ lat, lng, label, fallbackNote }: { lat: number; lng: number; label: string; fallbackNote: string }) {
  const el = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    loadKakao()
      .then((kakao) => {
        if (!alive || !el.current) return;
        const pos = new kakao.maps.LatLng(lat, lng);
        const map = new kakao.maps.Map(el.current, { center: pos, level: 3 });
        new kakao.maps.Marker({ position: pos, map });
        setReady(true);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [lat, lng]);

  return (
    <div className="map" role="img" aria-label={label}>
      <div ref={el} data-kakao="" style={{ opacity: ready ? 1 : 0 }} />
      {!ready && (
        <>
          <div className="pin">
            <b>{label}</b>
            <i></i>
          </div>
          <small>{fallbackNote}</small>
        </>
      )}
    </div>
  );
}
