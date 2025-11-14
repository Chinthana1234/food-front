import { useState } from 'react';
import { User, Save, Edit2, Calculator } from 'lucide-react';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    age: 28,
    gender: 'Male',
    weight: 70, // kg
    height: 175, // cm
    healthGoal: 'Weight Loss',
    preferredFoods: ['Rice and Curry', 'Fish Curry', 'Dhal'],
    allergies: ['None'],
    activityLevel: 'Moderately Active'
  });

  const calculateBMI = () => {
    const heightInMeters = formData.height / 100;
    const bmi = formData.weight / (heightInMeters * heightInMeters);
    return bmi.toFixed(1);
  };

  const getBMICategory = (bmi) => {
    if (bmi < 18.5) return { label: 'Underweight', color: 'text-blue-400' };
    if (bmi < 25) return { label: 'Normal', color: 'text-emerald-400' };
    if (bmi < 30) return { label: 'Overweight', color: 'text-amber-400' };
    return { label: 'Obese', color: 'text-rose-400' };
  };

  const bmi = parseFloat(calculateBMI());
  const bmiCategory = getBMICategory(bmi);

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, this would save to backend
    alert('Profile saved successfully!');
  };

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const healthGoals = [
    'Weight Loss',
    'Weight Gain',
    'Maintain Weight',
    'Muscle Gain',
    'Diabetes Management',
    'Heart Health',
    'General Wellness'
  ];

  const activityLevels = [
    'Sedentary',
    'Lightly Active',
    'Moderately Active',
    'Very Active',
    'Extremely Active'
  ];

  const commonFoods = [
    'Rice and Curry',
    'Kottu',
    'String Hoppers',
    'Hoppers',
    'Fish Curry',
    'Chicken Curry',
    'Dhal',
    'Pol Sambol',
    'Gotukola Sambol',
    'Jackfruit Curry',
    'Milk Rice',
    'Curd'
  ];

  const commonAllergies = [
    'None',
    'Peanuts',
    'Tree Nuts',
    'Dairy',
    'Eggs',
    'Fish',
    'Shellfish',
    'Soy',
    'Wheat',
    'Gluten'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2">User Profile</h1>
          <p className="text-slate-400 text-lg">Manage your personal information and health preferences</p>
        </div>

        {/* Profile Card */}
        <div className="rounded-2xl bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-6 sm:p-8 border border-slate-700">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <User className="w-10 h-10 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {formData.firstName} {formData.lastName}
                </h2>
                <p className="text-slate-400">Member since 2024</p>
              </div>
            </div>
            <button
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-colors"
            >
              {isEditing ? (
                <>
                  <Save className="w-5 h-5" />
                  Save
                </>
              ) : (
                <>
                  <Edit2 className="w-5 h-5" />
                  Edit
                </>
              )}
            </button>
          </div>

          {/* Personal Information */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Personal Information</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">First Name</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => handleChange('firstName', e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Last Name</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => handleChange('lastName', e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Age</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleChange('age', parseInt(e.target.value))}
                  disabled={!isEditing}
                  min="1"
                  max="120"
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => handleChange('gender', e.target.value)}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>
            </div>
          </section>

          {/* Health Metrics */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Health Metrics</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Weight (kg)</label>
                <input
                  type="number"
                  value={formData.weight}
                  onChange={(e) => handleChange('weight', parseFloat(e.target.value))}
                  disabled={!isEditing}
                  min="1"
                  max="300"
                  step="0.1"
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Height (cm)</label>
                <input
                  type="number"
                  value={formData.height}
                  onChange={(e) => handleChange('height', parseInt(e.target.value))}
                  disabled={!isEditing}
                  min="50"
                  max="250"
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
            
            {/* BMI Display */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Calculator className="w-6 h-6 text-emerald-400" />
                  <div>
                    <p className="text-sm text-slate-400">Body Mass Index (BMI)</p>
                    <p className="text-2xl font-bold text-white">{bmi}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-semibold ${bmiCategory.color}`}>
                    {bmiCategory.label}
                  </p>
                  <p className="text-xs text-slate-400">Healthy range: 18.5 - 24.9</p>
                </div>
              </div>
            </div>
          </section>

          {/* Health Goal */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Health Goal</h3>
            <select
              value={formData.healthGoal}
              onChange={(e) => handleChange('healthGoal', e.target.value)}
              disabled={!isEditing}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {healthGoals.map(goal => (
                <option key={goal} value={goal}>{goal}</option>
              ))}
            </select>
          </section>

          {/* Preferred Foods */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Preferred Foods</h3>
            <div className="flex flex-wrap gap-2">
              {commonFoods.map(food => (
                <button
                  key={food}
                  onClick={() => {
                    if (isEditing) {
                      const current = formData.preferredFoods;
                      const updated = current.includes(food)
                        ? current.filter(f => f !== food)
                        : [...current, food];
                      handleChange('preferredFoods', updated);
                    }
                  }}
                  disabled={!isEditing}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    formData.preferredFoods.includes(food)
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  } ${!isEditing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  {food}
                </button>
              ))}
            </div>
          </section>

          {/* Allergies */}
          <section className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Allergies</h3>
            <div className="flex flex-wrap gap-2">
              {commonAllergies.map(allergy => (
                <button
                  key={allergy}
                  onClick={() => {
                    if (isEditing) {
                      const current = formData.allergies;
                      const updated = current.includes(allergy)
                        ? current.filter(a => a !== allergy)
                        : [...current, allergy];
                      handleChange('allergies', updated);
                    }
                  }}
                  disabled={!isEditing}
                  className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                    formData.allergies.includes(allergy)
                      ? 'bg-rose-500 text-white'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  } ${!isEditing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  {allergy}
                </button>
              ))}
            </div>
          </section>

          {/* Activity Level */}
          <section>
            <h3 className="text-xl font-bold text-white mb-4">Activity Level</h3>
            <select
              value={formData.activityLevel}
              onChange={(e) => handleChange('activityLevel', e.target.value)}
              disabled={!isEditing}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {activityLevels.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
            <p className="text-sm text-slate-400 mt-2">
              This helps us calculate your daily calorie needs more accurately.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Profile;
