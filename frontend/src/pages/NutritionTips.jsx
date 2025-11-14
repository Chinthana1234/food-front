import { useState } from 'react';
import { BookOpen, Lightbulb, Heart, Target, GraduationCap, Briefcase, Apple } from 'lucide-react';

const NutritionTips = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    { id: 'All', label: 'All Tips', icon: BookOpen },
    { id: 'Weight Management', label: 'Weight Management', icon: Target },
    { id: 'Diabetes Care', label: 'Diabetes Care', icon: Heart },
    { id: 'Heart Health', label: 'Heart Health', icon: Heart },
    { id: 'Student Lifestyle', label: 'Student Lifestyle', icon: GraduationCap },
    { id: 'Office Worker', label: 'Office Worker', icon: Briefcase }
  ];

  const tips = [
    {
      id: 1,
      category: 'Weight Management',
      title: 'Balance Your Rice Portion',
      content: 'Use your palm as a guide for rice portions. Fill half your plate with vegetables, a quarter with protein, and a quarter with rice. This helps control calories while keeping you satisfied.',
      type: 'tip',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80'
    },
    {
      id: 2,
      category: 'Diabetes Care',
      title: 'Choose Red Rice Over White',
      content: 'Red rice has a lower glycemic index than white rice, meaning it causes slower, more gradual increases in blood sugar. It also contains more fiber, which helps with blood sugar control.',
      type: 'article',
      image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80'
    },
    {
      id: 3,
      category: 'Heart Health',
      title: 'Include Fish in Your Weekly Diet',
      content: 'Fish like tuna, mackerel, and sardines are rich in omega-3 fatty acids, which support heart health. Aim for at least 2 servings of fish per week. Steamed or grilled is better than fried.',
      type: 'tip',
      image: 'https://images.unsplash.com/photo-1544943910-04c54e7fe776?w=400&q=80'
    },
    {
      id: 4,
      category: 'Student Lifestyle',
      title: 'Budget-Friendly Healthy Breakfast',
      content: 'Start your day with hoppers and an egg curry. It\'s affordable, filling, and provides protein to keep you energized through morning classes. Pair with plain tea instead of sweet drinks.',
      type: 'recipe',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80'
    },
    {
      id: 5,
      category: 'Office Worker',
      title: 'Smart Lunch Packing Tips',
      content: 'Prepare your lunch the night before with balanced portions. Include rice, a protein source (fish/chicken), and plenty of vegetables. This saves money and ensures you eat healthy even when busy.',
      type: 'tip',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80'
    },
    {
      id: 6,
      category: 'Weight Management',
      title: 'Mindful Eating Practices',
      content: 'Eat slowly and chew thoroughly. Put down your utensils between bites. This gives your brain time to register fullness, preventing overeating. Traditional Sri Lankan meals are meant to be savored!',
      type: 'article',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80'
    },
    {
      id: 7,
      category: 'Diabetes Care',
      title: 'Pair Carbs with Protein and Fiber',
      content: 'When eating rice or string hoppers, always include protein (dhal, fish, chicken) and fiber-rich vegetables (gotukola, mukunuwenna). This combination slows sugar absorption and prevents spikes.',
      type: 'tip',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80'
    },
    {
      id: 8,
      category: 'Heart Health',
      title: 'Reduce Salt in Cooking',
      content: 'Use herbs and spices like curry leaves, cinnamon, and turmeric to add flavor instead of excess salt. Limit processed foods and pickles which are high in sodium.',
      type: 'tip',
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80'
    },
    {
      id: 9,
      category: 'Student Lifestyle',
      title: 'Healthy Snack Options for Study Sessions',
      content: 'Instead of biscuits and sweets, snack on fresh fruits, nuts, or plain yogurt. These provide sustained energy without sugar crashes. Keep a water bottle nearby to stay hydrated.',
      type: 'tip',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80'
    },
    {
      id: 10,
      category: 'Office Worker',
      title: 'Stay Hydrated During Work Hours',
      content: 'Keep a water bottle at your desk and sip throughout the day. Replace sugary office tea with plain water or green tea. Aim for 2-3 liters daily, especially in Sri Lanka\'s climate.',
      type: 'tip',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80'
    },
    {
      id: 11,
      category: 'Weight Management',
      title: 'Healthy Recipe: Gotukola Sambol',
      content: 'Gotukola sambol is low in calories but high in nutrients. Mix fresh gotukola leaves with grated coconut, lime juice, and a pinch of salt. It\'s perfect as a side dish to balance your meal.',
      type: 'recipe',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80'
    },
    {
      id: 12,
      category: 'Diabetes Care',
      title: 'Understanding Glycemic Index',
      content: 'Foods with low GI (like red rice, jackfruit) cause gradual blood sugar rises. High GI foods (white rice, sweets) cause spikes. Choose low GI options and pair high GI foods with protein and fiber.',
      type: 'article',
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80'
    }
  ];

  const filteredTips = selectedCategory === 'All'
    ? tips
    : tips.filter(tip => tip.category === selectedCategory);

  const getTypeColor = (type) => {
    switch (type) {
      case 'article': return 'from-blue-500/20 to-cyan-500/20 border-blue-500/30';
      case 'recipe': return 'from-amber-500/20 to-orange-500/20 border-amber-500/30';
      case 'tip': return 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30';
      default: return 'from-slate-700/20 to-slate-800/20 border-slate-600/30';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">Health Tips</h1>
          <p className="text-slate-400 text-lg">
            Daily guidance and tips for healthy eating with Sri Lankan foods
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-500 text-white shadow-lg'
                      : 'bg-slate-800/50 text-slate-300 border border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tips Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredTips.map((tip) => (
            <div
              key={tip.id}
              className={`rounded-2xl bg-gradient-to-br ${getTypeColor(tip.type)} p-6 border transition-all hover:scale-[1.02] hover:shadow-xl`}
            >
              {/* Image */}
              <div className="w-full h-40 mb-4 rounded-xl overflow-hidden bg-slate-700">
                <img
                  src={tip.image}
                  alt={tip.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&q=80';
                  }}
                />
              </div>

              {/* Content */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-1 bg-slate-800/50 text-slate-300 text-xs rounded">
                    {tip.category}
                  </span>
                  <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded capitalize">
                    {tip.type}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">{tip.title}</h3>
                <p className="text-slate-300 leading-relaxed">{tip.content}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Resources Section */}
        <section className="mt-12 rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-8 border border-slate-700">
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <Lightbulb className="w-8 h-8 text-emerald-400" />
            Nutrition Facts About Sri Lankan Foods
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-slate-700/30">
              <h3 className="text-lg font-semibold text-emerald-400 mb-3">Traditional Foods Are Nutrient-Rich</h3>
              <p className="text-slate-300 leading-relaxed">
                Many traditional Sri Lankan foods like gotukola, mukunuwenna, and jackfruit are packed with 
                vitamins, minerals, and fiber. These foods have been part of our diet for centuries and 
                offer numerous health benefits.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-slate-700/30">
              <h3 className="text-lg font-semibold text-emerald-400 mb-3">Coconut: Healthy Fats</h3>
              <p className="text-slate-300 leading-relaxed">
                While coconut is high in saturated fat, it contains medium-chain triglycerides (MCTs) that 
                can be beneficial. Use in moderation and prefer fresh coconut over processed coconut oil.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-slate-700/30">
              <h3 className="text-lg font-semibold text-emerald-400 mb-3">Spices for Health</h3>
              <p className="text-slate-300 leading-relaxed">
                Sri Lankan spices like turmeric, cinnamon, and curry leaves have anti-inflammatory and 
                antioxidant properties. They not only add flavor but also contribute to your health.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-slate-700/30">
              <h3 className="text-lg font-semibold text-emerald-400 mb-3">Balance is Key</h3>
              <p className="text-slate-300 leading-relaxed">
                No single food is "bad" or "good." The key to healthy eating is balance, variety, and 
                portion control. Enjoy traditional foods while being mindful of quantities and combinations.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default NutritionTips;
