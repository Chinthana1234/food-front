import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { sriLankanFoods } from '../data/sriLankanFoods.js';

const NutritionDetails = () => {
  const { id } = useParams();
  const food = sriLankanFoods.find(f => f.id === parseInt(id));

  if (!food) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Food Not Found</h1>
          <p className="text-slate-400 mb-6">The food item you're looking for doesn't exist.</p>
          <Link
            to="/sri-lankan-foods"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Food Database
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Link
          to="/sri-lankan-foods"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Food Database</span>
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Image and Basic Info */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="rounded-2xl overflow-hidden bg-slate-800/50 border border-slate-700 mb-6">
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-64 object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80';
                  }}
                />
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 border border-slate-700">
                <h1 className="text-3xl font-bold text-white mb-2">{food.name}</h1>
                {food.nameSinhala && (
                  <p className="text-lg text-slate-400 mb-4">{food.nameSinhala}</p>
                )}
                <p className="text-slate-300 mb-6">{food.description}</p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                    <span className="text-slate-300">Category</span>
                    <span className="text-emerald-400 font-semibold">{food.category}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-lg">
                    <span className="text-slate-300">Serving Size</span>
                    <span className="text-emerald-400 font-semibold">{food.servingSize}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-emerald-500/20 rounded-lg border border-emerald-500/30">
                    <span className="text-white font-semibold">Calories</span>
                    <span className="text-emerald-300 font-bold text-xl">{food.calories} kcal</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Detailed Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Nutrition Breakdown */}
            <section className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 border border-slate-700">
              <h2 className="text-2xl font-bold text-white mb-6">Nutrition Breakdown per Serving</h2>
              
              {/* Macronutrients */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-emerald-400 mb-4">Macronutrients</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-slate-700/30 text-center">
                    <p className="text-sm text-slate-400 mb-1">Carbohydrates</p>
                    <p className="text-2xl font-bold text-white">{food.carbs}g</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-700/30 text-center">
                    <p className="text-sm text-slate-400 mb-1">Protein</p>
                    <p className="text-2xl font-bold text-white">{food.protein}g</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-700/30 text-center">
                    <p className="text-sm text-slate-400 mb-1">Fat</p>
                    <p className="text-2xl font-bold text-white">{food.fat}g</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-700/30 text-center">
                    <p className="text-sm text-slate-400 mb-1">Fiber</p>
                    <p className="text-2xl font-bold text-white">{food.fiber}g</p>
                  </div>
                </div>
              </div>

              {/* Other Nutrients */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-emerald-400 mb-4">Other Nutrients</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg bg-slate-700/30 flex justify-between">
                    <span className="text-slate-300">Sugar</span>
                    <span className="text-white font-semibold">{food.sugar}g</span>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-700/30 flex justify-between">
                    <span className="text-slate-300">Sodium</span>
                    <span className="text-white font-semibold">{food.sodium}mg</span>
                  </div>
                </div>
              </div>

              {/* Vitamins */}
              <div>
                <h3 className="text-lg font-semibold text-emerald-400 mb-4">Vitamins & Minerals</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-3 rounded-lg bg-slate-700/30 text-center">
                    <p className="text-xs text-slate-400 mb-1">Vitamin C</p>
                    <p className="text-white font-semibold">{food.vitamins.vitaminC}mg</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-700/30 text-center">
                    <p className="text-xs text-slate-400 mb-1">Iron</p>
                    <p className="text-white font-semibold">{food.vitamins.iron}mg</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-700/30 text-center">
                    <p className="text-xs text-slate-400 mb-1">Calcium</p>
                    <p className="text-white font-semibold">{food.vitamins.calcium}mg</p>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-700/30 text-center">
                    <p className="text-xs text-slate-400 mb-1">Vitamin B6</p>
                    <p className="text-white font-semibold">{food.vitamins.vitaminB6}mg</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Health Benefits */}
            <section className="rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 p-6 border border-emerald-500/20">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                Health Benefits
              </h2>
              <ul className="space-y-3">
                {food.healthBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-300">{benefit}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Who Should Eat This Food */}
            <section className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 border border-slate-700">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Info className="w-6 h-6 text-blue-400" />
                Who Should Eat This Food
              </h2>
              <div className="grid md:grid-cols-2 gap-3">
                {food.whoShouldEat.map((person, index) => (
                  <div key={index} className="p-3 rounded-lg bg-slate-700/30 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span className="text-slate-300">{person}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Recommended Portion Size */}
            <section className="rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 p-6 border border-amber-500/20">
              <h2 className="text-2xl font-bold text-white mb-4">Recommended Portion Size</h2>
              <div className="p-4 rounded-lg bg-slate-800/30">
                <p className="text-slate-300 leading-relaxed">
                  <span className="font-semibold text-white">Standard Serving:</span> {food.servingSize}
                </p>
                <p className="text-slate-300 mt-2 leading-relaxed">
                  For optimal nutrition, aim to consume this food in the recommended portion size. 
                  Adjust based on your individual calorie needs and health goals.
                </p>
              </div>
            </section>

            {/* Healthy Alternatives */}
            <section className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 border border-slate-700">
              <h2 className="text-2xl font-bold text-white mb-4">Healthy Alternatives</h2>
              <div className="space-y-2">
                {food.healthyAlternatives.map((alternative, index) => (
                  <div key={index} className="p-3 rounded-lg bg-slate-700/30 flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4 text-emerald-400 rotate-180 flex-shrink-0" />
                    <span className="text-slate-300">{alternative}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Tips for Better Consumption */}
            <section className="rounded-2xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 p-6 border border-violet-500/20">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-violet-400" />
                Tips for Better Consumption
              </h2>
              <ul className="space-y-3">
                {food.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/30">
                    <span className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-400 font-semibold text-sm flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-slate-300 leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NutritionDetails;
