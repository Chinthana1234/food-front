const ActivityLevel = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Activity Level</h1>
        <p className="text-slate-400 mb-8">Set your activity level to calculate accurate calorie needs</p>
        <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-4">Select Your Activity Level</label>
              <div className="space-y-3">
                <label className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-700 border border-slate-600 hover:border-emerald-500/50">
                  <input type="radio" name="activity" value="sedentary" className="mt-1 w-4 h-4 text-emerald-500" />
                  <div>
                    <span className="text-white font-medium">Sedentary</span>
                    <p className="text-sm text-slate-400 mt-1">Little or no exercise, desk job</p>
                  </div>
                </label>
                <label className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-700 border border-slate-600 hover:border-emerald-500/50">
                  <input type="radio" name="activity" value="light" className="mt-1 w-4 h-4 text-emerald-500" />
                  <div>
                    <span className="text-white font-medium">Lightly Active</span>
                    <p className="text-sm text-slate-400 mt-1">Light exercise 1-3 days per week</p>
                  </div>
                </label>
                <label className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-700 border border-slate-600 hover:border-emerald-500/50">
                  <input type="radio" name="activity" value="moderate" className="mt-1 w-4 h-4 text-emerald-500" />
                  <div>
                    <span className="text-white font-medium">Moderately Active</span>
                    <p className="text-sm text-slate-400 mt-1">Moderate exercise 3-5 days per week</p>
                  </div>
                </label>
                <label className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-700 border border-slate-600 hover:border-emerald-500/50">
                  <input type="radio" name="activity" value="very" className="mt-1 w-4 h-4 text-emerald-500" />
                  <div>
                    <span className="text-white font-medium">Very Active</span>
                    <p className="text-sm text-slate-400 mt-1">Hard exercise 6-7 days per week</p>
                  </div>
                </label>
                <label className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-700 border border-slate-600 hover:border-emerald-500/50">
                  <input type="radio" name="activity" value="extra" className="mt-1 w-4 h-4 text-emerald-500" />
                  <div>
                    <span className="text-white font-medium">Extra Active</span>
                    <p className="text-sm text-slate-400 mt-1">Very hard exercise, physical job, or training twice a day</p>
                  </div>
                </label>
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Save Activity Level
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ActivityLevel;

