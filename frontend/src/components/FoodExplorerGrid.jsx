import { useState } from 'react';
import { UtensilsCrossed, Sun, Moon, Apple, Flame, ChevronRight, X } from 'lucide-react';

const FoodExplorerGrid = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const mealPlans = [
    {
      id: 'weight-loss',
      name: 'Weight Loss Meal Plan',
      description: 'Designed to create a sustainable calorie deficit while maintaining nutrition',
      icon: '⚖️',
      calorieRange: '1,200 - 1,500 kcal/day',
      accent: 'from-emerald-500 to-teal-500',
      bgAccent: 'from-emerald-50 to-teal-50',
      breakfast: {
        name: 'Breakfast',
        items: ['Red rice porridge with vegetables', 'Green tea', 'Fresh fruits (papaya, banana)'],
        calories: '280-320 kcal'
      },
      lunch: {
        name: 'Lunch',
        items: ['Red rice with dhal curry', 'Gotukola sambol', 'Grilled fish or chicken', 'Vegetable curry'],
        calories: '400-450 kcal'
      },
      dinner: {
        name: 'Dinner',
        items: ['String hoppers with vegetable curry', 'Coconut sambol (limited)', 'Clear soup'],
        calories: '350-400 kcal'
      },
      snacks: {
        name: 'Snacks',
        items: ['King coconut water', 'Roasted chickpeas', 'Fresh cucumber with lime'],
        calories: '150-200 kcal'
      }
    },
    {
      id: 'weight-gain',
      name: 'Weight Gain Meal Plan',
      description: 'Nutrient-dense meals to support healthy weight gain and muscle building',
      icon: '💪',
      calorieRange: '2,500 - 3,000 kcal/day',
      accent: 'from-orange-500 to-amber-500',
      bgAccent: 'from-orange-50 to-amber-50',
      breakfast: {
        name: 'Breakfast',
        items: ['Kiribath (milk rice) with lunu miris', 'Egg curry', 'Fried fish', 'Coconut sambol'],
        calories: '550-600 kcal'
      },
      lunch: {
        name: 'Lunch',
        items: ['White rice with multiple curries', 'Chicken curry', 'Dhal curry', 'Pol sambol', 'Fried vegetables'],
        calories: '750-850 kcal'
      },
      dinner: {
        name: 'Dinner',
        items: ['Rice and curry combination', 'Fish or meat curry', 'Vegetable curry', 'Papadam'],
        calories: '700-750 kcal'
      },
      snacks: {
        name: 'Snacks',
        items: ['Kottu roti', 'Hoppers with egg', 'Cashew nuts', 'Full cream milk'],
        calories: '500-600 kcal'
      }
    },
    {
      id: 'diabetes-friendly',
      name: 'Diabetes-Friendly Meal Plan',
      description: 'Low glycemic index foods to help manage blood sugar levels',
      icon: '🩺',
      calorieRange: '1,500 - 1,800 kcal/day',
      accent: 'from-blue-500 to-indigo-500',
      bgAccent: 'from-blue-50 to-indigo-50',
      breakfast: {
        name: 'Breakfast',
        items: ['Red rice porridge', 'Boiled egg', 'Green leafy vegetables', 'Herbal tea'],
        calories: '300-350 kcal'
      },
      lunch: {
        name: 'Lunch',
        items: ['Red rice with dhal', 'Grilled chicken or fish', 'Gotukola mallum', 'Brinjal curry'],
        calories: '500-550 kcal'
      },
      dinner: {
        name: 'Dinner',
        items: ['String hoppers with curry', 'Vegetable soup', 'Salad with lime'],
        calories: '450-500 kcal'
      },
      snacks: {
        name: 'Snacks',
        items: ['Nuts (almonds, walnuts)', 'Greek yogurt', 'Berries', 'Cucumber'],
        calories: '200-250 kcal'
      }
    },
    {
      id: 'student-budget',
      name: 'Student Budget Meal Plan',
      description: 'Affordable and nutritious meals perfect for students on a budget',
      icon: '🎓',
      calorieRange: '1,800 - 2,200 kcal/day',
      accent: 'from-purple-500 to-pink-500',
      bgAccent: 'from-purple-50 to-pink-50',
      breakfast: {
        name: 'Breakfast',
        items: ['Roti with dhal curry', 'Tea with milk', 'Banana'],
        calories: '350-400 kcal'
      },
      lunch: {
        name: 'Lunch',
        items: ['Rice and curry (canteen style)', 'Dhal curry', 'Vegetable curry', 'Pol sambol'],
        calories: '600-650 kcal'
      },
      dinner: {
        name: 'Dinner',
        items: ['Kottu roti (vegetable)', 'Egg hoppers', 'Coconut sambol'],
        calories: '550-600 kcal'
      },
      snacks: {
        name: 'Snacks',
        items: ['Roasted peanuts', 'Bread with butter', 'Tea', 'Local fruits'],
        calories: '300-350 kcal'
      }
    },
    {
      id: 'office-worker',
      name: 'Office Worker Meal Plan',
      description: 'Quick, balanced meals for busy professionals',
      icon: '💼',
      calorieRange: '2,000 - 2,400 kcal/day',
      accent: 'from-slate-600 to-slate-800',
      bgAccent: 'from-slate-50 to-slate-100',
      breakfast: {
        name: 'Breakfast',
        items: ['Hoppers with egg', 'Coconut sambol', 'Tea or coffee', 'Fresh fruit'],
        calories: '400-450 kcal'
      },
      lunch: {
        name: 'Lunch',
        items: ['Rice and curry (packed)', 'Chicken or fish curry', 'Vegetable curry', 'Salad'],
        calories: '650-700 kcal'
      },
      dinner: {
        name: 'Dinner',
        items: ['String hoppers with curry', 'Soup', 'Light vegetable dish'],
        calories: '500-550 kcal'
      },
      snacks: {
        name: 'Snacks',
        items: ['Trail mix', 'Yogurt', 'Green tea', 'Nuts'],
        calories: '400-450 kcal'
      }
    },
    {
      id: 'heart-healthy',
      name: 'Heart-Healthy Meal Plan',
      description: 'Low sodium, high fiber meals to support cardiovascular health',
      icon: '❤️',
      calorieRange: '1,800 - 2,200 kcal/day',
      accent: 'from-red-500 to-rose-500',
      bgAccent: 'from-red-50 to-rose-50',
      breakfast: {
        name: 'Breakfast',
        items: ['Oats with fruits', 'Boiled egg', 'Green tea', 'Fresh vegetables'],
        calories: '350-400 kcal'
      },
      lunch: {
        name: 'Lunch',
        items: ['Red rice with dhal', 'Grilled fish', 'Steamed vegetables', 'Gotukola sambol'],
        calories: '550-600 kcal'
      },
      dinner: {
        name: 'Dinner',
        items: ['Vegetable curry with roti', 'Clear soup', 'Salad', 'Herbal tea'],
        calories: '500-550 kcal'
      },
      snacks: {
        name: 'Snacks',
        items: ['Fresh fruits', 'Nuts (unsalted)', 'Vegetable sticks', 'Green tea'],
        calories: '350-400 kcal'
      }
    }
  ];

  const openPlanDetails = (plan) => {
    setSelectedPlan(plan);
  };

  const closePlanDetails = () => {
    setSelectedPlan(null);
  };


  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 relative overflow-hidden py-12 md:py-16">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 w-full h-full px-4 md:px-6 lg:px-8 xl:px-10">
        {/* Header */}
        <div className="w-full mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-500 font-medium mb-4">Customized Nutrition</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Meal Plans
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
            Personalized meal plans tailored to your goals and lifestyle
          </p>
        </div>

        {/* Meal Plan Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {mealPlans.map((plan) => (
            <div
              key={plan.id}
              onMouseEnter={() => setHoveredCard(plan.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`bg-white rounded-3xl overflow-hidden shadow-lg border-2 transition-all duration-300 transform ${
                hoveredCard === plan.id
                  ? 'scale-105 -translate-y-2 shadow-2xl border-emerald-400'
                  : 'border-slate-200 hover:shadow-xl hover:-translate-y-1'
              }`}
            >
              {/* Plan Header */}
              <div className={`bg-gradient-to-r ${plan.accent} p-6 text-white`}>
                <div className="text-4xl mb-3">{plan.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-white/90">{plan.description}</p>
              </div>

              {/* Calorie Range */}
              <div className={`bg-gradient-to-r ${plan.bgAccent} p-4 border-b-2 border-slate-200`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-orange-500" />
                    <span className="text-sm font-semibold text-slate-700">Daily Calories</span>
                  </div>
                  <span className="text-lg font-bold text-slate-900">{plan.calorieRange}</span>
                </div>
              </div>

              {/* Meal Preview */}
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50">
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-semibold text-slate-700">Breakfast</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50">
                    <UtensilsCrossed className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm font-semibold text-slate-700">Lunch</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50">
                    <Moon className="w-4 h-4 text-indigo-500" />
                    <span className="text-sm font-semibold text-slate-700">Dinner</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50">
                    <Apple className="w-4 h-4 text-red-500" />
                    <span className="text-sm font-semibold text-slate-700">Snacks</span>
                  </div>
                </div>

                {/* View Details Button */}
                <button
                  onClick={() => openPlanDetails(plan)}
                  className={`w-full py-3 px-4 rounded-xl bg-gradient-to-r ${plan.accent} text-white font-semibold hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2`}
                >
                  View Full Plan
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Meal Plan Details Modal */}
        {selectedPlan && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
            onClick={closePlanDetails}
          >
            <div
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all animate-slideUp"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className={`sticky top-0 bg-gradient-to-r ${selectedPlan.accent} p-6 flex items-center justify-between z-10`}>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-3xl">{selectedPlan.icon}</span>
                    <h2 className="text-3xl font-bold text-white">{selectedPlan.name}</h2>
                  </div>
                  <p className="text-white/90">{selectedPlan.description}</p>
                </div>
                <button
                  onClick={closePlanDetails}
                  className="text-white hover:text-slate-200 transition-colors p-2 hover:bg-white/20 rounded-full"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-8">
                {/* Calorie Range Display */}
                <div className={`bg-gradient-to-r ${selectedPlan.bgAccent} rounded-2xl p-6 mb-8 border-2 border-slate-200`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Flame className="w-6 h-6 text-orange-500" />
                      <div>
                        <p className="text-sm text-slate-600 font-medium">Daily Calorie Range</p>
                        <p className="text-3xl font-bold text-slate-900">{selectedPlan.calorieRange}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Meals Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Breakfast */}
                  <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg hover:shadow-xl transition-all">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-amber-100">
                        <Sun className="w-5 h-5 text-amber-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">{selectedPlan.breakfast.name}</h3>
                    </div>
                    <ul className="space-y-2 mb-4">
                      {selectedPlan.breakfast.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <span className="text-emerald-500 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200">
                      <span className="text-sm font-semibold text-slate-600">Calories: </span>
                      <span className="text-lg font-bold text-amber-600">{selectedPlan.breakfast.calories}</span>
                    </div>
                  </div>

                  {/* Lunch */}
                  <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg hover:shadow-xl transition-all">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-emerald-100">
                        <UtensilsCrossed className="w-5 h-5 text-emerald-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">{selectedPlan.lunch.name}</h3>
                    </div>
                    <ul className="space-y-2 mb-4">
                      {selectedPlan.lunch.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <span className="text-emerald-500 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                      <span className="text-sm font-semibold text-slate-600">Calories: </span>
                      <span className="text-lg font-bold text-emerald-600">{selectedPlan.lunch.calories}</span>
                    </div>
                  </div>

                  {/* Dinner */}
                  <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg hover:shadow-xl transition-all">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-indigo-100">
                        <Moon className="w-5 h-5 text-indigo-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">{selectedPlan.dinner.name}</h3>
                    </div>
                    <ul className="space-y-2 mb-4">
                      {selectedPlan.dinner.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <span className="text-emerald-500 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 p-3 rounded-xl bg-indigo-50 border border-indigo-200">
                      <span className="text-sm font-semibold text-slate-600">Calories: </span>
                      <span className="text-lg font-bold text-indigo-600">{selectedPlan.dinner.calories}</span>
                    </div>
                  </div>

                  {/* Snacks */}
                  <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg hover:shadow-xl transition-all">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-red-100">
                        <Apple className="w-5 h-5 text-red-600" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900">{selectedPlan.snacks.name}</h3>
                    </div>
                    <ul className="space-y-2 mb-4">
                      {selectedPlan.snacks.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <span className="text-emerald-500 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-200">
                      <span className="text-sm font-semibold text-slate-600">Calories: </span>
                      <span className="text-lg font-bold text-red-600">{selectedPlan.snacks.calories}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add CSS for animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </section>
  );
};

export default FoodExplorerGrid;
