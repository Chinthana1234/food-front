const MonthlyReport = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Monthly Report</h1>
        <p className="text-slate-400 mb-8">Your comprehensive nutrition analysis for this month</p>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-lg font-semibold text-white mb-4">Monthly Summary</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-slate-400">Total Calories</p>
                <p className="text-2xl font-bold text-emerald-400">58,500</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Average Daily</p>
                <p className="text-xl font-semibold text-white">1,950 kcal</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Meals Logged</p>
                <p className="text-xl font-semibold text-white">87 meals</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-lg font-semibold text-white mb-4">Achievements</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-300">
                <span className="text-emerald-400">✓</span>
                <span>Consistent logging streak</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <span className="text-emerald-400">✓</span>
                <span>Met calorie goals 85% of days</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <span className="text-emerald-400">✓</span>
                <span>Improved macro balance</span>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-lg font-semibold text-white mb-4">Trends</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-slate-400">Weight Change</p>
                <p className="text-xl font-semibold text-emerald-400">-2.5 kg</p>
              </div>
              <div>
                <p className="text-sm text-slate-400">Best Day</p>
                <p className="text-lg font-semibold text-white">Jan 10</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyReport;

