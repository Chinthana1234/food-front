import { useState } from 'react';

const BenefitGrid = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);

  const tabs = [
    { id: 0, label: 'Purpose', icon: '🎯' },
    { id: 1, label: 'Why It Matters', icon: '💚' },
    { id: 2, label: 'How It Works', icon: '⚙️' },
    { id: 3, label: 'Who It\'s For', icon: '👥' }
  ];

  const content = {
    0: {
      title: 'Purpose',
      description: 'Empowering Sri Lankans with AI-powered, culturally-relevant nutrition guidance.',
      details: 'We combine cutting-edge technology with deep understanding of local cuisine to help you make informed dietary choices that align with your lifestyle and health goals.'
    },
    1: {
      title: 'Why Healthy Eating Matters',
      items: [
        { icon: '💚', title: 'Prevent Diseases', desc: 'Reduce diabetes, heart disease risks' },
        { icon: '⚡', title: 'Boost Energy', desc: 'Sustained productivity throughout the day' },
        { icon: '🛡️', title: 'Strong Immunity', desc: 'Fight infections naturally' },
        { icon: '🧠', title: 'Mental Health', desc: 'Better mood and cognitive function' }
      ],
      problems: [
        'Rising diabetes rates across all ages',
        'Limited nutrition awareness',
        'Balancing traditional vs modern diets',
        'Economic and time constraints'
      ]
    },
    2: {
      title: 'How the System Works',
      steps: [
        { icon: '📸', title: 'Scan Meal', desc: 'Photo recognition for Sri Lankan dishes' },
        { icon: '🤖', title: 'AI Analysis', desc: 'Instant nutritional breakdown' },
        { icon: '💡', title: 'Get Guidance', desc: 'Personalized recommendations' }
      ]
    },
    3: {
      title: 'Who It\'s For',
      audiences: [
        { icon: '🎓', title: 'Students', desc: 'Energy & focus for studies' },
        { icon: '💼', title: 'Workers', desc: 'Quick analysis for busy schedules' },
        { icon: '🏥', title: 'Patients', desc: 'Tailored guidance for health conditions' },
        { icon: '👨‍👩‍👧‍👦', title: 'Families', desc: 'Healthy choices for everyone' }
      ]
    }
  };

  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 w-full h-full px-6 md:px-12 lg:px-20 xl:px-24 py-12 md:py-16">
        {/* Header */}
        <div className="w-full mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-500 font-medium mb-4">About Us</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Nutrition Advisor for Sri Lanka
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
            AI-powered nutrition guidance built for Sri Lankan cuisine and lifestyle
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="w-full mb-8">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-all duration-300 transform ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg scale-105'
                    : 'bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 border border-slate-200 hover:border-emerald-300'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="w-full">
          {/* Purpose Tab */}
          {activeTab === 0 && (
            <div className="grid md:grid-cols-2 gap-8 transition-all duration-500">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-emerald-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-5xl mb-4">🎯</div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">{content[0].title}</h2>
                <p className="text-lg text-slate-700 leading-relaxed mb-4">{content[0].description}</p>
                <p className="text-base text-slate-600">{content[0].details}</p>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-8 shadow-xl border border-emerald-200">
                <div className="text-5xl mb-4">🚀</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Vision & Mission</h3>
                <p className="text-base text-slate-700 mb-4">
                  <strong>Vision:</strong> Leading nutrition platform empowering every Sri Lankan to make informed dietary choices.
                </p>
                <p className="text-base text-slate-700">
                  <strong>Mission:</strong> Provide accessible AI-powered guidance that understands local cuisine and addresses health challenges.
                </p>
              </div>
            </div>
          )}

          {/* Why It Matters Tab */}
          {activeTab === 1 && (
            <div className="transition-all duration-500">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {content[1].items.map((item, idx) => (
                  <div
                    key={idx}
                    onMouseEnter={() => setHoveredCard(`benefit-${idx}`)}
                    onMouseLeave={() => setHoveredCard(null)}
                    className={`bg-white rounded-2xl p-6 shadow-lg border border-slate-200 transition-all duration-300 transform ${
                      hoveredCard === `benefit-${idx}` ? 'scale-105 -translate-y-2 shadow-2xl border-emerald-300 bg-emerald-50' : 'hover:shadow-xl'
                    }`}
                  >
                    <div className="text-4xl mb-3">{item.icon}</div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="bg-amber-50/80 border border-amber-200 rounded-3xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Challenges We Address</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {content[1].problems.map((problem, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="text-amber-600 font-bold text-xl">•</span>
                      <span className="text-slate-700">{problem}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* How It Works Tab */}
          {activeTab === 2 && (
            <div className="grid md:grid-cols-3 gap-6 transition-all duration-500">
              {content[2].steps.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-8 shadow-xl border border-slate-200 hover:border-emerald-300 transition-all duration-300 transform hover:-translate-y-3 hover:shadow-2xl group"
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{step.icon}</div>
                  <div className="text-2xl font-bold text-emerald-600 mb-2">{idx + 1}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-600">{step.desc}</p>
                </div>
              ))}
            </div>
          )}

          {/* Who It's For Tab */}
          {activeTab === 3 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-500">
              {content[3].audiences.map((audience, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredCard(`audience-${idx}`)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`bg-white rounded-3xl p-6 shadow-lg border border-slate-200 transition-all duration-300 transform ${
                    hoveredCard === `audience-${idx}` ? 'scale-110 -translate-y-3 shadow-2xl border-emerald-400 bg-gradient-to-br from-emerald-50 to-teal-50' : 'hover:shadow-xl hover:-translate-y-1'
                  }`}
                >
                  <div className="text-5xl mb-4">{audience.icon}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{audience.title}</h3>
                  <p className="text-sm text-slate-600">{audience.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

    </section>
  );
};

export default BenefitGrid;

