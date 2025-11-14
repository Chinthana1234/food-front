import { heroMetrics } from '../data/uiData.js';

const HeroSection = () => (
  <section className="relative w-full h-screen overflow-hidden p-10 text-white shadow-2xl flex flex-col justify-center" style={{
    backgroundImage: 'url(https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1920&q=80)',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }}>
    <div className="absolute inset-0 bg-black/30"></div>
    <div className="relative z-10 mx-auto max-w-6xl w-full grid gap-10 lg:grid-cols-[3fr,2fr]">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-emerald-300 font-medium">Sri Lankan AI</p>
        <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl text-white drop-shadow-lg">
          Scan your meal, get smart nutrition guidance built for our plates.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-slate-100 font-medium">
          From red rice to kottu, the Nutrition Advisor coach understands your staples,
          balances macros, and keeps sugar in check.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-emerald-600 hover:-translate-y-0.5 hover:shadow-xl active:bg-emerald-700"
          >
            Start free analysis
          </button>
          <button
            type="button"
            className="rounded-full border-2 border-emerald-400 bg-emerald-400/10 backdrop-blur-sm px-5 py-3 text-sm font-semibold text-emerald-100 transition-all hover:bg-emerald-400/20 hover:border-emerald-300 hover:text-white active:bg-emerald-400/30"
          >
            Watch demo
          </button>
        </div>
      </div>

      <div className="relative flex flex-col gap-4 rounded-[28px] bg-white/10 p-6 shadow-inner backdrop-blur">
        <div className="rounded-2xl bg-white/15 p-4 shadow hover:bg-white/20 transition-colors cursor-pointer">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-300 font-medium">
            Today's smart tip
          </p>
          <p className="mt-3 text-lg font-semibold text-white">
            Pair tonight's rice with gotukola sambol to lower the sugar spike.
          </p>
        </div>
        <div className="rounded-2xl bg-white/15 p-4 shadow hover:bg-white/20 transition-colors cursor-pointer">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-300 font-medium">Coach reply</p>
          <p className="mt-3 text-sm text-slate-100">
            "Your hydration is 0.3L behind. Sip king coconut or plain water before 4PM."
          </p>
        </div>
        <div className="rounded-2xl bg-white/15 p-4 shadow hover:bg-white/20 transition-colors cursor-pointer">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-300 font-medium">Live balance</p>
          <div className="mt-4 flex items-end gap-2">
            <span className="text-4xl font-bold text-white">1,520</span>
            <span className="text-sm text-slate-200">/ 2,050 kcal</span>
          </div>
          <div className="mt-4 h-2 rounded-full bg-white/20">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400"></div>
          </div>
        </div>
      </div>
    </div>

    <div className="relative z-10 mx-auto max-w-6xl mt-10 grid gap-4 sm:grid-cols-3">
      {heroMetrics.map(metric => (
        <div
          key={metric.label}
          className="rounded-2xl border border-emerald-400/30 bg-white/10 p-4 backdrop-blur hover:bg-white/15 hover:border-emerald-400/50 transition-all cursor-pointer"
        >
          <p className="text-lg font-bold text-white">{metric.value}</p>
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-300 font-medium">{metric.label}</p>
          <p className="text-xs text-slate-200">{metric.detail}</p>
        </div>
      ))}
    </div>

  </section>
);

export default HeroSection;

