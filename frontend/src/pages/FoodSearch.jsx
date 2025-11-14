const FoodSearch = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Food Search</h1>
        <p className="text-slate-400 mb-8">Search for foods and their nutritional information</p>
        <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search for food items (e.g., rice, kottu, hoppers)..."
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 cursor-pointer">
              <h3 className="text-white font-semibold mb-2">Rice & Curry</h3>
              <p className="text-sm text-slate-400">450 kcal per serving</p>
            </div>
            <div className="p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 cursor-pointer">
              <h3 className="text-white font-semibold mb-2">Kottu</h3>
              <p className="text-sm text-slate-400">680 kcal per serving</p>
            </div>
            <div className="p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 cursor-pointer">
              <h3 className="text-white font-semibold mb-2">Hoppers</h3>
              <p className="text-sm text-slate-400">120 kcal per piece</p>
            </div>
            <div className="p-4 bg-slate-700/50 rounded-lg hover:bg-slate-700 cursor-pointer">
              <h3 className="text-white font-semibold mb-2">String Hoppers</h3>
              <p className="text-sm text-slate-400">390 kcal per serving</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodSearch;

