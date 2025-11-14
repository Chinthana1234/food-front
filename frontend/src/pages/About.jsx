import { Heart, Target, Users, BookOpen, CheckCircle2, Lightbulb } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">About Nutrition Advisor</h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Empowering Sri Lankans to make informed nutrition choices while celebrating our rich culinary heritage
          </p>
        </div>

        {/* Introduction to the Project */}
        <section className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 sm:p-8 border border-emerald-500/20">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Introduction to the Project</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Nutrition Advisor is a comprehensive digital platform designed specifically for Sri Lankan users 
                to understand and manage their nutrition. Born from the recognition that generic nutrition apps 
                fail to address the unique dietary patterns and traditional foods of Sri Lankan culture, this 
                platform bridges the gap between modern nutrition science and local culinary traditions.
              </p>
              <p className="text-slate-300 leading-relaxed">
                Our platform provides detailed nutritional information for traditional Sri Lankan dishes, from 
                everyday staples like rice and curry to special treats like kiribath and kottu. We combine 
                scientific accuracy with cultural sensitivity, ensuring that users can make informed dietary 
                choices without abandoning the foods they love.
              </p>
            </div>
          </div>
        </section>

        {/* Why Healthy Eating is Important */}
        <section className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 sm:p-8 border border-emerald-500/20">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
              <Heart className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Why Healthy Eating is Important</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-emerald-400">Physical Health</h3>
                  <ul className="space-y-2 text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>Prevents chronic diseases like diabetes, heart disease, and hypertension</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>Maintains healthy weight and body composition</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>Boosts immune system and energy levels</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>Supports proper growth and development</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-emerald-400">Mental Well-being</h3>
                  <ul className="space-y-2 text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>Improves mood and cognitive function</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>Reduces risk of depression and anxiety</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>Enhances focus and productivity</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>Promotes better sleep quality</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problems Faced by Sri Lankans */}
        <section className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 sm:p-8 border border-emerald-500/20">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-rose-500/20 flex items-center justify-center flex-shrink-0">
              <Target className="w-6 h-6 text-rose-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Problems Faced by Sri Lankans</h2>
              <div className="space-y-4 text-slate-300">
                <div className="p-4 rounded-xl bg-slate-700/30">
                  <h3 className="text-lg font-semibold text-rose-400 mb-2">Rising Health Concerns</h3>
                  <p className="leading-relaxed">
                    Sri Lanka faces increasing rates of non-communicable diseases. Diabetes affects over 10% 
                    of the population, while heart disease and obesity rates continue to rise. Many of these 
                    conditions are directly linked to dietary choices and lack of nutritional awareness.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-700/30">
                  <h3 className="text-lg font-semibold text-rose-400 mb-2">Lack of Localized Information</h3>
                  <p className="leading-relaxed">
                    Most nutrition apps and resources focus on Western foods, making it difficult for Sri Lankans 
                    to find accurate information about traditional dishes. This gap prevents people from making 
                    informed choices about foods they actually eat daily.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-700/30">
                  <h3 className="text-lg font-semibold text-rose-400 mb-2">Cultural Barriers</h3>
                  <p className="leading-relaxed">
                    Generic meal plans often suggest foods that are unfamiliar, expensive, or culturally inappropriate. 
                    This creates a disconnect between recommended nutrition and practical eating habits, leading to 
                    low adherence and frustration.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-700/30">
                  <h3 className="text-lg font-semibold text-rose-400 mb-2">Economic Constraints</h3>
                  <p className="leading-relaxed">
                    Many Sri Lankans need affordable nutrition solutions. Students and families on tight budgets 
                    require meal plans that work with local prices and availability, not expensive imported foods 
                    or specialty items.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision and Mission */}
        <section className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 sm:p-8 border border-emerald-500/20">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Target className="w-6 h-6 text-emerald-400" />
                Our Vision
              </h2>
              <p className="text-slate-300 leading-relaxed">
                To become the leading nutrition platform for Sri Lankans, empowering every individual to make 
                informed dietary choices that honor our culinary heritage while promoting optimal health and 
                well-being for all.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 border border-violet-500/20">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Heart className="w-6 h-6 text-violet-400" />
                Our Mission
              </h2>
              <p className="text-slate-300 leading-relaxed">
                To provide accessible, accurate, and culturally-relevant nutrition information and tools that 
                help Sri Lankans understand their food, track their nutrition, and achieve their health goals 
                while celebrating our traditional cuisine.
              </p>
            </div>
          </div>
        </section>

        {/* How the System Works */}
        <section className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 sm:p-8 border border-emerald-500/20">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-6 h-6 text-violet-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">How the System Works</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-700/30">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-3">
                    <span className="text-emerald-400 font-bold">1</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Explore & Learn</h3>
                  <p className="text-slate-300 text-sm">
                    Browse our comprehensive database of Sri Lankan foods. Learn about nutritional values, 
                    health benefits, and portion recommendations for traditional dishes.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-700/30">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-3">
                    <span className="text-emerald-400 font-bold">2</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Track & Monitor</h3>
                  <p className="text-slate-300 text-sm">
                    Log your daily meals and track your nutrition intake. Monitor calories, macronutrients, 
                    and receive alerts when intake exceeds healthy limits.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-700/30">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-3">
                    <span className="text-emerald-400 font-bold">3</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">Plan & Achieve</h3>
                  <p className="text-slate-300 text-sm">
                    Get personalized meal plans based on your health goals. Whether weight management, 
                    diabetes care, or general wellness, we provide culturally-appropriate recommendations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who the System is For */}
        <section className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 sm:p-8 border border-emerald-500/20">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center flex-shrink-0">
              <Users className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Who the System is For</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
                  <h3 className="text-lg font-semibold text-white mb-2">👨‍🎓 Students</h3>
                  <p className="text-slate-300 text-sm">
                    Budget-friendly meal plans and nutrition tips for busy student life. Learn to make 
                    healthy choices on a limited budget.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20">
                  <h3 className="text-lg font-semibold text-white mb-2">💼 Office Workers</h3>
                  <p className="text-slate-300 text-sm">
                    Meal plans for busy professionals. Quick lunch options and strategies to maintain 
                    energy throughout the workday.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-gradient-to-br from-rose-500/10 to-pink-500/10 border border-rose-500/20">
                  <h3 className="text-lg font-semibold text-white mb-2">🏥 Patients</h3>
                  <p className="text-slate-300 text-sm">
                    Specialized meal plans for diabetes, heart conditions, and other health concerns. 
                    Medical-grade nutrition guidance.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 border border-violet-500/20">
                  <h3 className="text-lg font-semibold text-white mb-2">👨‍👩‍👧‍👦 Families</h3>
                  <p className="text-slate-300 text-sm">
                    Family-friendly meal planning that accommodates different ages and preferences. 
                    Healthy eating for the whole household.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20">
                  <h3 className="text-lg font-semibold text-white mb-2">🏋️ Fitness Enthusiasts</h3>
                  <p className="text-slate-300 text-sm">
                    Meal plans for muscle gain, weight loss, or athletic performance. Track macros 
                    and optimize nutrition for your fitness goals.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-gradient-to-br from-teal-500/10 to-emerald-500/10 border border-teal-500/20">
                  <h3 className="text-lg font-semibold text-white mb-2">🌱 Health-Conscious Individuals</h3>
                  <p className="text-slate-300 text-sm">
                    Anyone looking to improve their nutrition knowledge and make better dietary choices 
                    while enjoying traditional Sri Lankan foods.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
