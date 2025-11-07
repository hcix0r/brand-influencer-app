import React from "react";

export default function PricingRow({ onPrimary }) {
  return (
    <section className="container-app py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Free teaser */}
        <div className="card p-6">
          <div className="text-sm text-gray-500">Starter</div>
          <div className="text-3xl font-bold mt-1">$0</div>
          <div className="text-sm text-gray-600">Get going fast</div>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>• Google sign-in</li>
            <li>• 1 brand workspace</li>
            <li>• Live mock data</li>
          </ul>
          <button onClick={onPrimary} className="btn btn-ghost w-full mt-5">Start free</button>
        </div>

        {/* Recommended */}
        <div className="card p-6 border-2 border-indigo-200">
          <div className="inline-flex items-center gap-2 text-indigo-700 bg-indigo-50 rounded-full px-2.5 py-1 text-xs font-medium">
            Recommended
          </div>
          <div className="text-3xl font-bold mt-2">$49</div>
          <div className="text-sm text-gray-600">Everything to run campaigns</div>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>• All Starter features</li>
            <li>• Creator pipeline</li>
            <li>• Reporting (CTR/CPA/Spend)</li>
          </ul>
          <button onClick={onPrimary} className="btn btn-primary w-full mt-5">Get started</button>
        </div>

        {/* Teams */}
        <div className="card p-6">
          <div className="text-sm text-gray-500">Teams</div>
          <div className="text-3xl font-bold mt-1">Custom</div>
          <div className="text-sm text-gray-600">Scale together</div>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>• Multi-workspace</li>
            <li>• SSO & roles</li>
            <li>• Advanced reporting</li>
          </ul>
          <button onClick={onPrimary} className="btn btn-ghost w-full mt-5">Talk to sales</button>
        </div>
      </div>
    </section>
  );
}
