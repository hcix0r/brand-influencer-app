import React, { useMemo } from 'react';

const Icon = ({ name }) => {
  const base = "h-5 w-5";
  switch (name) {
    case 'spend':
      return (<svg className={base} viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>);
    case 'ctr':
      return (<svg className={base} viewBox="0 0 24 24" fill="none"><path d="M4 19l6-6 4 4 6-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>);
    case 'cpa':
      return (<svg className={base} viewBox="0 0 24 24" fill="none"><path d="M12 1v22M7 5h6a4 4 0 110 8H8a4 4 0 100 8h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>);
    default:
      return (<svg className={base} viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/></svg>);
  }
};

function Sparkline({ data = [], width = 100, height = 28, strokeWidth = 2 }) {
  const path = useMemo(() => {
    if (!data.length) return '';
    const max = Math.max(...data, 1);
    const min = Math.min(...data, 0);
    const span = Math.max(1, max - min);
    const stepX = width / Math.max(1, (data.length - 1));
    return data.map((v, i) => {
      const x = i * stepX;
      // y inverted for SVG (0 at top)
      const y = height - ((v - min) / span) * height;
      return `${i === 0 ? 'M' : 'L'}${x},${y}`;
    }).join(' ');
  }, [data, width, height]);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <path d={path} fill="none" stroke="currentColor" strokeWidth={strokeWidth} opacity="0.8" />
    </svg>
  );
}

export default function KPI({ label, value, suffix, icon, delta, sparklineData = [] }) {
  const good = delta == null ? null : delta >= 0;
  return (
    <div className="card p-5 shadow-soft hover:shadow-card transition">
      <div className="flex items-center justify-between">
        <div className="text-gray-500 text-sm">{label}</div>
        <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600"><Icon name={icon} /></div>
      </div>
      <div className="mt-2 text-2xl font-semibold tracking-tight">
        {value}{suffix ? <span className="text-gray-500 text-lg"> {suffix}</span> : null}
      </div>

      {/* Delta + sparkline */}
      <div className="mt-3 flex items-center justify-between">
        <div className="text-xs">
          {delta != null && (
            <span className={`px-2 py-0.5 rounded-full ${good ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
              {good ? '↑' : '↓'} {Math.abs(delta)}%
            </span>
          )}
        </div>
        <div className="text-indigo-600">
          <Sparkline data={sparklineData} width={80} height={26} />
        </div>
      </div>
    </div>
  );
}
