const HealthInsights = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Health Insights</h1>
        <p className="text-slate-400 mb-8">Personalized health recommendations based on your data</p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Blood Sugar Management</h3>
            <p className="text-slate-300 mb-4">
              Your recent meals show good balance. Consider pairing rice with more vegetables to further stabilize glucose levels.
            </p>
            <div className="flex items-center gap-2 text-emerald-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium">Trending Well</span>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Hydration Status</h3>
            <p className="text-slate-300 mb-4">
              You're 0.3L behind your daily hydration goal. Try drinking king coconut water or plain water before 4PM.
            </p>
            <div className="flex items-center gap-2 text-amber-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span className="text-sm font-medium">Needs Attention</span>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Macro Balance</h3>
            <p className="text-slate-300 mb-4">
              Your protein intake is slightly below target. Consider adding more dhal, fish, or chicken to your meals.
            </p>
            <div className="flex items-center gap-2 text-blue-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium">Good Progress</span>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Meal Timing</h3>
            <p className="text-slate-300 mb-4">
              Your meal timing is consistent. Keep maintaining regular intervals between meals for optimal metabolism.
            </p>
            <div className="flex items-center gap-2 text-emerald-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium">Excellent</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthInsights;

