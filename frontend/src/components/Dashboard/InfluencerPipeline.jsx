import React, { useMemo } from 'react';

const statusClass = (s) => ({
  'Contacted':'badge badge-blue',
  'Negotiating':'badge badge-yellow',
  'Contract Sent':'badge badge-purple',
  'Live':'badge badge-green',
  'Shortlisted':'badge badge-gray'
}[s] || 'badge badge-gray');

const Avatar = ({ name }) => {
  const initials = (name || 'U').split(' ').map(s => s[0]).slice(0,2).join('').toUpperCase();
  return (
    <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 grid place-items-center font-semibold">{initials}</div>
  );
};

export default function InfluencerPipeline({ items = [], onStatusClick }) {
  const counts = useMemo(() => {
    const map = {};
    for (const it of items) map[it.status] = (map[it.status] || 0) + 1;
    return map;
  }, [items]);

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm text-gray-500">Influencer Pipeline</div>
        <div className="text-xs text-gray-400">
          {Object.entries(counts).map(([k, v]) => (
            <span key={k} className="mr-2">{k}: <span className="font-medium text-gray-600">{v}</span></span>
          ))}
        </div>
      </div>
      <ul className="divide-y divide-gray-100">
        {items.map(i => (
          <li key={i.id} className="py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar name={i.name} />
              <div>
                <div className="font-medium leading-tight">{i.name}</div>
                <div className="text-xs text-gray-500">{i.channel}</div>
              </div>
            </div>
            <button
              className={statusClass(i.status)}
              onClick={() => onStatusClick && onStatusClick(i.status)}
              title="Filter campaigns by this status"
            >
              {i.status}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
