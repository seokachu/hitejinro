'use client';

const SITES = [
  { label: 'HITEJINRO (Official)', url: 'https://www.hitejinro.com' },
  { label: 'v1 Portfolio (2021)', url: 'v1' },
];

export default function FamilySites({ label }: { label: string }) {
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <label className="sr" htmlFor="family">
        {label}
      </label>
      <select
        id="family"
        defaultValue=""
        onChange={(e) => {
          const v = e.target.value;
          if (!v) return;
          const url = v === 'v1' ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/v1/index.html` : v;
          window.open(url, '_blank', 'noopener');
          e.target.value = '';
        }}
      >
        <option value="">{label}</option>
        {SITES.map((s) => (
          <option key={s.url} value={s.url}>
            {s.label}
          </option>
        ))}
      </select>
    </div>
  );
}
