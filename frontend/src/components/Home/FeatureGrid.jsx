import React from "react";

const features = [
  {
    title: "Smart matching",
    desc: "Audience, niche, and performance signals make sourcing creators effortless.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
        <path d="M4 12h16M4 7h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    title: "Pipeline tracker",
    desc: "From Contacted → Live with statuses, notes, and next steps.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
        <path d="M4 19l6-6 4 4 6-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Real-time reporting",
    desc: "Monitor spend, CTR, CPA, and progress — act on what works.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    title: "Simple collaboration",
    desc: "Share briefs, manage content approvals, and keep comms tidy.",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
        <path d="M8 12h8M6 8h12M10 16h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
];

function FeatureCard({ title, desc, icon }) {
  return (
    <div className="card p-5 h-full hover:shadow-card transition">
      <div className="inline-flex items-center gap-2 text-indigo-700 bg-indigo-50 rounded-full px-2.5 py-1 text-xs font-medium">
        <span className="text-indigo-600">{icon}</span>
        <span>{title}</span>
      </div>
      <p className="text-sm text-gray-600 mt-3">{desc}</p>
    </div>
  );
}

export default function FeatureGrid() {
  return (
    <section className="container-app py-10">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold">Everything you need — nothing you don’t</h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          Streamlined workflows to source, run, and measure creator campaigns from one modern dashboard.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {features.map((f) => (
          <FeatureCard key={f.title} {...f} />
        ))}
      </div>
    </section>
  );
}
