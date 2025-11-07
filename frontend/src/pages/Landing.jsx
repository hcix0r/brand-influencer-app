import React from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  

  const stats = [
    { label: "Verified Influencers", value: "4.9K+", gradient: "from-indigo-500 to-blue-400" },
    { label: "Active Brands", value: "1.2K+", gradient: "from-purple-500 to-pink-400" },
    { label: "Successful Collaborations", value: "3K+", gradient: "from-emerald-500 to-lime-400" },
  ];

  const features = [
    { title: "Smart Matching", desc: "Audience, niche, and performance signals to find perfect-fit creators." },
    { title: "Pipeline Tracking", desc: "From Contacted → Live with statuses, notes, and next steps." },
    { title: "Real-time Reporting", desc: "Monitor spend, CTR, and CPA — act on what works." },
  ];

  // ✅ All HTTPS Unsplash URLs that work in localhost / React dev
  const heroImages = [
    "https://images.unsplash.com/photo-1605340021829-aa85e1e9e2cb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=735",
    "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1603217039863-aa0c865404f7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1935",
    "https://images.unsplash.com/photo-1660600579781-d48239c3208c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=685",
    "https://images.unsplash.com/photo-1575936123452-b67c3203c357?auto=format&fit=crop&w=900&q=80",
  ];

  const logos = [
    { name: "Aster", img: "https://dummyimage.com/120x40/ebeef5/1f2937&text=ASTER" },
    { name: "Northpeak", img: "https://dummyimage.com/120x40/ebeef5/1f2937&text=NORTHPEAK" },
    { name: "Delta Labs", img: "https://dummyimage.com/120x40/ebeef5/1f2937&text=DELTA" },
    { name: "Lumio", img: "https://dummyimage.com/120x40/ebeef5/1f2937&text=LUMIO" },
    { name: "Revo", img: "https://dummyimage.com/120x40/ebeef5/1f2937&text=REVO" },
    { name: "Nimbus", img: "https://dummyimage.com/120x40/ebeef5/1f2937&text=NIMBUS" },
  ];

  const testimonials = [
    {
      quote: "We launched our seasonal drop with 12 creators in a week. The dashboard made it dead simple.",
      name: "Amara K.",
      role: "Growth Lead, Aster",
      avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=300&q=80",
    },
    {
      quote: "Our CPA dropped 27% after doubling-down on creators the reports highlighted.",
      name: "Luis R.",
      role: "Head of Performance, Delta Labs",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
    },
    {
      quote: "The pipeline view gave us clarity across outreach, contracts, and live content.",
      name: "Maya C.",
      role: "Brand Manager, Lumio",
      avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=300&q=80",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* HERO: copy + photo collage */}
      <section className="container-app pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Copy */}
          <div className="lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 text-indigo-700 bg-indigo-50 rounded-full px-3 py-1 text-xs font-medium mb-5">
              <span>New</span> <span>React 19 + Google OAuth</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold leading-tight tracking-tight">
              Discover <span className="italic text-indigo-600">Collabs</span> that convert
            </h1>
            <p className="text-lg text-gray-600 max-w-xl mt-4">
              Connect brands and influencers for meaningful collaborations, managed in one beautiful dashboard.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
  onClick={() => navigate("/brand/auth")}
  className="btn btn-gradient btn-pill btn-lg btn-glow"
>
  Continue as Brand
</button>

<button
  onClick={() => navigate("/influencer/auth")}
  className="btn btn-outline btn-pill btn-lg"
>
  I’m an Influencer
</button>


            </div>
          </div>

          {/* Photo collage */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-3 gap-3">
              <img className="rounded-2xl shadow-card aspect-[4/5] w-full object-cover" src={heroImages[0]} alt="Creator content" />
              <img className="rounded-2xl shadow-card aspect-square w-full object-cover" src={heroImages[1]} alt="Lifestyle creator" />
              <img className="rounded-2xl shadow-card aspect-[4/5] w-full object-cover" src={heroImages[2]} alt="Product flatlay" />
              <img className="rounded-2xl shadow-card aspect-[4/5] w-full object-cover col-span-2" src={heroImages[3]} alt="Studio setup" />
              <img className="rounded-2xl shadow-card aspect-square w-full object-cover" src={heroImages[4]} alt="Unboxing content" />
            </div>
          </div>
        </div>
      </section>

      {/* LOGO CLOUD */}
      <section className="container-app py-8">
        <div className="text-center text-sm text-gray-500 mb-6">Trusted by growing brands</div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 items-center">
          {logos.map((l) => (
            <div key={l.name} className="card py-3 px-2 grid place-items-center hover:shadow-card transition" title={l.name}>
              <img src={l.img} className="h-8 object-contain" alt={l.name} />
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="container-app grid grid-cols-1 sm:grid-cols-3 gap-6 mt-2">
        {stats.map((s) => (
          <div
            key={s.label}
            className={`rounded-3xl p-6 shadow-card text-white bg-gradient-to-r ${s.gradient}`}
          >
            <p className="text-sm opacity-90">{s.label}</p>
            <h3 className="text-3xl font-bold mt-2">{s.value}</h3>
          </div>
        ))}
      </section>

      {/* PREVIEW + FEATURES */}
      <section className="container-app grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
        <div className="lg:col-span-2 card p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">Weekly Performance</div>
            <div className="text-xs text-gray-400">CTR / CPA / Spend (demo)</div>
          </div>
          <div className="mt-4 grid grid-cols-12 gap-2 h-36 items-end">
            {[10,14,18,24,22,28,20,16,26,18,30,24].map((h, i) => (
              <div
                key={i}
                className="w-6 rounded-xl"
                style={{
                  height: `${h * 3}px`,
                  background: "linear-gradient(180deg,#6366f1,#8b5cf6)",
                }}
              />
            ))}
          </div>
        </div>

        <div className="card p-6 shadow-card">
          <div className="text-sm text-gray-500 mb-3">Why Brand ↔ Influencer</div>
          <ul className="space-y-4">
            {features.map((f) => (
              <li key={f.title} className="flex items-start gap-3">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-indigo-500" />
                <div>
                  <div className="font-medium">{f.title}</div>
                  <div className="text-sm text-gray-600">{f.desc}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <button
              onClick={() => navigate("/brand/auth")}
              className="btn btn-primary w-full rounded-xl"
            >
              Get started — it’s free
            </button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="container-app py-12">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-semibold">Loved by modern marketing teams</h3>
          <p className="text-gray-600 mt-1">Real results from brands who run creator programs at scale.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {testimonials.map((t, idx) => (
            <figure key={idx} className="card p-6 shadow-card">
              <div className="flex items-center gap-3 mb-3">
                <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                <figcaption className="text-sm">
                  <div className="font-medium">{t.name}</div>
                  <div className="text-gray-600">{t.role}</div>
                </figcaption>
              </div>
              <blockquote className="text-gray-800">“{t.quote}”</blockquote>
            </figure>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="container-app text-center mt-4 mb-20">
        <h3 className="text-3xl font-semibold">Start your first campaign today</h3>
        <p className="text-gray-600 mt-2">Sign in with Google — launch in minutes, learn faster.</p>
        <div className="mt-6 flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => navigate("/brand/auth")}
            className="btn btn-gradient rounded-full px-6 py-3"
          >
            Continue as Brand
          </button>
          <button
            onClick={() => navigate("/influencer/auth")}
            className="btn btn-dark rounded-full px-6 py-3"
          >
            Continue as Influencer
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-3">No credit card required • Free to get started</p>
      </section>
    </div>
  );
}
