const ProgressTracker = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Progress Tracker</h1>
        <p className="text-slate-400 mb-8">Track your nutrition and health progress over time</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-sm text-slate-400 mb-2">Weight Change</h3>
            <p className="text-3xl font-bold text-emerald-400 mb-1">-2.5 kg</p>
            <p className="text-xs text-slate-500">Last 30 days</p>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-sm text-slate-400 mb-2">Calorie Average</h3>
            <p className="text-3xl font-bold text-emerald-400 mb-1">1,950</p>
            <p className="text-xs text-slate-500">Last 7 days</p>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-sm text-slate-400 mb-2">Meals Logged</h3>
            <p className="text-3xl font-bold text-emerald-400 mb-1">87</p>
            <p className="text-xs text-slate-500">This month</p>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-sm text-slate-400 mb-2">Current Streak</h3>
            <p className="text-3xl font-bold text-emerald-400 mb-1">12</p>
            <p className="text-xs text-slate-500">Days in a row</p>
          </div>
        </div>
        <div className="mt-8 rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
          <h3 className="text-xl font-semibold text-white mb-4">Progress Chart</h3>
          <div className="h-64 flex items-center justify-center text-slate-400">
            <p>Chart visualization would go here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;

