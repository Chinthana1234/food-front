import SectionHeader from './SectionHeader.jsx';
import MealPlanTabs from './MealPlanTabs.jsx';
import { mealPlans } from '../data/uiData.js';

const MealPlansForLocals = () => {
  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 relative overflow-hidden py-12 md:py-16">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 w-full h-full px-4 md:px-6 lg:px-8 xl:px-10">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-[32px] bg-gradient-to-br from-white to-emerald-50/40 p-6 sm:p-8 md:p-10 shadow-xl border border-emerald-100/50">
            <SectionHeader
              title="Meal plans for locals"
              subtitle="Templates built with Lankan favourites"
            />
            <div className="mt-6">
              <MealPlanTabs plans={mealPlans} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MealPlansForLocals;

