const Preferences = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Preferences</h1>
        <p className="text-slate-400 mb-8">Customize your app experience</p>
        <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">Dietary Preferences</label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-slate-300">
                  <input type="checkbox" className="w-4 h-4 text-emerald-500 rounded" />
                  <span>Vegetarian</span>
                </label>
                <label className="flex items-center gap-2 text-slate-300">
                  <input type="checkbox" className="w-4 h-4 text-emerald-500 rounded" />
                  <span>Vegan</span>
                </label>
                <label className="flex items-center gap-2 text-slate-300">
                  <input type="checkbox" className="w-4 h-4 text-emerald-500 rounded" />
                  <span>Gluten-Free</span>
                </label>
                <label className="flex items-center gap-2 text-slate-300">
                  <input type="checkbox" className="w-4 h-4 text-emerald-500 rounded" />
                  <span>Dairy-Free</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">Food Allergies</label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-slate-300">
                  <input type="checkbox" className="w-4 h-4 text-emerald-500 rounded" />
                  <span>Nuts</span>
                </label>
                <label className="flex items-center gap-2 text-slate-300">
                  <input type="checkbox" className="w-4 h-4 text-emerald-500 rounded" />
                  <span>Seafood</span>
                </label>
                <label className="flex items-center gap-2 text-slate-300">
                  <input type="checkbox" className="w-4 h-4 text-emerald-500 rounded" />
                  <span>Eggs</span>
                </label>
                <label className="flex items-center gap-2 text-slate-300">
                  <input type="checkbox" className="w-4 h-4 text-emerald-500 rounded" />
                  <span>None</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Preferred Meal Times</label>
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Breakfast</label>
                  <input
                    type="time"
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Lunch</label>
                  <input
                    type="time"
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Dinner</label>
                  <input
                    type="time"
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Save Preferences
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Preferences;

