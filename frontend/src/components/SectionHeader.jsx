const SectionHeader = ({ title, subtitle, actionLabel, onAction }) => (
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <p className="text-xs uppercase tracking-[0.3em] text-emerald-500 font-medium">Nutrition</p>
      <h2 className="mt-1 text-xl sm:text-2xl font-bold text-slate-900">{title}</h2>
      {subtitle && <p className="mt-1 text-sm text-slate-600 font-medium">{subtitle}</p>}
    </div>
    {actionLabel && (
      <button
        className="rounded-full border-2 border-emerald-400 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-600 transition-all hover:bg-emerald-500 hover:text-white hover:border-emerald-500 hover:shadow-lg"
        onClick={onAction}
        type="button"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

export default SectionHeader;

