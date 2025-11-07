import React, { useEffect, useMemo, useState } from 'react';
import api from '../api';
import KPI from '../components/Dashboard/KPI';
import WeeklyBarChart from '../components/Dashboard/WeeklyBarChart';
import InfluencerPipeline from '../components/Dashboard/InfluencerPipeline';
import CampaignsTable from '../components/Dashboard/CampaignsTable';

const fallback = {
  overview: { spend: 48250, ctr: 3.4, cpa: 18.9, activeCampaigns: 7, weekly: [12,18,10,22,16,25,19] },
  influencers: [
    { id: 'i1', name: 'Alex Rivera', channel: '@alexr', status: 'Contacted' },
    { id: 'i2', name: 'Maya Chen', channel: '@mayamakes', status: 'Negotiating' },
    { id: 'i3', name: 'Sam Patel', channel: '@sampatel', status: 'Contract Sent' },
    { id: 'i4', name: 'Jordan Lee', channel: '@jordanlee', status: 'Live' },
    { id: 'i5', name: 'Priya Nair', channel: '@priyanair', status: 'Shortlisted' },
  ],
  campaigns: [
    { id: 'c1', name: 'Holiday Push', budget: 20000, spend: 13500, ctr: 2.8, startDate: '2025-11-01', endDate: '2025-12-10' },
    { id: 'c2', name: 'Winter Warmers', budget: 15000, spend: 9800, ctr: 3.9, startDate: '2025-10-15', endDate: '2025-11-25' },
    { id: 'c3', name: 'New Year Hype', budget: 30000, spend: 4200, ctr: 4.1, startDate: '2025-12-20', endDate: '2026-01-10' },
  ],
};

function classNames(...xs){ return xs.filter(Boolean).join(' '); }
const isEnded = (endDate) => new Date(endDate) < new Date();

