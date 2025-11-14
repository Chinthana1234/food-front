const DietGoals = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Diet Goals</h1>
        <p className="text-slate-400 mb-8">Set and manage your nutrition goals</p>
        <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Primary Goal</label>
              <select className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
                <option>Weight Loss</option>
                <option>Weight Maintenance</option>
                <option>Weight Gain</option>
                <option>Muscle Building</option>
                <option>Blood Sugar Management</option>
                <option>General Health</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Daily Calorie Target</label>
              <input
                type="number"
                placeholder="e.g., 2000"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Protein Target (grams)</label>
              <input
                type="number"
                placeholder="e.g., 120"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Carbohydrate Target (grams)</label>
              <input
                type="number"
                placeholder="e.g., 250"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Fat Target (grams)</label>
              <input
                type="number"
                placeholder="e.g., 65"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Save Goals
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DietGoals;

