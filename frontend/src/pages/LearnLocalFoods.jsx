const LearnLocalFoods = () => {
  const foods = [
    {
      name: 'Red Rice',
      benefits: 'Higher fiber content than white rice, helps with blood sugar control',
      nutrients: 'Rich in fiber, B vitamins, and minerals',
      tip: 'Pair with protein and vegetables for balanced meals'
    },
    {
      name: 'Gotukola',
      benefits: 'Excellent source of vitamins and antioxidants',
      nutrients: 'High in Vitamin C, Vitamin A, and iron',
      tip: 'Great addition to any meal as a sambol or salad'
    },
    {
      name: 'King Coconut',
      benefits: 'Natural electrolyte replacement, great for hydration',
      nutrients: 'Rich in potassium and natural sugars',
      tip: 'Perfect post-workout drink or mid-day refreshment'
    },
    {
      name: 'Dhal',
      benefits: 'Plant-based protein source, supports muscle health',
      nutrients: 'High in protein, fiber, and folate',
      tip: 'Staple protein option for vegetarian meals'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Learn About Local Foods</h1>
        <p className="text-slate-400 mb-8">Discover the nutritional benefits of traditional Sri Lankan foods</p>
        <div className="grid gap-6 md:grid-cols-2">
          {foods.map((food, index) => (
            <div key={index} className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
              <h3 className="text-2xl font-semibold text-white mb-3">{food.name}</h3>
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium text-emerald-400 mb-1">Health Benefits</h4>
                  <p className="text-slate-300 text-sm">{food.benefits}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-emerald-400 mb-1">Key Nutrients</h4>
                  <p className="text-slate-300 text-sm">{food.nutrients}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-emerald-400 mb-1">Nutrition Tip</h4>
                  <p className="text-slate-300 text-sm">{food.tip}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LearnLocalFoods;

