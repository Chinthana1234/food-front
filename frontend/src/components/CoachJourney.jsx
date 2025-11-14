import { useState, useMemo } from 'react';
import { Search, X, UtensilsCrossed, Leaf, Clock, Store, Coffee, ChevronRight, Info } from 'lucide-react';
import { sriLankanFoods } from '../data/sriLankanFoods.js';

const CoachJourney = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedFood, setSelectedFood] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  const filters = [
    { id: 'All', label: 'All Foods', icon: UtensilsCrossed },
    { id: 'Rice and Curry', label: 'Rice and Curry', icon: UtensilsCrossed },
    { id: 'Vegetarian', label: 'Vegetarian', icon: Leaf },
    { id: 'Traditional Foods', label: 'Traditional Foods', icon: Clock },
    { id: 'Street Foods', label: 'Street Foods', icon: Store },
    { id: 'Drinks', label: 'Drinks', icon: Coffee }
  ];

  // Filter and search logic
  const filteredFoods = useMemo(() => {
    return sriLankanFoods.filter(food => {
      const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (food.nameSinhala && food.nameSinhala.includes(searchQuery)) ||
                          food.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = activeFilter === 'All' || 
                           (activeFilter === 'Vegetarian' ? food.isVegetarian : food.category === activeFilter);
      
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  const handleFilterClick = (filterId) => {
    setActiveFilter(filterId);
  };

  const openDetails = (food) => {
    setSelectedFood(food);
  };

  const closeDetails = () => {
    setSelectedFood(null);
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
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-500 font-medium mb-4">Local Food Database</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Sri Lankan Foods
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
            Explore traditional Sri Lankan foods with detailed nutritional information
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full max-w-3xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search foods by name (e.g., Rice, Dhal, Pol Sambol, Kiribath)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 transition-all duration-300 text-base md:text-lg shadow-lg"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="w-full mb-10">
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {filters.map((filter) => {
              const Icon = filter.icon;
              return (
                <button
                  key={filter.id}
                  onClick={() => handleFilterClick(filter.id)}
                  className={`px-6 py-3 rounded-full font-semibold text-sm md:text-base transition-all duration-300 transform flex items-center gap-2 ${
                    activeFilter === filter.id
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg scale-105'
                      : 'bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 border-2 border-slate-200 hover:border-emerald-300 hover:scale-105'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="text-center mb-8">
          <p className="text-slate-600 font-medium">
            Found <span className="text-emerald-600 font-bold">{filteredFoods.length}</span> food{filteredFoods.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Food Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-6 lg:gap-8">
          {filteredFoods.map((food) => (
            <div
              key={food.id}
              onMouseEnter={() => setHoveredCard(food.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`bg-white rounded-3xl overflow-hidden shadow-lg border-2 transition-all duration-300 transform ${
                hoveredCard === food.id
                  ? 'scale-105 -translate-y-2 shadow-2xl border-emerald-400'
                  : 'border-slate-200 hover:shadow-xl hover:-translate-y-1'
              }`}
            >
              {/* Food Image */}
              <div className="relative h-56 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                <img
                  src={food.image}
                  alt={food.name}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    hoveredCard === food.id ? 'scale-110' : 'scale-100'
                  }`}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80';
                  }}
                />
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/90 backdrop-blur-sm text-white text-xs font-semibold shadow-lg">
                    {food.category}
                  </span>
                </div>
                {/* Vegetarian Badge */}
                {food.isVegetarian && (
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 rounded-full bg-green-500/90 backdrop-blur-sm text-white text-xs font-semibold shadow-lg flex items-center gap-1">
                      <Leaf className="w-3 h-3" />
                      Veg
                    </span>
                  </div>
                )}
              </div>

              {/* Food Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{food.name}</h3>
                {food.nameSinhala && (
                  <p className="text-sm text-slate-500 mb-3">{food.nameSinhala}</p>
                )}
                <p className="text-sm text-slate-600 mb-4 line-clamp-3 min-h-[3.75rem]">{food.description}</p>
                
                {/* Calories Display */}
                <div className="flex items-center justify-between mb-4 p-3 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200">
                  <span className="text-sm font-semibold text-slate-700">Calories</span>
                  <span className="text-2xl font-bold text-emerald-600">{food.calories}</span>
                  <span className="text-sm text-slate-500">kcal</span>
                </div>

                {/* View Details Button */}
                <button
                  onClick={() => openDetails(food)}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Info className="w-4 h-4" />
                  View Details
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredFoods.length === 0 && (
          <div className="text-center py-16">
            <UtensilsCrossed className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-slate-700 mb-2">No foods found</h3>
            <p className="text-slate-500">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Food Details Modal */}
        {selectedFood && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
            onClick={closeDetails}
          >
            <div
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all animate-slideUp"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-gradient-to-r from-emerald-500 to-teal-500 p-6 flex items-center justify-between z-10">
                <div>
                  <h2 className="text-3xl font-bold text-white">{selectedFood.name}</h2>
                  {selectedFood.nameSinhala && (
                    <p className="text-emerald-100 mt-1">{selectedFood.nameSinhala}</p>
                  )}
                </div>
                <button
                  onClick={closeDetails}
                  className="text-white hover:text-slate-200 transition-colors p-2 hover:bg-white/20 rounded-full"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left Column - Image and Basic Info */}
                  <div>
                    <div className="rounded-2xl overflow-hidden mb-6 shadow-lg">
                      <img
                        src={selectedFood.image}
                        alt={selectedFood.name}
                        className="w-full h-64 object-cover"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80';
                        }}
                      />
                    </div>
                    <div className="space-y-3">
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-sm text-slate-600">Category</span>
                        <p className="text-lg font-semibold text-slate-900">{selectedFood.category}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                        <span className="text-sm text-slate-600">Serving Size</span>
                        <p className="text-lg font-semibold text-slate-900">{selectedFood.servingSize}</p>
                      </div>
                      <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200">
                        <span className="text-sm text-slate-600">Calories</span>
                        <p className="text-3xl font-bold text-emerald-600">{selectedFood.calories} kcal</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column - Detailed Information */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Description</h3>
                      <p className="text-slate-700">{selectedFood.description}</p>
                    </div>

                    {/* Nutrition Breakdown */}
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-4">Nutrition per Serving</h3>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                          <p className="text-xs text-slate-600 mb-1">Carbohydrates</p>
                          <p className="text-xl font-bold text-slate-900">{selectedFood.carbs}g</p>
                        </div>
                        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                          <p className="text-xs text-slate-600 mb-1">Protein</p>
                          <p className="text-xl font-bold text-slate-900">{selectedFood.protein}g</p>
                        </div>
                        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                          <p className="text-xs text-slate-600 mb-1">Fat</p>
                          <p className="text-xl font-bold text-slate-900">{selectedFood.fat}g</p>
                        </div>
                        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                          <p className="text-xs text-slate-600 mb-1">Fiber</p>
                          <p className="text-xl font-bold text-slate-900">{selectedFood.fiber}g</p>
                        </div>
                        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                          <p className="text-xs text-slate-600 mb-1">Sugar</p>
                          <p className="text-xl font-bold text-slate-900">{selectedFood.sugar}g</p>
                        </div>
                        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                          <p className="text-xs text-slate-600 mb-1">Sodium</p>
                          <p className="text-xl font-bold text-slate-900">{selectedFood.sodium}mg</p>
                        </div>
                      </div>
                    </div>

                    {/* Health Benefits */}
                    {selectedFood.healthBenefits && selectedFood.healthBenefits.length > 0 && (
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Health Benefits</h3>
                        <ul className="space-y-2">
                          {selectedFood.healthBenefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-emerald-500 mt-1">✓</span>
                              <span className="text-slate-700">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Tips */}
                    {selectedFood.tips && selectedFood.tips.length > 0 && (
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-3">Tips</h3>
                        <ul className="space-y-2">
                          {selectedFood.tips.map((tip, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-teal-500 mt-1">💡</span>
                              <span className="text-slate-700">{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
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

export default CoachJourney;
