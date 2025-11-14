const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-slate-400 mb-8">Your nutrition overview at a glance</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-lg font-semibold text-white mb-2">Today's Calories</h3>
            <p className="text-3xl font-bold text-emerald-400">1,520 / 2,050</p>
            <p className="text-sm text-slate-400 mt-2">74% of daily goal</p>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-lg font-semibold text-white mb-2">Meals Logged</h3>
            <p className="text-3xl font-bold text-emerald-400">3</p>
            <p className="text-sm text-slate-400 mt-2">Breakfast, Lunch, Dinner</p>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-lg font-semibold text-white mb-2">Current Streak</h3>
            <p className="text-3xl font-bold text-emerald-400">7 days</p>
            <p className="text-sm text-slate-400 mt-2">Keep it up!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

