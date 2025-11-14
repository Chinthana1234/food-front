const DailySummary = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Daily Summary</h1>
        <p className="text-slate-400 mb-8">Your nutrition breakdown for today</p>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Macronutrients</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">Protein</span>
                  <span className="text-emerald-400 font-semibold">85g / 120g</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '71%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">Carbs</span>
                  <span className="text-emerald-400 font-semibold">180g / 250g</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '72%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300">Fats</span>
                  <span className="text-emerald-400 font-semibold">45g / 65g</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '69%' }}></div>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Meals Today</h3>
            <div className="space-y-3">
              <div className="p-3 bg-slate-700/50 rounded-lg">
                <p className="text-white font-medium">Breakfast</p>
                <p className="text-sm text-slate-400">Rice & Curry - 450 kcal</p>
              </div>
              <div className="p-3 bg-slate-700/50 rounded-lg">
                <p className="text-white font-medium">Lunch</p>
                <p className="text-sm text-slate-400">Kottu - 680 kcal</p>
              </div>
              <div className="p-3 bg-slate-700/50 rounded-lg">
                <p className="text-white font-medium">Dinner</p>
                <p className="text-sm text-slate-400">String Hoppers - 390 kcal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailySummary;

