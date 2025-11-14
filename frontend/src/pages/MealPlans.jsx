import { useState } from 'react';
import { Download, Plus, Calendar, CheckCircle2 } from 'lucide-react';

const MealPlans = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const mealPlans = [
    {
      id: 'weight-loss',
      name: 'Weight Loss Meal Plan',
      description: 'A balanced, calorie-controlled plan designed to help you lose weight while enjoying traditional Sri Lankan foods',
      dailyCalories: '1,400 - 1,600',
      duration: '4 weeks',
      breakfast: [
        '2 String hoppers with dhal curry',
        'Gotukola sambol (1 cup)',
        'Green tea or plain tea without sugar',
        'Total: ~350 calories'
      ],
      lunch: [
        'Red rice (1 cup)',
        'Fish curry (1 piece)',
        'Polos curry (jackfruit) - 1 cup',
        'Gotukola sambol',
        'Cucumber salad',
        'Total: ~450 calories'
      ],
      dinner: [
        'Kurakkan roti (2 pieces)',
        'Chicken curry (2 pieces)',
        'Mallum (leafy greens)',
        'Total: ~400 calories'
      ],
      snacks: [
        'King coconut water (1 cup) - 45 calories',
        'Fresh fruit (apple or papaya) - 80 calories',
        'Total snacks: ~125 calories'
      ],
      tips: [
        'Drink 2-3 liters of water daily',
        'Avoid fried foods and excess oil',
        'Include vegetables in every meal',
        'Limit sugar and sweet drinks',
        'Eat slowly and mindfully'
      ]
    },
    {
      id: 'weight-gain',
      name: 'Weight Gain Meal Plan',
      description: 'Nutrient-dense meal plan to help you gain healthy weight with traditional Sri Lankan foods',
      dailyCalories: '2,500 - 2,800',
      duration: '4 weeks',
      breakfast: [
        'Milk rice (kiribath) - 2 pieces',
        'Egg curry (2 eggs)',
        'Pol sambol',
        'Banana (1 medium)',
        'Milk tea with sugar',
        'Total: ~550 calories'
      ],
      lunch: [
        'White rice (1.5 cups)',
        'Chicken curry (3 pieces)',
        'Dhal curry (1 cup)',
        'Pol sambol',
        'Fish curry (1 piece)',
        'Total: ~750 calories'
      ],
      dinner: [
        'Rice (1 cup)',
        'Beef curry (3 pieces)',
        'Potato curry',
        'Gotukola sambol',
        'Total: ~650 calories'
      ],
      snacks: [
        'Kottu (vegetable) - 540 calories',
        'Milk tea with biscuits - 200 calories',
        'Curd with treacle - 180 calories',
        'Total snacks: ~920 calories'
      ],
      tips: [
        'Eat 5-6 meals per day',
        'Include protein in every meal',
        'Add healthy fats (coconut, nuts)',
        'Drink calorie-rich beverages',
        'Exercise to build muscle mass'
      ]
    },
    {
      id: 'diabetes',
      name: 'Diabetes-Friendly Meal Plan',
      description: 'Low glycemic index meal plan designed to help manage blood sugar levels',
      dailyCalories: '1,500 - 1,800',
      duration: 'Ongoing',
      breakfast: [
        'Kola kenda (herbal porridge)',
        'Boiled gram (chickpeas) - 1/2 cup',
        'Fresh fruit (low GI)',
        'Total: ~300 calories'
      ],
      lunch: [
        'Brown rice (3/4 cup)',
        'Polos curry (jackfruit) - 1 cup',
        'Fish curry (1 piece, less oil)',
        'Cucumber salad',
        'Total: ~450 calories'
      ],
      dinner: [
        'Steamed manioc (cassava)',
        'Kiri hodi (coconut milk curry)',
        'Leafy green salad',
        'Total: ~400 calories'
      ],
      snacks: [
        'Nuts (almonds/walnuts) - 150 calories',
        'Plain yogurt - 100 calories',
        'Total snacks: ~250 calories'
      ],
      tips: [
        'Avoid white rice, use red or brown rice',
        'Limit sugar completely',
        'Eat small, frequent meals',
        'Include fiber in every meal',
        'Monitor blood sugar regularly',
        'Avoid processed foods'
      ]
    },
    {
      id: 'student-budget',
      name: 'Student Budget Meal Plan',
      description: 'Affordable, nutritious meal plan perfect for students on a tight budget',
      dailyCalories: '1,800 - 2,000',
      duration: 'Flexible',
      breakfast: [
        'Hoppers (2 pieces)',
        'Egg curry (1 egg)',
        'Plain tea',
        'Total: ~280 calories'
      ],
      lunch: [
        'Rice packet from canteen',
        'Dhal curry',
        'Vegetable curry',
        'Total: ~550 calories'
      ],
      dinner: [
        'Roti (2 pieces)',
        'Dhal curry',
        'Pol sambol',
        'Total: ~400 calories'
      ],
      snacks: [
        'Banana - 90 calories',
        'Tea with rusk - 120 calories',
        'Total snacks: ~210 calories'
      ],
      tips: [
        'Buy ingredients in bulk',
        'Cook in batches for the week',
        'Use affordable protein sources (dhal, eggs)',
        'Pack lunch from home',
        'Drink water instead of soft drinks',
        'Share cooking with roommates'
      ]
    },
    {
      id: 'office-worker',
      name: 'Office Worker Meal Plan',
      description: 'Convenient meal plan for busy professionals with quick lunch options',
      dailyCalories: '2,000 - 2,200',
      duration: 'Flexible',
      breakfast: [
        'String hoppers (5 pieces)',
        'Dhal curry',
        'Pol sambol',
        'Milk tea',
        'Total: ~450 calories'
      ],
      lunch: [
        'Rice and curry (packet)',
        'Fish curry',
        'Vegetable curry',
        'Gotukola sambol',
        'Total: ~600 calories'
      ],
      dinner: [
        'Rice (1 cup)',
        'Chicken curry (2 pieces)',
        'Vegetable curry',
        'Total: ~550 calories'
      ],
      snacks: [
        'King coconut water - 45 calories',
        'Fruit (apple/orange) - 80 calories',
        'Tea break snack - 150 calories',
        'Total snacks: ~275 calories'
      ],
      tips: [
        'Meal prep on weekends',
        'Keep healthy snacks at office',
        'Stay hydrated throughout the day',
        'Avoid heavy meals before meetings',
        'Take short walks after lunch',
        'Limit office tea with excess sugar'
      ]
    },
    {
      id: 'heart-healthy',
      name: 'Heart-Healthy Meal Plan',
      description: 'Low sodium, low saturated fat meal plan to support cardiovascular health',
      dailyCalories: '1,800 - 2,000',
      duration: 'Ongoing',
      breakfast: [
        'Oats porridge with fruits',
        'Green tea',
        'Total: ~250 calories'
      ],
      lunch: [
        'Red rice (1 cup)',
        'Steamed fish (1 piece)',
        'Steamed vegetables',
        'Gotukola sambol',
        'Total: ~500 calories'
      ],
      dinner: [
        'Brown rice (3/4 cup)',
        'Grilled chicken (2 pieces)',
        'Steamed vegetables',
        'Dhal curry (less salt)',
        'Total: ~550 calories'
      ],
      snacks: [
        'Fresh fruits - 100 calories',
        'Nuts (unsalted) - 150 calories',
        'Total snacks: ~250 calories'
      ],
      tips: [
        'Limit salt intake',
        'Avoid fried foods',
        'Choose lean proteins',
        'Include omega-3 rich foods (fish)',
        'Eat plenty of vegetables',
        'Limit processed foods',
        'Exercise regularly'
      ]
    }
  ];

  const handleDownloadPDF = (plan) => {
    // In a real app, this would generate and download a PDF
    alert(`Downloading ${plan.name} as PDF...`);
  };

  const handleAddToTracker = (plan) => {
    // In a real app, this would add meals to the daily tracker
    alert(`Adding ${plan.name} meals to your tracker...`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">Meal Plans</h1>
          <p className="text-slate-400 text-lg">
            Customized meal plans based on your health goals and preferences
          </p>
        </div>

        {/* Meal Plan Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
          {mealPlans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 border transition-all cursor-pointer ${
                selectedPlan?.id === plan.id
                  ? 'border-emerald-500 shadow-xl scale-[1.02]'
                  : 'border-slate-700 hover:border-emerald-500/50'
              }`}
              onClick={() => setSelectedPlan(selectedPlan?.id === plan.id ? null : plan)}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-sm text-slate-400">{plan.description}</p>
                </div>
              </div>
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  <span>{plan.dailyCalories} calories/day</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Duration: {plan.duration}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDownloadPDF(plan);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg transition-colors text-sm font-medium"
                >
                  <Download className="w-4 h-4" />
                  PDF
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToTracker(plan);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Plan View */}
        {selectedPlan && (
          <div className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 sm:p-8 border border-emerald-500/20">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">{selectedPlan.name}</h2>
                <p className="text-slate-300">{selectedPlan.description}</p>
              </div>
              <button
                onClick={() => setSelectedPlan(null)}
                className="text-slate-400 hover:text-white"
              >
                ×
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Breakfast */}
              <div className="rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 p-5 border border-amber-500/20">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-2xl">🌅</span>
                  Breakfast
                </h3>
                <ul className="space-y-2">
                  {selectedPlan.breakfast.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-slate-300">
                      <span className="text-amber-400 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Lunch */}
              <div className="rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 p-5 border border-emerald-500/20">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-2xl">☀️</span>
                  Lunch
                </h3>
                <ul className="space-y-2">
                  {selectedPlan.lunch.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-slate-300">
                      <span className="text-emerald-400 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dinner */}
              <div className="rounded-xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 p-5 border border-violet-500/20">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-2xl">🌙</span>
                  Dinner
                </h3>
                <ul className="space-y-2">
                  {selectedPlan.dinner.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-slate-300">
                      <span className="text-violet-400 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Snacks */}
              <div className="rounded-xl bg-gradient-to-br from-rose-500/10 to-pink-500/10 p-5 border border-rose-500/20">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <span className="text-2xl">🍎</span>
                  Snacks
                </h3>
                <ul className="space-y-2">
                  {selectedPlan.snacks.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-slate-300">
                      <span className="text-rose-400 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tips */}
            <div className="rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-5 border border-cyan-500/20">
              <h3 className="text-xl font-bold text-white mb-4">💡 Important Tips</h3>
              <ul className="grid md:grid-cols-2 gap-3">
                {selectedPlan.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mt-6">
              <button
                onClick={() => handleDownloadPDF(selectedPlan)}
                className="flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-colors"
              >
                <Download className="w-5 h-5" />
                Download as PDF
              </button>
              <button
                onClick={() => handleAddToTracker(selectedPlan)}
                className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add Meals to Tracker
              </button>
              <button
                className="flex items-center gap-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-colors"
              >
                Customize Preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MealPlans;
