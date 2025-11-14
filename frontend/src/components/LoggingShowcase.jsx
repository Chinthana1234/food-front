const LoggingShowcase = ({ features }) => (
  <section className="w-full max-w-7xl mx-auto rounded-[32px] bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/30 p-6 sm:p-8 shadow-xl border border-emerald-100/50">
    <div className="grid gap-6 sm:gap-8 lg:grid-cols-[3fr,2fr]">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-500 font-medium">
          Smart logging
        </p>
        <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900">
          Upload your plate, drag a simple slider, get full nutrition context.
        </h2>
        <p className="mt-4 text-sm sm:text-base text-slate-600 font-medium">
          Built on a Sri Lankan dish model trained on thousands of real home-cooked meals
          and restaurant plates.
        </p>
        <div className="mt-6 space-y-4">
          {features.map(feature => (
            <div
              key={feature.title}
              className={`rounded-3xl border border-slate-100 bg-gradient-to-br ${feature.accent} p-4 text-sm text-white shadow-sm`}
            >
              <p className="text-sm font-semibold text-white">{feature.title}</p>
              <p className="text-xs text-white/90">{feature.copy}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-emerald-900/50 to-slate-900 p-6 text-white shadow-2xl border border-emerald-500/20">
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-300 font-medium">Live preview</p>
        <div className="mt-4 rounded-2xl bg-white/10 p-4 backdrop-blur border border-white/10">
          <div className="flex justify-between text-sm font-semibold text-white">
            <span>Kottu portion</span>
            <span className="text-emerald-300">540 kcal</span>
          </div>
          <div className="mt-4 h-2.5 rounded-full bg-white/20">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400"></div>
          </div>
          <p className="mt-2 text-xs text-white/80">
            Drag slider to adjust quantity · Auto-updates macros
          </p>
        </div>
        <div className="mt-6 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 p-4 backdrop-blur">
          <div className="flex justify-between text-sm font-semibold text-white">
            <span>Coach insight</span>
            <span className="text-emerald-300">+12 balance</span>
          </div>
          <p className="mt-2 text-sm text-white/90">
            "Add mallum or polos curry to cut carb load by 20%."
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default LoggingShowcase;

