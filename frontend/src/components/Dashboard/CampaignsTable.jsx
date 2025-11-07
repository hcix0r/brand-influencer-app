import React from 'react';

function daysLeft(endDate) {
  const end = new Date(endDate);
  const now = new Date();
  const diff = Math.ceil((end - now) / (1000 * 60 * 60 * 24));
  if (diff < 0) return { label: 'Ended', tone: 'badge-gray' };
  if (diff === 0) return { label: 'Ends today', tone: 'badge-yellow' };
  if (diff <= 5) return { label: `${diff} days left`, tone: 'badge-yellow' };
  return { label: `${diff} days left`, tone: 'badge-green' };
}

export default function CampaignsTable({ rows = [] }) {
  return (
    <div className="card p-5 overflow-x-auto">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm text-gray-500">Campaigns</div>
        <div className="text-xs text-gray-400">{rows.length} total</div>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th className="pr-4">Name</th>
            <th className="pr-4">Budget / Spend</th>
            <th className="pr-4 w-64">Progress</th>
            <th className="pr-4">CTR</th>
            <th className="pr-4">Ends</th>
          </tr>
        </thead>
        <tbody className="[&>tr:nth-child(even)]:bg-white/60">
          {rows.map(r => {
            const pct = Math.min(100, Math.round((r.spend / r.budget) * 100));
            const tone = pct < 60 ? 'bg-indigo-500' : pct < 90 ? 'bg-emerald-500' : 'bg-rose-500';
            const end = daysLeft(r.endDate);
            return (
              <tr key={r.id} className="border-t border-gray-100">
                <td className="py-3 pr-4 font-medium">{r.name}</td>
                <td className="py-3 pr-4 whitespace-nowrap">${r.spend.toLocaleString()} / ${r.budget.toLocaleString()}</td>
                <td className="py-3 pr-4">
                  <div className="progress">
                    <div className={tone} style={{ width: `${pct}%` }} />
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{pct}% spent</div>
                </td>
                <td className="py-3 pr-4">{r.ctr}%</td>
                <td className="py-3 pr-4"><span className={`badge ${end.tone}`}>{end.label}</span></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
