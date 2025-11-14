const Testimonials = ({ entries }) => (
  <section id="testimonials" className="w-full rounded-[32px] bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/30 p-6 sm:p-8 shadow-xl border border-emerald-100/50">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-500 font-medium">Loved locally</p>
        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">
          Real Sri Lankan users, real food wins.
        </h2>
      </div>
      <div className="flex gap-1 text-amber-400 text-lg sm:text-xl" aria-hidden="true">
        {'★★★★★'.split('').map((star, idx) => (
          <span key={`${star}-${idx}`}>{star}</span>
        ))}
      </div>
    </div>
    <div className="mt-8 grid gap-4 sm:gap-6 md:grid-cols-3">
      {entries.map(entry => (
        <div
          key={entry.name}
          className="rounded-3xl border-2 border-emerald-100 bg-white/80 backdrop-blur-sm p-6 text-slate-700 shadow-md transition-all hover:shadow-xl hover:-translate-y-1 hover:border-emerald-300"
        >
          <p className="text-sm sm:text-base italic leading-relaxed">&ldquo;{entry.quote}&rdquo;</p>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em] text-emerald-600">
            {entry.name}
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;

