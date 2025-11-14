// Comprehensive Sri Lankan Food Database with Nutritional Information

export const sriLankanFoods = [
  // Rice and Curry Category
  {
    id: 1,
    name: 'Rice',
    nameSinhala: 'බත්',
    category: 'Rice and Curry',
    description: 'White rice, a staple food in Sri Lankan cuisine',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80',
    calories: 130,
    carbs: 28,
    protein: 2.7,
    fat: 0.3,
    fiber: 0.4,
    sugar: 0.1,
    sodium: 1,
    servingSize: '1 cup (cooked)',
    vitamins: { vitaminC: 0, iron: 0.8, calcium: 16, vitaminB6: 0.1 },
    healthBenefits: [
      'Provides quick energy',
      'Good source of carbohydrates',
      'Low in fat',
      'Easy to digest'
    ],
    whoShouldEat: ['Active individuals', 'Growing children', 'People needing quick energy'],
    healthyAlternatives: ['Red rice', 'Brown rice', 'Kurakkan rice'],
    tips: [
      'Pair with protein and vegetables for balanced meal',
      'Opt for red rice for higher fiber content',
      'Control portion size - use palm size as guide'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 2,
    name: 'Dhal',
    nameSinhala: 'පරිප්පු',
    category: 'Rice and Curry',
    description: 'Lentil curry cooked with coconut milk, spices, and curry leaves',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80',
    calories: 180,
    carbs: 25,
    protein: 9,
    fat: 5,
    fiber: 8,
    sugar: 2,
    sodium: 400,
    servingSize: '1 cup',
    vitamins: { vitaminC: 1, iron: 3.3, calcium: 38, vitaminB6: 0.2 },
    healthBenefits: [
      'High in plant-based protein',
      'Rich in fiber for digestion',
      'Good source of iron',
      'Helps maintain blood sugar levels'
    ],
    whoShouldEat: ['Vegetarians', 'Diabetics', 'People with iron deficiency', 'Weight watchers'],
    healthyAlternatives: ['Green gram curry', 'Chickpea curry', 'Bean curry'],
    tips: [
      'Excellent protein source for vegetarians',
      'High fiber helps with satiety',
      'Reduce coconut milk for lower calories'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 3,
    name: 'Pol Sambol',
    nameSinhala: 'පොල් සම්බෝල්',
    category: 'Rice and Curry',
    description: 'Spicy coconut relish with chili, lime, and onions',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80',
    calories: 120,
    carbs: 5,
    protein: 2,
    fat: 11,
    fiber: 3,
    sugar: 2,
    sodium: 250,
    servingSize: '2 tablespoons',
    vitamins: { vitaminC: 5, iron: 0.5, calcium: 10, vitaminB6: 0.1 },
    healthBenefits: [
      'Healthy fats from coconut',
      'Antioxidants from chili',
      'Adds flavor without excess calories',
      'Contains medium-chain triglycerides'
    ],
    whoShouldEat: ['People needing healthy fats', 'Those wanting flavor variety'],
    healthyAlternatives: ['Gotukola sambol', 'Cucumber salad', 'Mallum'],
    tips: [
      'Use in moderation due to fat content',
      'Great flavor enhancer',
      'Pair with vegetables for balanced meal'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 4,
    name: 'Kiribath',
    nameSinhala: 'කිරිබත්',
    category: 'Traditional Foods',
    description: 'Milk rice - rice cooked in coconut milk, often served on special occasions',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
    calories: 280,
    carbs: 45,
    protein: 4,
    fat: 9,
    fiber: 1,
    sugar: 3,
    sodium: 5,
    servingSize: '1 piece (100g)',
    vitamins: { vitaminC: 0, iron: 1.2, calcium: 25, vitaminB6: 0.1 },
    healthBenefits: [
      'Provides sustained energy',
      'Rich in healthy fats',
      'Traditional comfort food',
      'Good for special occasions'
    ],
    whoShouldEat: ['Special occasions', 'People needing energy', 'Growing children'],
    healthyAlternatives: ['Red rice kiribath', 'Brown rice kiribath'],
    tips: [
      'Enjoy in moderation due to high calories',
      'Pair with protein for balanced meal',
      'Traditional breakfast option'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 5,
    name: 'Polos (Jackfruit Curry)',
    nameSinhala: 'පොලොස්',
    category: 'Traditional Foods',
    description: 'Young jackfruit curry cooked with spices and coconut milk',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80',
    calories: 260,
    carbs: 35,
    protein: 3,
    fat: 12,
    fiber: 6,
    sugar: 8,
    sodium: 350,
    servingSize: '1 cup',
    vitamins: { vitaminC: 15, iron: 0.6, calcium: 30, vitaminB6: 0.3 },
    healthBenefits: [
      'High in fiber - keeps you full longer',
      'Good source of vitamin C',
      'Low glycemic index',
      'Helps with digestion'
    ],
    whoShouldEat: ['Diabetics', 'Weight watchers', 'People needing fiber', 'Vegetarians'],
    healthyAlternatives: ['Green jackfruit curry', 'Brinjal curry', 'Snake gourd curry'],
    tips: [
      'Excellent for afternoon meals',
      'High fiber prevents sugar spikes',
      'Great vegetarian protein alternative'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 6,
    name: 'String Hoppers',
    nameSinhala: 'ඉඳිඅප්ප',
    category: 'Traditional Foods',
    description: 'Steamed rice noodles, typically served for breakfast',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
    calories: 210,
    carbs: 48,
    protein: 4,
    fat: 0.5,
    fiber: 2,
    sugar: 0.5,
    sodium: 10,
    servingSize: '5 pieces',
    vitamins: { vitaminC: 0, iron: 1.5, calcium: 20, vitaminB6: 0.1 },
    healthBenefits: [
      'Low in fat',
      'Good source of carbohydrates',
      'Easy to digest',
      'Traditional breakfast option'
    ],
    whoShouldEat: ['Breakfast lovers', 'People needing quick energy', 'Traditional food enthusiasts'],
    healthyAlternatives: ['Whole wheat string hoppers', 'Kurakkan string hoppers'],
    tips: [
      'Pair with dhal and sambol for balanced meal',
      'Good breakfast option',
      'Control portion size'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 7,
    name: 'Kottu',
    nameSinhala: 'කොත්තු',
    category: 'Street Foods',
    description: 'Chopped roti stir-fried with vegetables, eggs, and/or meat',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
    calories: 540,
    carbs: 65,
    protein: 18,
    fat: 22,
    fiber: 4,
    sugar: 5,
    sodium: 850,
    servingSize: '1 plate',
    vitamins: { vitaminC: 8, iron: 3.5, calcium: 45, vitaminB6: 0.4 },
    healthBenefits: [
      'High in energy',
      'Contains protein and vegetables',
      'Satisfying meal',
      'Good for active individuals'
    ],
    whoShouldEat: ['Active individuals', 'People needing high energy', 'Lunch/dinner option'],
    healthyAlternatives: ['Vegetable kottu', 'Chicken kottu (less oil)', 'Egg kottu'],
    tips: [
      'Request less oil when ordering',
      'Add more vegetables',
      'Good for occasional meals',
      'High calorie - watch portion size'
    ],
    isVegetarian: false,
    isTraditional: true
  },
  {
    id: 8,
    name: 'Milk Rice',
    nameSinhala: 'කිරිබත්',
    category: 'Traditional Foods',
    description: 'Rice cooked in coconut milk, similar to kiribath',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
    calories: 250,
    carbs: 42,
    protein: 3.5,
    fat: 8,
    fiber: 0.8,
    sugar: 2.5,
    sodium: 3,
    servingSize: '1 piece (100g)',
    vitamins: { vitaminC: 0, iron: 1, calcium: 22, vitaminB6: 0.1 },
    healthBenefits: [
      'Sustained energy release',
      'Healthy fats from coconut',
      'Traditional comfort food'
    ],
    whoShouldEat: ['Special occasions', 'Breakfast option', 'Energy seekers'],
    healthyAlternatives: ['Red rice milk rice', 'Brown rice milk rice'],
    tips: [
      'Enjoy in moderation',
      'Pair with protein source',
      'Traditional breakfast favorite'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 9,
    name: 'Curd',
    nameSinhala: 'දඹු',
    category: 'Traditional Foods',
    description: 'Traditional buffalo or cow milk curd, often served with treacle',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80',
    calories: 150,
    carbs: 12,
    protein: 8,
    fat: 8,
    fiber: 0,
    sugar: 12,
    sodium: 50,
    servingSize: '1 cup',
    vitamins: { vitaminC: 0, iron: 0.1, calcium: 300, vitaminB6: 0.1 },
    healthBenefits: [
      'High in calcium for bone health',
      'Probiotics for gut health',
      'Good source of protein',
      'Helps with digestion'
    ],
    whoShouldEat: ['People needing calcium', 'Those with digestive issues', 'Growing children', 'Elderly'],
    healthyAlternatives: ['Low-fat curd', 'Greek yogurt', 'Plant-based yogurt'],
    tips: [
      'Excellent source of probiotics',
      'Pair with fruits instead of treacle for lower sugar',
      'Great for bone health',
      'Consume regularly for gut health'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 10,
    name: 'Pittu',
    nameSinhala: 'පිට්ටු',
    category: 'Traditional Foods',
    description: 'Steamed cylinders of ground rice mixed with coconut',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
    calories: 190,
    carbs: 35,
    protein: 3,
    fat: 5,
    fiber: 2,
    sugar: 1,
    sodium: 5,
    servingSize: '3 pieces',
    vitamins: { vitaminC: 0, iron: 1.2, calcium: 15, vitaminB6: 0.1 },
    healthBenefits: [
      'Good source of carbohydrates',
      'Contains healthy fats',
      'Traditional breakfast option',
      'Moderate calorie content'
    ],
    whoShouldEat: ['Breakfast lovers', 'Traditional food enthusiasts', 'People needing energy'],
    healthyAlternatives: ['Kurakkan pittu', 'Whole wheat pittu'],
    tips: [
      'Pair with curry for balanced meal',
      'Good breakfast option',
      'Moderate portion size recommended'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 11,
    name: 'Hoppers',
    nameSinhala: 'ආප්ප',
    category: 'Traditional Foods',
    description: 'Bowl-shaped pancakes made from fermented rice batter',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
    calories: 120,
    carbs: 25,
    protein: 2.5,
    fat: 1,
    fiber: 0.5,
    sugar: 0.5,
    sodium: 5,
    servingSize: '1 hopper',
    vitamins: { vitaminC: 0, iron: 0.8, calcium: 10, vitaminB6: 0.1 },
    healthBenefits: [
      'Low in calories',
      'Low in fat',
      'Good breakfast option',
      'Easy to digest'
    ],
    whoShouldEat: ['Breakfast lovers', 'Weight watchers', 'People needing light meals'],
    healthyAlternatives: ['Egg hopper', 'Milk hopper'],
    tips: [
      'Pair with curry or sambol',
      'Low calorie breakfast option',
      'Can have multiple for meal'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 12,
    name: 'King Coconut',
    nameSinhala: 'තැඹිලි',
    category: 'Drinks',
    description: 'Refreshing natural coconut water, rich in electrolytes',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80',
    calories: 45,
    carbs: 9,
    protein: 0.5,
    fat: 0.2,
    fiber: 0,
    sugar: 6,
    sodium: 250,
    servingSize: '1 cup (250ml)',
    vitamins: { vitaminC: 3, iron: 0.3, calcium: 24, vitaminB6: 0.1 },
    healthBenefits: [
      'Natural electrolyte replacement',
      'Hydrating',
      'Low in calories',
      'Good for post-exercise recovery'
    ],
    whoShouldEat: ['Athletes', 'People needing hydration', 'Diabetics (in moderation)', 'Everyone'],
    healthyAlternatives: ['Plain water', 'Coconut water (packaged)'],
    tips: [
      'Excellent for hydration',
      'Natural alternative to sports drinks',
      'Consume fresh for best benefits',
      'Great for hot weather'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 13,
    name: 'Milk Tea',
    nameSinhala: 'කිරි තේ',
    category: 'Drinks',
    description: 'Traditional Sri Lankan tea with milk and sugar',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80',
    calories: 120,
    carbs: 18,
    protein: 2,
    fat: 3,
    fiber: 0,
    sugar: 16,
    sodium: 30,
    servingSize: '1 cup',
    vitamins: { vitaminC: 0, iron: 0.2, calcium: 50, vitaminB6: 0 },
    healthBenefits: [
      'Contains antioxidants from tea',
      'Provides energy',
      'Calcium from milk'
    ],
    whoShouldEat: ['Tea lovers', 'People needing energy boost'],
    healthyAlternatives: ['Green tea', 'Herbal tea', 'Tea with kithul instead of sugar'],
    tips: [
      'Reduce sugar for lower calories',
      'Use kithul jaggery as alternative',
      'Limit to 2-3 cups per day',
      'Avoid excessive sugar'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 14,
    name: 'Gotukola Sambol',
    nameSinhala: 'ගොටුකොළ සම්බෝල්',
    category: 'Vegetarian',
    description: 'Traditional leafy green salad with coconut, lime, and chili',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80',
    calories: 45,
    carbs: 4,
    protein: 2,
    fat: 2,
    fiber: 2,
    sugar: 1,
    sodium: 150,
    servingSize: '1 cup',
    vitamins: { vitaminC: 25, iron: 1.5, calcium: 45, vitaminB6: 0.2 },
    healthBenefits: [
      'High in vitamin C',
      'Rich in antioxidants',
      'Low in calories',
      'Helps lower blood sugar spikes',
      'Good for digestion'
    ],
    whoShouldEat: ['Diabetics', 'Weight watchers', 'People needing vitamins', 'Everyone'],
    healthyAlternatives: ['Mukunuwenna sambol', 'Cucumber salad', 'Mallum'],
    tips: [
      'Excellent side dish for rice',
      'Helps balance blood sugar',
      'Add to every meal for nutrients',
      'Low calorie, high nutrition'
    ],
    isVegetarian: true,
    isTraditional: true
  },
  {
    id: 15,
    name: 'Fish Curry',
    nameSinhala: 'මාළු කරි',
    category: 'Rice and Curry',
    description: 'Spicy fish curry cooked with tamarind and traditional spices',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
    calories: 220,
    carbs: 8,
    protein: 25,
    fat: 10,
    fiber: 1,
    sugar: 3,
    sodium: 600,
    servingSize: '1 piece (100g)',
    vitamins: { vitaminC: 2, iron: 1.2, calcium: 35, vitaminB6: 0.5 },
    healthBenefits: [
      'High in protein',
      'Rich in omega-3 fatty acids',
      'Good for heart health',
      'Essential amino acids'
    ],
    whoShouldEat: ['People needing protein', 'Heart health seekers', 'Active individuals', 'Growing children'],
    healthyAlternatives: ['Grilled fish', 'Steamed fish', 'Fish ambulthiyal'],
    tips: [
      'Excellent protein source',
      'Omega-3 benefits for brain and heart',
      'Reduce salt for lower sodium',
      'Pair with vegetables'
    ],
    isVegetarian: false,
    isTraditional: true
  }
];

// Filter categories
export const foodCategories = [
  'All',
  'Rice and Curry',
  'Vegetarian',
  'Traditional Foods',
  'Street Foods',
  'Drinks'
];

// Helper function to get foods by category
export const getFoodsByCategory = (category) => {
  if (category === 'All') return sriLankanFoods;
  if (category === 'Vegetarian') {
    return sriLankanFoods.filter(food => food.isVegetarian);
  }
  return sriLankanFoods.filter(food => food.category === category);
};

// Helper function to search foods
export const searchFoods = (query) => {
  const lowerQuery = query.toLowerCase();
  return sriLankanFoods.filter(food => 
    food.name.toLowerCase().includes(lowerQuery) ||
    food.nameSinhala.includes(lowerQuery) ||
    food.description.toLowerCase().includes(lowerQuery) ||
    food.category.toLowerCase().includes(lowerQuery)
  );
};

