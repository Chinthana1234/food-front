const CTASection = () => (
  <section className="w-full rounded-[32px] bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-6 sm:p-8 text-white shadow-2xl border border-emerald-400/30">
    <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-emerald-100 font-medium">Ready?</p>
        <h2 className="mt-3 text-2xl sm:text-3xl font-bold leading-tight">
          Take a photo of tonight's plate. The Nutrition Advisor will do the rest.
        </h2>
        <p className="mt-3 text-sm sm:text-base text-white/90 font-medium">
          Free forever for personal use. Premium insights for clinics and nutritionists.
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <button
          type="button"
          className="rounded-full bg-white px-6 py-3 text-sm font-bold text-emerald-600 shadow-lg transition-all hover:bg-emerald-50 hover:-translate-y-0.5 hover:shadow-xl active:scale-95"
        >
          Get started now
        </button>
        <button
          type="button"
          className="rounded-full border-2 border-white/80 bg-white/10 backdrop-blur-sm px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/20 hover:border-white hover:shadow-lg"
        >
          Talk to a nutritionist
        </button>
      </div>
    </div>
  </section>
);

export default CTASection;

