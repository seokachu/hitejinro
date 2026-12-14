'use client';

import { toast } from './Effects';

export default function CopyButton({ text, label, done, className = 'btn btn-line btn-sm' }: { text: string; label: string; done: string; className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        const p = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
        p.then(
          () => toast(done),
          () => toast(text),
        );
      }}
    >
      {label}
    </button>
  );
}