export default function BrandDashboard() {
  // data
  const [overview, setOverview] = useState(fallback.overview);
  const [influencers, setInfluencers] = useState(fallback.influencers);
  const [campaigns, setCampaigns] = useState(fallback.campaigns);
  const [loading, setLoading] = useState(true);
  const [usedFallback, setUsedFallback] = useState(false);

  // ui state
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all'); // all | live | ended | negotiating | contacted
  const [sortBy, setSortBy] = useState('endDate'); // endDate | spend | budget | ctr | name
  const [sortDir, setSortDir] = useState('asc');   // asc | desc
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [{ data: o }, { data: c }, { data: inf }] = await Promise.all([
        api.get('/brand/overview'),
        api.get('/brand/campaigns'),
        api.get('/brand/influencers'),
      ]);
      setOverview(o); setCampaigns(c); setInfluencers(inf);
      setUsedFallback(false);
    } catch {
      setUsedFallback(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  // derived: campaigns filtered + sorted
  const filteredCampaigns = useMemo(() => {
    let rows = [...campaigns];
    const query = q.trim().toLowerCase();
    if (query) {
      rows = rows.filter(r =>
        r.name.toLowerCase().includes(query) ||
        String(r.ctr).includes(query) ||
        String(r.budget).includes(query) ||
        String(r.spend).includes(query)
      );
    }
    if (status !== 'all') {
      if (status === 'ended') rows = rows.filter(r => isEnded(r.endDate));
      if (status === 'live') rows = rows.filter(r => !isEnded(r.endDate));
    }
    rows.sort((a, b) => {
      const dir = sortDir === 'asc' ? 1 : -1;
      const val = (key, x) => key === 'name' ? x.name.toLowerCase() : x[key];
      const A = sortBy === 'endDate' ? new Date(a.endDate).getTime() : val(sortBy, a);
      const B = sortBy === 'endDate' ? new Date(b.endDate).getTime() : val(sortBy, b);
      if (A < B) return -1 * dir;
      if (A > B) return  1 * dir;
      return 0;
    });
    return rows;
  }, [campaigns, q, status, sortBy, sortDir]);

  // pagination
  const total = filteredCampaigns.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const pageRows = filteredCampaigns.slice(start, start + pageSize);

  // KPI deltas vs previous week approximation
  const weekly = overview.weekly || [];
  const last = weekly[weekly.length - 1] ?? 0;
  const prev = weekly[weekly.length - 2] ?? last;
  const pctDelta = (curr, prev) => {
    const base = prev === 0 ? (curr === 0 ? 0 : 100) : ((curr - prev) / Math.abs(prev)) * 100;
    return Math.round(base * 10) / 10;
  };
  const deltas = {
    spend: pctDelta(overview.spend, overview.spend * 0.92), // naive demo calc
    ctr: pctDelta(overview.ctr, Math.max(0.1, overview.ctr - 0.3)),
    cpa: pctDelta(Math.max(0.1, overview.cpa - 0.5), overview.cpa) * -1, // lower is better → invert
    active: pctDelta(overview.activeCampaigns, Math.max(1, overview.activeCampaigns - 1)),
  };

  // CSV export
  const exportCSV = () => {
    const header = ['Name','Budget','Spend','CTR','Start Date','End Date'];
    const lines = filteredCampaigns.map(r =>
      [r.name, r.budget, r.spend, r.ctr, r.startDate, r.endDate]
        .map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')
    );
    const csv = [header.join(','), ...lines].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'campaigns.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  // quick chip
  const Chip = ({ value, label }) => (
    <button
      onClick={() => { setStatus(value); setPage(1); }}
      className={classNames(
        'px-3 py-1.5 rounded-full text-sm border transition',
        status === value ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white/70 border-gray-200 hover:bg-white'
      )}
    >
      {label}
    </button>
  );

  // loading skeleton
  const Skeleton = ({ className }) => (
    <div className={classNames('animate-pulse bg-gray-200 rounded-lg', className)} />
  );

  return (
    <div className="space-y-6">
      {/* Header / Actions */}
      <section className="card p-6 shadow-card">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Brand Dashboard</h1>
            <p className="text-sm text-gray-600">
              Overview of performance, pipeline, and campaigns.
              {usedFallback && <span className="ml-2 text-amber-600">Using fallback data (backend unreachable)</span>}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <input
                value={q}
                onChange={(e) => { setQ(e.target.value); setPage(1); }}
                placeholder="Search campaigns…"
                className="px-3 py-2 rounded-xl border w-60 focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
              <select
                className="px-3 py-2 rounded-xl border bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
                value={`${sortBy}:${sortDir}`}
                onChange={(e) => {
                  const [b, d] = e.target.value.split(':');
                  setSortBy(b); setSortDir(d);
                }}
              >
                <option value="endDate:asc">End date ↑</option>
                <option value="endDate:desc">End date ↓</option>
                <option value="spend:desc">Spend ↓</option>
                <option value="spend:asc">Spend ↑</option>
                <option value="budget:desc">Budget ↓</option>
                <option value="budget:asc">Budget ↑</option>
                <option value="ctr:desc">CTR ↓</option>
                <option value="ctr:asc">CTR ↑</option>
                <option value="name:asc">Name A–Z</option>
                <option value="name:desc">Name Z–A</option>
              </select>
            </div>
            <button onClick={exportCSV} className="btn btn-outline btn-pill btn-sm">Export CSV</button>
            <button onClick={fetchAll} className="btn btn-gradient btn-pill btn-sm">Refresh</button>
          </div>
        </div>

        {/* Quick filters */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Chip value="all" label="All" />
          <Chip value="live" label="Live" />
          <Chip value="ended" label="Ended" />
          <Chip value="negotiating" label="Negotiating" />
          <Chip value="contacted" label="Contacted" />
        </div>
      </section>

      {/* KPI row with deltas + sparklines */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {loading ? (
          <>
            <Skeleton className="h-28" /><Skeleton className="h-28" />
            <Skeleton className="h-28" /><Skeleton className="h-28" />
          </>
        ) : (
          <>
            <KPI label="Total Spend" value={`$${overview.spend.toLocaleString()}`} icon="spend"
                 delta={deltas.spend} sparklineData={overview.weekly} />
            <KPI label="CTR" value={overview.ctr} suffix="%" icon="ctr"
                 delta={deltas.ctr} sparklineData={overview.weekly} />
            <KPI label="CPA" value={`$${overview.cpa}`} icon="cpa"
                 delta={deltas.cpa} sparklineData={overview.weekly} />
            <KPI label="Active Campaigns" value={overview.activeCampaigns} icon="campaigns"
                 delta={deltas.active} sparklineData={overview.weekly} />
          </>
        )}
      </section>

      {/* Chart + pipeline */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          {loading ? <Skeleton className="h-60" /> : <WeeklyBarChart data={overview.weekly} />}
        </div>
        <div>
          {loading ? (
            <Skeleton className="h-60" />
          ) : (
            <InfluencerPipeline
              items={influencers}
              onStatusClick={(s) => {
                // map real statuses to quick filters
                if (s === 'Live') setStatus('live');
                else if (s === 'Negotiating' || s === 'Contacted' || s === 'Contract Sent' || s === 'Shortlisted') setStatus('all');
                setPage(1);
              }}
            />
          )}
        </div>
      </section>

      {/* Campaigns table + pagination */}
      <section className="space-y-3">
        {loading ? (
          <div className="card p-6">
            <Skeleton className="h-6 w-32 mb-4" />
            <Skeleton className="h-12 mb-2" />
            <Skeleton className="h-12 mb-2" />
            <Skeleton className="h-12" />
          </div>
        ) : filteredCampaigns.length === 0 ? (
          <div className="card p-8 text-center">
            <div className="mx-auto h-10 w-10 rounded-full bg-indigo-100 text-indigo-600 grid place-items-center mb-3">🔎</div>
            <h3 className="text-lg font-semibold">No campaigns match your filters</h3>
            <p className="text-sm text-gray-600">Try clearing the search or switching the quick filters.</p>
            <div className="mt-4 flex gap-2 justify-center">
              <button onClick={() => { setQ(''); setStatus('all'); setPage(1); }} className="btn btn-outline btn-pill btn-sm">Clear filters</button>
              <button onClick={fetchAll} className="btn btn-gradient btn-pill btn-sm">Refresh data</button>
            </div>
          </div>
        ) : (
          <>
            <CampaignsTable rows={pageRows} />
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-sm text-gray-600">
                Showing <span className="font-medium">{start + 1}</span>–<span className="font-medium">{Math.min(start + pageSize, total)}</span> of <span className="font-medium">{total}</span>
              </div>
              <div className="flex items-center gap-2">
                <select
                  className="px-2 py-1.5 rounded-lg border bg-white text-sm"
                  value={pageSize}
                  onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }}
                >
                  {[5,10,20,50].map(n => <option key={n} value={n}>{n} / page</option>)}
                </select>
                <div className="flex items-center gap-2">
                  <button disabled={currentPage<=1} onClick={() => setPage(p => Math.max(1, p-1))} className="btn btn-outline btn-sm btn-pill disabled:opacity-60">Prev</button>
                  <div className="text-sm">Page {currentPage} / {totalPages}</div>
                  <button disabled={currentPage>=totalPages} onClick={() => setPage(p => Math.min(totalPages, p+1))} className="btn btn-outline btn-sm btn-pill disabled:opacity-60">Next</button>
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
