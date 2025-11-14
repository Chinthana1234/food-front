const HealthyEatingGuide = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Healthy Eating Guide</h1>
        <p className="text-slate-400 mb-8">Comprehensive guide to healthy eating habits</p>
        <div className="space-y-6">
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Understanding Macronutrients</h3>
            <p className="text-slate-300 mb-4">
              Your body needs three main macronutrients: proteins, carbohydrates, and fats. Each plays a crucial role in maintaining your health.
            </p>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">•</span>
                <span><strong>Proteins:</strong> Essential for muscle repair and growth. Found in fish, chicken, dhal, and legumes.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">•</span>
                <span><strong>Carbohydrates:</strong> Your body's main energy source. Choose whole grains like red rice when possible.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 mt-1">•</span>
                <span><strong>Fats:</strong> Important for hormone production and nutrient absorption. Include healthy fats from coconut and fish.</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Meal Timing</h3>
            <p className="text-slate-300">
              Eating at regular intervals helps maintain stable blood sugar levels and prevents overeating. Aim for three main meals with healthy snacks in between if needed.
            </p>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Portion Control</h3>
            <p className="text-slate-300">
              Use visual guides: your palm for protein, your fist for carbohydrates, and your thumb for fats. This simple method helps you maintain balanced portions without counting calories.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthyEatingGuide;

