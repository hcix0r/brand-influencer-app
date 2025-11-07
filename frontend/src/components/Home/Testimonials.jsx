import React from "react";

const items = [
  {
    quote:
      "We launched our seasonal drop with 12 creators in one week. The dashboard made it dead simple.",
    name: "Amara K.",
    role: "Growth Lead, Aster",
  },
  {
    quote:
      "Our CPA dropped 27% after we doubled-down on the creators that the reports highlighted.",
    name: "Luis R.",
    role: "Head of Performance, Delta Labs",
  },
  {
    quote:
      "The pipeline view gave us clarity across outreach, contracts, and live content.",
    name: "Maya C.",
    role: "Brand Manager, Lumio",
  },
];

export default function Testimonials() {
  return (
    <section className="container-app py-12">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-semibold">Loved by modern marketing teams</h3>
        <p className="text-gray-600 mt-1">Real results from brands who run creator programs at scale.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((t, idx) => (
          <figure key={idx} className="card p-5 shadow-card">
            <blockquote className="text-gray-800">{t.quote}</blockquote>
            <figcaption className="text-sm text-gray-600 mt-3">
              <span className="font-medium">{t.name}</span> — {t.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
