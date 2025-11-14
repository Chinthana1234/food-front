import { useState } from 'react';
import { Plus, Droplet, AlertTriangle, CheckCircle2, UtensilsCrossed, TrendingUp } from 'lucide-react';
import { sriLankanFoods } from '../data/sriLankanFoods.js';

const MealLog = () => {
  const [meals, setMeals] = useState([]);
  const [waterIntake, setWaterIntake] = useState(0);
  const [showAddFood, setShowAddFood] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);
  const [portionSize, setPortionSize] = useState(1);
  const [mealType, setMealType] = useState('breakfast');

  const targetCalories = 2000;
  const targetWater = 2500; // ml

  // Calculate totals
  const totalCalories = meals.reduce((sum, meal) => sum + (meal.calories * meal.portion), 0);
  const totalCarbs = meals.reduce((sum, meal) => sum + (meal.carbs * meal.portion), 0);
  const totalProtein = meals.reduce((sum, meal) => sum + (meal.protein * meal.portion), 0);
  const totalFat = meals.reduce((sum, meal) => sum + (meal.fat * meal.portion), 0);
  const totalSugar = meals.reduce((sum, meal) => sum + (meal.sugar * meal.portion), 0);
  const totalSodium = meals.reduce((sum, meal) => sum + (meal.sodium * meal.portion), 0);

  const addFood = () => {
    if (selectedFood) {
      const newMeal = {
        id: Date.now(),
        food: selectedFood.name,
        calories: selectedFood.calories,
        carbs: selectedFood.carbs,
        protein: selectedFood.protein,
        fat: selectedFood.fat,
        sugar: selectedFood.sugar,
        sodium: selectedFood.sodium,
        portion: portionSize,
        mealType: mealType,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };
      setMeals([...meals, newMeal]);
      setShowAddFood(false);
      setSelectedFood(null);
      setPortionSize(1);
    }
  };

  const removeMeal = (id) => {
    setMeals(meals.filter(meal => meal.id !== id));
  };

  const addWater = (amount) => {
    setWaterIntake(prev => Math.min(prev + amount, targetWater));
  };

  // Alerts
  const sugarAlert = totalSugar > 50;
  const sodiumAlert = totalSodium > 2300; // Daily recommended max
  const oilAlert = totalFat > 65; // Approximate threshold

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">Daily Tracker</h1>
          <p className="text-slate-400 text-lg">Track your meals, calories, and nutrients throughout the day</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Add Food & Summary */}
          <div className="lg:col-span-2 space-y-6">
            {/* Add Food Section */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 border border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">Add Food</h2>
                <button
                  onClick={() => setShowAddFood(!showAddFood)}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  Add Food
                </button>
              </div>

              {showAddFood && (
                <div className="mt-4 p-4 rounded-xl bg-slate-700/30 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Meal Type</label>
                    <select
                      value={mealType}
                      onChange={(e) => setMealType(e.target.value)}
                      className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="breakfast">Breakfast</option>
                      <option value="lunch">Lunch</option>
                      <option value="dinner">Dinner</option>
                      <option value="snack">Snack</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Select Food</label>
                    <select
                      value={selectedFood?.id || ''}
                      onChange={(e) => {
                        const food = sriLankanFoods.find(f => f.id === parseInt(e.target.value));
                        setSelectedFood(food);
                      }}
                      className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="">Choose a food...</option>
                      {sriLankanFoods.map(food => (
                        <option key={food.id} value={food.id}>{food.name}</option>
                      ))}
                    </select>
                  </div>
                  {selectedFood && (
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Portion Size (servings)
                      </label>
                      <div className="flex items-center gap-4">
                        <input
                          type="number"
                          min="0.25"
                          max="5"
                          step="0.25"
                          value={portionSize}
                          onChange={(e) => setPortionSize(parseFloat(e.target.value))}
                          className="w-24 px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                        <span className="text-slate-300">
                          = {Math.round(selectedFood.calories * portionSize)} calories
                        </span>
                      </div>
                    </div>
                  )}
                  <button
                    onClick={addFood}
                    disabled={!selectedFood}
                    className="w-full px-4 py-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
                  >
                    Add to {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
                  </button>
                </div>
              )}
            </div>

            {/* Meals List */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 border border-slate-700">
              <h2 className="text-2xl font-bold text-white mb-4">Today's Meals</h2>
              {meals.length === 0 ? (
                <div className="text-center py-12">
                  <UtensilsCrossed className="w-16 h-16 mx-auto text-slate-600 mb-4" />
                  <p className="text-slate-400">No meals logged yet. Add your first meal above!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {meals.map((meal) => (
                    <div
                      key={meal.id}
                      className="p-4 rounded-xl bg-slate-700/30 border border-slate-600 flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded">
                            {meal.mealType}
                          </span>
                          <span className="text-white font-semibold">{meal.food}</span>
                          <span className="text-slate-400 text-sm">({meal.portion}x)</span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                          <span>{Math.round(meal.calories * meal.portion)} kcal</span>
                          <span>C: {Math.round(meal.carbs * meal.portion)}g</span>
                          <span>P: {Math.round(meal.protein * meal.portion)}g</span>
                          <span>F: {Math.round(meal.fat * meal.portion)}g</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeMeal(meal.id)}
                        className="px-3 py-1 text-rose-400 hover:text-rose-300 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Summary & Alerts */}
          <div className="space-y-6">
            {/* Daily Summary */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 border border-slate-700">
              <h2 className="text-2xl font-bold text-white mb-4">Daily Summary</h2>
              
              {/* Calories */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Calories</span>
                  <span className="text-white font-semibold">
                    {Math.round(totalCalories)} / {targetCalories} kcal
                  </span>
                </div>
                <div className="h-3 rounded-full bg-slate-700 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 transition-all"
                    style={{ width: `${Math.min((totalCalories / targetCalories) * 100, 100)}%` }}
                  />
                </div>
              </div>

              {/* Nutrients */}
              <div className="space-y-3">
                <div className="flex justify-between items-center p-2 rounded-lg bg-slate-700/30">
                  <span className="text-slate-300 text-sm">Carbohydrates</span>
                  <span className="text-white font-semibold">{Math.round(totalCarbs)}g</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-lg bg-slate-700/30">
                  <span className="text-slate-300 text-sm">Protein</span>
                  <span className="text-white font-semibold">{Math.round(totalProtein)}g</span>
                </div>
                <div className="flex justify-between items-center p-2 rounded-lg bg-slate-700/30">
                  <span className="text-slate-300 text-sm">Fat</span>
                  <span className="text-white font-semibold">{Math.round(totalFat)}g</span>
                </div>
              </div>
            </div>

            {/* Water Intake */}
            <div className="rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 p-6 border border-blue-500/20">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Droplet className="w-6 h-6 text-blue-400" />
                Water Intake
              </h2>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Today</span>
                  <span className="text-white font-semibold">
                    {waterIntake} / {targetWater} ml
                  </span>
                </div>
                <div className="h-3 rounded-full bg-slate-700 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 transition-all"
                    style={{ width: `${Math.min((waterIntake / targetWater) * 100, 100)}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => addWater(250)}
                  className="px-3 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors text-sm"
                >
                  +250ml
                </button>
                <button
                  onClick={() => addWater(500)}
                  className="px-3 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors text-sm"
                >
                  +500ml
                </button>
                <button
                  onClick={() => addWater(1000)}
                  className="px-3 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors text-sm"
                >
                  +1L
                </button>
              </div>
            </div>

            {/* Alerts */}
            {(sugarAlert || sodiumAlert || oilAlert) && (
              <div className="rounded-2xl bg-gradient-to-br from-rose-500/10 to-pink-500/10 p-6 border border-rose-500/20">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-rose-400" />
                  Alerts
                </h2>
                <div className="space-y-2">
                  {sugarAlert && (
                    <div className="p-3 rounded-lg bg-rose-500/20 border border-rose-500/30">
                      <p className="text-rose-300 text-sm">
                        ⚠️ Sugar intake is high ({Math.round(totalSugar)}g). Consider reducing sweet foods.
                      </p>
                    </div>
                  )}
                  {sodiumAlert && (
                    <div className="p-3 rounded-lg bg-rose-500/20 border border-rose-500/30">
                      <p className="text-rose-300 text-sm">
                        ⚠️ Sodium intake is high ({Math.round(totalSodium)}mg). Limit salty foods.
                      </p>
                    </div>
                  )}
                  {oilAlert && (
                    <div className="p-3 rounded-lg bg-rose-500/20 border border-rose-500/30">
                      <p className="text-rose-300 text-sm">
                        ⚠️ Fat intake is high ({Math.round(totalFat)}g). Reduce oily foods.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Suggestions */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 p-6 border border-emerald-500/20">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                Suggestions
              </h2>
              <ul className="space-y-2 text-sm text-slate-300">
                {totalCalories < targetCalories * 0.8 && (
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400">•</span>
                    <span>You're below your calorie target. Consider adding a healthy snack.</span>
                  </li>
                )}
                {totalProtein < 50 && (
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400">•</span>
                    <span>Add more protein sources like fish, chicken, or dhal.</span>
                  </li>
                )}
                {waterIntake < targetWater * 0.7 && (
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400">•</span>
                    <span>Drink more water! Aim for {targetWater}ml per day.</span>
                  </li>
                )}
                {meals.length === 0 && (
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400">•</span>
                    <span>Start logging your meals to track your nutrition!</span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealLog;
