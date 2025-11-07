import React from "react";

const logos = [
  { name: "Aster", short: "AS" },
  { name: "Northpeak", short: "NP" },
  { name: "Delta Labs", short: "DL" },
  { name: "Lumio", short: "LM" },
  { name: "Revo", short: "RV" },
  { name: "Nimbus", short: "NB" },
];

export default function LogoCloud() {
  return (
    <section className="container-app py-10">
      <div className="text-center text-sm text-gray-500 mb-6">Trusted by growing brands</div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {logos.map((l) => (
          <div
            key={l.name}
            className="card p-4 text-center text-gray-600 hover:shadow-card transition"
            title={l.name}
          >
            <div className="mx-auto h-10 w-10 rounded-lg bg-gray-100 grid place-items-center font-semibold">
              {l.short}
            </div>
            <div className="text-xs mt-2">{l.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
