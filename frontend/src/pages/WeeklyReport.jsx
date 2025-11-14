const WeeklyReport = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Weekly Report</h1>
        <p className="text-slate-400 mb-8">Your nutrition summary for this week</p>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Weekly Overview</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded-lg">
                <span className="text-slate-300">Average Daily Calories</span>
                <span className="text-emerald-400 font-semibold">1,950 kcal</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded-lg">
                <span className="text-slate-300">Total Meals Logged</span>
                <span className="text-emerald-400 font-semibold">21 meals</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-700/50 rounded-lg">
                <span className="text-slate-300">Goal Achievement</span>
                <span className="text-emerald-400 font-semibold">95%</span>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Macronutrient Breakdown</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">Protein</span>
                  <span className="text-emerald-400 font-semibold">Average: 88g/day</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '73%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">Carbohydrates</span>
                  <span className="text-emerald-400 font-semibold">Average: 185g/day</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '74%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">Fats</span>
                  <span className="text-emerald-400 font-semibold">Average: 48g/day</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '74%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeeklyReport;

