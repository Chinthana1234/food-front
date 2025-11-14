const MyMeals = () => {
  const savedMeals = [
    { id: 1, name: 'Breakfast Combo', items: ['Rice & Curry', 'Dhal', 'Gotukola Sambol'], calories: 520 },
    { id: 2, name: 'Lunch Special', items: ['Kottu', 'Pol Sambol'], calories: 800 },
    { id: 3, name: 'Dinner Set', items: ['String Hoppers', 'Fish Curry', 'Gotukola Sambol'], calories: 550 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">My Meals</h1>
        <p className="text-slate-400 mb-8">Your saved meal combinations</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {savedMeals.map((meal) => (
            <div key={meal.id} className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
              <h3 className="text-xl font-semibold text-white mb-3">{meal.name}</h3>
              <ul className="space-y-2 mb-4">
                {meal.items.map((item, index) => (
                  <li key={index} className="text-slate-300 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                <span className="text-emerald-400 font-semibold">{meal.calories} kcal</span>
                <button className="text-emerald-400 hover:text-emerald-300 text-sm font-medium">
                  Use This Meal
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyMeals;

