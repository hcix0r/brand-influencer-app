import React from 'react';

export default function WeeklyBarChart({ data = [] }) {
  const max = Math.max(1, ...data);
  const labels = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm text-gray-500">Weekly Performance</div>
        <div className="text-xs text-gray-400">Last 7 days</div>
      </div>
      <div className="weekly-bars">
        {data.map((v, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className="weekly-bar" style={{ height: `${(v / max) * 100}%` }} title={`${labels[i] || `Day ${i+1}`}: ${v}`} />
            <div className="text-[10px] text-gray-500">{labels[i] || i+1}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
