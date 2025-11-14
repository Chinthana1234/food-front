import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import useNutritionTips from '../hooks/useNutritionTips.js';
import { getDailySummary } from '../services/nutritionService.js';
import HeroSection from '../components/HeroSection.jsx';
import BenefitGrid from '../components/BenefitGrid.jsx';
import LoggingShowcase from '../components/LoggingShowcase.jsx';
import CoachJourney from '../components/CoachJourney.jsx';
import QuickAddGrid from '../components/QuickAddGrid.jsx';
import MealPlanTabs from '../components/MealPlanTabs.jsx';
import FoodExplorerGrid from '../components/FoodExplorerGrid.jsx';
import InsightsCarousel from '../components/InsightsCarousel.jsx';
import RewardsStrip from '../components/RewardsStrip.jsx';
import Testimonials from '../components/Testimonials.jsx';
import CTASection from '../components/CTASection.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { Search, UtensilsCrossed, Calendar, TrendingUp, Heart, Users, CheckCircle2 } from 'lucide-react';
import {
  benefitCards,
  coachJourneySteps,
  foodExplorerItems,
  insights,
  loggingFeatures,
  mealPlans,
  quickAddItems,
  rewardBadges,
  testimonials
} from '../data/uiData.js';

const Home = () => {
  const { data: tips } = useNutritionTips();
  const { data: summary } = useQuery({
    queryKey: ['daily-summary'],
    queryFn: getDailySummary
  });

  const keyFeatures = [
    {
      icon: Search,
      title: 'Explore Foods',
      description: 'Discover comprehensive nutritional information about traditional Sri Lankan foods',
      link: '/sri-lankan-foods',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: UtensilsCrossed,
      title: 'Track Your Meals',
      description: 'Log your daily meals and monitor your nutrition intake with ease',
      link: '/meal-log',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Calendar,
      title: 'Get Meal Plan',
      description: 'Receive personalized meal plans tailored to your health goals and preferences',
      link: '/meal-plans',
      color: 'from-violet-500 to-indigo-500'
    }
  ];

  const benefits = [
    {
      title: 'Understand Your Food',
      description: 'Learn about the nutritional value of traditional Sri Lankan dishes you love',
      icon: '📊'
    },
    {
      title: 'Make Informed Choices',
      description: 'Get detailed nutrition breakdown to make healthier decisions every day',
      icon: '💡'
    },
    {
      title: 'Achieve Your Goals',
      description: 'Whether weight loss, gain, or managing health conditions, we support you',
      icon: '🎯'
    },
    {
      title: 'Cultural Relevance',
      description: 'Designed specifically for Sri Lankan cuisine and eating patterns',
      icon: '🇱🇰'
    }
  ];

  const quickLinks = [
    { label: 'Food Database', path: '/sri-lankan-foods', icon: Search },
    { label: 'Meal Plans', path: '/meal-plans', icon: Calendar },
    { label: 'Daily Tracker', path: '/meal-log', icon: TrendingUp },
    { label: 'Health Tips', path: '/nutrition-tips', icon: Heart },
    { label: 'About Us', path: '/about', icon: Users },
    { label: 'Contact', path: '/contact', icon: CheckCircle2 }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 w-full">
      <HeroSection />
      <div className="w-full flex flex-col gap-8 sm:gap-10 px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-12 text-slate-900">
        
        {/* Problem Explanation Section */}
        <section className="max-w-7xl mx-auto w-full rounded-[32px] bg-gradient-to-br from-white via-rose-50/30 to-orange-50/30 p-6 sm:p-8 shadow-xl border border-rose-100/50">
          <SectionHeader
            title="The Problem We're Solving"
            subtitle="Understanding nutrition challenges in Sri Lanka"
          />
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-800">Why This Matters</h3>
              <p className="text-slate-700 leading-relaxed">
                Many Sri Lankans struggle to understand the nutritional value of traditional foods. 
                With rising health concerns like diabetes, heart disease, and obesity, there's a 
                critical need for accessible nutrition information tailored to our local cuisine.
              </p>
              <p className="text-slate-700 leading-relaxed">
                Generic nutrition apps don't recognize our traditional dishes like kottu, string hoppers, 
                or pol sambol. This gap makes it difficult for people to make informed dietary choices 
                while enjoying the foods they love.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-slate-800">Our Solution</h3>
              <p className="text-slate-700 leading-relaxed">
                Nutrition Advisor is built specifically for Sri Lankan foods. We provide detailed 
                nutritional information, personalized meal plans, and tracking tools that understand 
                your cultural eating patterns.
              </p>
              <ul className="space-y-2 text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Comprehensive database of Sri Lankan foods</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Meal plans designed for local preferences</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Daily tracking with cultural context</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Health tips relevant to Sri Lankan lifestyle</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Key Features Section */}
        <section className="max-w-7xl mx-auto w-full">
          <SectionHeader
            title="Key Features"
            subtitle="Everything you need for better nutrition"
          />
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {keyFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={index}
                  to={feature.link}
                  className="group rounded-[24px] bg-gradient-to-br from-white to-slate-50/50 p-6 shadow-lg border border-slate-200/50 hover:shadow-xl hover:border-emerald-200 transition-all"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Action Buttons Section */}
        <section className="max-w-7xl mx-auto w-full rounded-[32px] bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/30 p-6 sm:p-8 shadow-xl border border-emerald-100/50">
          <SectionHeader
            title="Get Started Today"
            subtitle="Choose your path to better nutrition"
          />
          <div className="mt-6 flex flex-wrap gap-4 justify-center">
            <Link
              to="/sri-lankan-foods"
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2"
            >
              <Search className="w-5 h-5" />
              Explore Foods
            </Link>
            <Link
              to="/meal-log"
              className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2"
            >
              <UtensilsCrossed className="w-5 h-5" />
              Track Your Meals
            </Link>
            <Link
              to="/meal-plans"
              className="px-8 py-4 bg-gradient-to-r from-violet-500 to-indigo-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Get Meal Plan
            </Link>
          </div>
        </section>

        {/* Benefits Overview */}
        <section className="max-w-7xl mx-auto w-full">
          <SectionHeader
            title="Benefits of Using Nutrition Advisor"
            subtitle="Why thousands trust us for their nutrition journey"
          />
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-[24px] bg-gradient-to-br from-white to-slate-50/50 p-6 shadow-lg border border-slate-200/50 hover:shadow-xl transition-all"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{benefit.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Navigation Links */}
        <section className="max-w-7xl mx-auto w-full rounded-[32px] bg-gradient-to-br from-white via-slate-50/30 to-slate-50/30 p-6 sm:p-8 shadow-xl border border-slate-200/50">
          <SectionHeader
            title="Quick Navigation"
            subtitle="Find what you need quickly"
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quickLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <Link
                  key={index}
                  to={link.path}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/50 border border-slate-200/50 hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 group-hover:bg-emerald-500 flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5 text-emerald-600 group-hover:text-white transition-colors" />
                  </div>
                  <span className="font-semibold text-slate-700 group-hover:text-emerald-600 transition-colors">
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <BenefitGrid />

        <LoggingShowcase features={loggingFeatures} />

        <section className="grid gap-6 lg:grid-cols-[3fr,2fr] max-w-7xl mx-auto w-full">
          <div className="rounded-[32px] bg-gradient-to-br from-white to-emerald-50/30 p-6 sm:p-8 shadow-xl border border-emerald-100/50">
            <SectionHeader
              title="Quick add your day"
              subtitle="Tap a staple, adjust portions, done."
            />
            <div className="mt-6">
              <QuickAddGrid items={quickAddItems} />
            </div>
          </div>
          <div className="rounded-[32px] bg-gradient-to-br from-white to-teal-50/30 p-6 sm:p-8 shadow-xl border border-teal-100/50">
            <SectionHeader
              title="Live balance"
              subtitle="Based on your latest logs"
              actionLabel="View history"
            />
            <div className="mt-6 space-y-4">
              {summary?.metrics?.map(metric => (
                <div key={metric.label} className="p-3 rounded-xl bg-white/50">
                  <div className="flex justify-between text-sm font-bold text-slate-700">
                    <span>{metric.label}</span>
                    <span className="text-emerald-600">{metric.value}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Target: {metric.target}</p>
                  <div className="mt-2 h-2.5 rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 shadow-sm"
                      style={{
                        width: metric.value.includes('%') ? metric.value : '60%'
                      }}
                    ></div>
                  </div>
                </div>
              )) || <p className="text-sm text-slate-500">Loading summary...</p>}
              <div className="rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/50 p-4 text-sm text-slate-700 font-medium">
                {summary?.quickTip || tips[0]}
              </div>
            </div>
          </div>
        </section>

        <div className="w-full">
          <CoachJourney />
        </div>

        <section id="plans" className="grid gap-6 lg:grid-cols-2 max-w-7xl mx-auto w-full">
          <div className="rounded-[32px] bg-gradient-to-br from-white to-emerald-50/40 p-6 sm:p-8 shadow-xl border border-emerald-100/50">
            <SectionHeader
              title="Meal plans for locals"
              subtitle="Templates built with Lankan favourites"
            />
            <div className="mt-6">
              <MealPlanTabs plans={mealPlans} />
            </div>
          </div>
          <div className="rounded-[32px] bg-gradient-to-br from-white to-teal-50/40 p-6 sm:p-8 shadow-xl border border-teal-100/50">
            <SectionHeader
              title="Food explorer"
              subtitle="Understand the plates you already love"
              actionLabel="View all"
            />
            <div className="mt-6">
              <FoodExplorerGrid items={foodExplorerItems} />
            </div>
          </div>
        </section>

        <section className="rounded-[32px] bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/30 p-6 sm:p-8 shadow-xl border border-emerald-100/50 max-w-7xl mx-auto w-full">
          <SectionHeader
            title="Coach insights"
            subtitle="Micro lessons to keep your plate honest"
            actionLabel="See library"
          />
          <div className="mt-6">
            <InsightsCarousel insights={insights} />
          </div>
        </section>

        <section className="rounded-[32px] bg-gradient-to-br from-white to-emerald-50/30 p-6 sm:p-8 shadow-xl border border-emerald-100/50 max-w-7xl mx-auto w-full">
          <SectionHeader
            title="Streaks & rewards"
            subtitle="Stay motivated with badges rooted in Lankan habits"
          />
          <div className="mt-6">
            <RewardsStrip badges={rewardBadges} />
          </div>
        </section>

        <div className="w-full max-w-7xl mx-auto">
          <Testimonials entries={testimonials} />
        </div>

        <div className="w-full max-w-7xl mx-auto">
          <CTASection />
        </div>
      </div>
    </main>
  );
};

export default Home;

