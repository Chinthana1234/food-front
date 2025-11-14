const Settings = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Settings</h1>
        <p className="text-slate-400 mb-8">Manage your app settings and preferences</p>
        <div className="space-y-6">
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Notifications</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <span className="text-slate-300">Meal Reminders</span>
                <input type="checkbox" className="w-4 h-4 text-emerald-500 rounded" defaultChecked />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-slate-300">Daily Summary</span>
                <input type="checkbox" className="w-4 h-4 text-emerald-500 rounded" defaultChecked />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-slate-300">Goal Achievements</span>
                <input type="checkbox" className="w-4 h-4 text-emerald-500 rounded" defaultChecked />
              </label>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Units</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Weight Unit</label>
                <select className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
                  <option>Kilograms (kg)</option>
                  <option>Pounds (lbs)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Distance Unit</label>
                <select className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
                  <option>Centimeters (cm)</option>
                  <option>Inches (in)</option>
                </select>
              </div>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-white mb-4">Privacy</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between">
                <span className="text-slate-300">Share anonymous usage data</span>
                <input type="checkbox" className="w-4 h-4 text-emerald-500 rounded" />
              </label>
              <button className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-400 font-semibold py-3 px-6 rounded-lg transition-colors border border-red-500/30">
                Delete Account
              </button>
            </div>
          </div>
          <div className="rounded-2xl bg-slate-800/50 p-6 border border-emerald-500/20">
            <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

