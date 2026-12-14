'use client';

import { useRef } from 'react';
import { asset } from '@/lib/site';

type Props = {
  title: string;
  thumb: string;
  youtubeId?: string;
  className?: string;
  children: React.ReactNode;
  closeLabel: string;
  pendingLabel: string;
};

/** 광고 영상 버튼 + 모달(<dialog>) — youtubeId가 없으면 썸네일 + 안내 문구 */
export default function VideoButton({ title, thumb, youtubeId, className, children, closeLabel, pendingLabel }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button type="button" className={className} onClick={() => ref.current?.showModal()} aria-haspopup="dialog">
        {children}
      </button>
      <dialog
        ref={ref}
        className="vmodal"
        aria-label={title}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
      >
        <button className="x" onClick={close} aria-label={closeLabel}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <div className="frame">
          {youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
              title={title}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          ) : (
            <>
              <img src={asset(thumb)} alt="" />
              <div className="ph">
                <b>▶ {title}</b>
                <small>{pendingLabel}</small>
              </div>
            </>
          )}
        </div>
        <h2>{title}</h2>
      </dialog>
    </>
  );
}
