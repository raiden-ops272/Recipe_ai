const recipes = [
  {
    id: 1,
    name: 'Creamy Mushroom Pasta',
    description: 'A velvety Italian pasta dish featuring earthy mushrooms in a rich cream sauce. This comforting recipe brings together tender pasta and savory mushrooms for a satisfying meal. Perfect for weeknight dinners when you crave something warm and filling. Ready in just 25 minutes with simple pantry staples you likely already have. The combination of cream, parmesan, and fresh herbs creates an unforgettable flavor experience.',
    image: 'https://images.unsplash.com/photo-1626844131082-256783844137?w=400&h=300&fit=crop',
    time: 25,
    difficulty: 'easy',
    servings: 2,
    cuisine: 'Italian',
    tags: ['Vegetarian', 'Quick', 'Comfort Food'],
    allergens: ['Dairy', 'Gluten'],
    ingredients: [
      { name: 'Pasta', quantity: '200g', haveIt: false },
      { name: 'Mushrooms', quantity: '300g', haveIt: false },
      { name: 'Cream', quantity: '150ml', haveIt: false },
      { name: 'Garlic', quantity: '3 cloves', haveIt: false },
      { name: 'Parmesan', quantity: '50g', haveIt: false },
      { name: 'Olive oil', quantity: '2 tbsp', haveIt: true },
      { name: 'Butter', quantity: '2 tbsp', haveIt: false },
      { name: 'Parsley', quantity: 'handful', haveIt: false }
    ],
    substitutions: [
      { original: 'Cream', alternatives: ['Coconut milk', 'Cashew cream', 'Greek yogurt'] },
      { original: 'Parmesan', alternatives: ['Nutritional yeast', 'Pecorino', 'Grana Padano'] },
      { original: 'Butter', alternatives: ['Olive oil', 'Vegan butter'] }
    ],
    instructions: [
      { step: 1, text: 'Bring a large pot of salted water to boil for the pasta.', warning: null },
      { step: 2, text: 'Clean and slice the mushrooms. Mince the garlic finely.', warning: null },
      { step: 3, text: 'Heat olive oil and butter in a large pan over medium heat.', warning: null },
      { step: 4, text: 'Add garlic and sauté for 1 minute until fragrant.', warning: 'Do not burn the garlic - it becomes bitter!' },
      { step: 5, text: 'Add mushrooms and cook for 5-7 minutes until golden brown and all moisture has evaporated.', warning: null },
      { step: 6, text: 'Cook pasta according to package instructions until al dente.', warning: null },
      { step: 7, text: 'Add cream to the mushrooms and simmer for 3 minutes. Season with salt and pepper.', warning: null },
      { step: 8, text: 'Drain pasta, reserving 1/2 cup of pasta water.', warning: 'The water is hot - be careful!' },
      { step: 9, text: 'Toss pasta with the mushroom sauce, adding pasta water if needed to loosen.', warning: null },
      { step: 10, text: 'Serve immediately topped with grated Parmesan and fresh parsley.', warning: null }
    ],
    nutrition: {
      calories: 580,
      protein: 18,
      carbs: 72,
      fat: 26,
      fiber: 4
    }
  },
  {
    id: 2,
    name: 'One-Pan Lemon Herb Chicken',
    description: 'Juicy chicken thighs roasted with fresh herbs and zesty lemon for maximum flavor with minimal cleanup. This healthy Mediterranean-inspired meal cooks entirely in one pan, making cleanup a breeze. The bright citrus notes complement the savory herbs perfectly. Perfect for busy weeknights when you want a wholesome dinner without the hassle. Serve with crusty bread to soak up the delicious pan juices.',
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&h=300&fit=crop',
    time: 35,
    difficulty: 'medium',
    servings: 4,
    cuisine: 'Mediterranean',
    tags: ['Gluten-Free', 'High Protein', 'One-Pan'],
    allergens: [],
    ingredients: [
      { name: 'Chicken thighs', quantity: '4 pieces', haveIt: false },
      { name: 'Lemon', quantity: '1', haveIt: false },
      { name: 'Fresh herbs', quantity: '1 bunch', haveIt: false },
      { name: 'Potatoes', quantity: '500g', haveIt: false },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'White wine', quantity: '100ml', haveIt: false },
      { name: 'Olive oil', quantity: '3 tbsp', haveIt: true },
      { name: 'Salt & pepper', quantity: 'to taste', haveIt: true }
    ],
    substitutions: [
      { original: 'White wine', alternatives: ['Chicken broth + lemon juice', 'Apple cider vinegar', 'Skip it'] },
      { original: 'Fresh herbs', alternatives: ['Dried herbs (1/3 amount)', 'Italian seasoning'] },
      { original: 'Chicken thighs', alternatives: ['Chicken breast', 'Chicken drumsticks'] }
    ],
    instructions: [
      { step: 1, text: 'Preheat oven to 200°C (400°F).', warning: null },
      { step: 2, text: 'Pat chicken thighs dry with paper towels. Season with salt, pepper, and half the herbs.', warning: null },
      { step: 3, text: 'Cut potatoes into bite-sized pieces. Zest and juice the lemon.', warning: null },
      { step: 4, text: 'Heat oil in an oven-safe pan over medium-high heat.', warning: 'Pan and oil will be hot - use caution!' },
      { step: 5, text: 'Sear chicken skin-side down for 5 minutes until golden brown.', warning: 'Pan handle will get hot in the oven - use oven mitt!' },
      { step: 6, text: 'Flip chicken and add potatoes, garlic, and wine around the chicken.', warning: null },
      { step: 7, text: 'Transfer to oven and roast for 25 minutes until chicken is cooked through.', warning: 'Use oven mitts - pan is extremely hot!' },
      { step: 8, text: 'Remove from oven, garnish with remaining herbs and lemon zest.', warning: 'Hot steam will escape - face away from pan!' }
    ],
    nutrition: {
      calories: 450,
      protein: 32,
      carbs: 28,
      fat: 22,
      fiber: 3
    }
  },
  {
    id: 3,
    name: 'Vegetable Stir-Fry',
    description: 'A vibrant rainbow of crisp-tender vegetables tossed in a savory Asian sauce. This quick 15-minute dish is nutritious, colorful, and endlessly customizable with whatever veggies you have on hand. The high-heat cooking method preserves the vegetables natural crunch and nutrients. Tofu adds protein while absorbing all the delicious sauce flavors. Ideal for meatless Mondays or any day you want a light, healthy meal.',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop',
    time: 15,
    difficulty: 'easy',
    servings: 2,
    cuisine: 'Asian',
    tags: ['Vegan', 'Quick', 'Healthy', 'Low Calorie'],
    allergens: ['Soy', 'Sesame'],
    ingredients: [
      { name: 'Mixed vegetables', quantity: '400g', haveIt: false },
      { name: 'Tofu', quantity: '200g', haveIt: false },
      { name: 'Soy sauce', quantity: '3 tbsp', haveIt: true },
      { name: 'Ginger', quantity: '1 inch', haveIt: false },
      { name: 'Sesame oil', quantity: '1 tbsp', haveIt: true },
      { name: 'Rice', quantity: '150g', haveIt: true },
      { name: 'Garlic', quantity: '2 cloves', haveIt: false },
      { name: 'Green onions', quantity: '2', haveIt: false }
    ],
    substitutions: [
      { original: 'Tofu', alternatives: ['Chicken breast', 'Shrimp', 'Tempeh', 'More vegetables'] },
      { original: 'Soy sauce', alternatives: ['Tamari (GF)', 'Coconut aminos', 'Liquid aminos'] },
      { original: 'Sesame oil', alternatives: ['Peanut oil', 'Vegetable oil'] }
    ],
    instructions: [
      { step: 1, text: 'Start cooking rice according to package instructions.', warning: null },
      { step: 2, text: 'Press tofu to remove excess water, then cut into cubes.', warning: null },
      { step: 3, text: 'Cut vegetables into uniform bite-sized pieces for even cooking.', warning: null },
      { step: 4, text: 'Mix soy sauce, minced ginger, minced garlic, and sesame oil in a small bowl.', warning: null },
      { step: 5, text: 'Heat a wok or large pan over high heat until smoking.', warning: 'High heat can cause oil to splatter - be careful!' },
      { step: 6, text: 'Stir-fry tofu until golden on all sides, about 4-5 minutes. Remove and set aside.', warning: null },
      { step: 7, text: 'Add vegetables and stir-fry for 3-4 minutes until crisp-tender.', warning: null },
      { step: 8, text: 'Return tofu to pan and pour sauce over everything.', warning: null },
      { step: 9, text: 'Toss to coat evenly and cook for 1 more minute.', warning: null },
      { step: 10, text: 'Serve immediately over steamed rice, garnished with green onions.', warning: null }
    ],
    nutrition: {
      calories: 340,
      protein: 14,
      carbs: 48,
      fat: 12,
      fiber: 8
    }
  },
  {
    id: 4,
    name: 'Classic Tomato Soup',
    description: 'A comforting bowl of homemade tomato soup that rivals any diner version. Rich, creamy, and bursting with fresh tomato flavor from ripe, seasonal tomatoes. Slow simmering brings out the natural sweetness and depth of the tomatoes. Pair with grilled cheese for the ultimate nostalgic meal that warms both body and soul. This freezer-friendly recipe makes a large batch perfect for meal prep.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.mrD-vtpA3eFTm7PTWbGMkwHaHa?pid=Api&P=0&h=220',
    time: 40,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'Italian',
    tags: ['Vegetarian', 'Comfort Food', 'Freezer-Friendly'],
    allergens: ['Dairy'],
    ingredients: [
      { name: 'Ripe tomatoes', quantity: '1kg', haveIt: false },
      { name: 'Onion', quantity: '1 large', haveIt: false },
      { name: 'Vegetable broth', quantity: '500ml', haveIt: true },
      { name: 'Heavy cream', quantity: '100ml', haveIt: false },
      { name: 'Fresh basil', quantity: '1 bunch', haveIt: false },
      { name: 'Crusty bread', quantity: '4 slices', haveIt: false },
      { name: 'Olive oil', quantity: '2 tbsp', haveIt: true },
      { name: 'Sugar', quantity: '1 tsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Heavy cream', alternatives: ['Coconut cream', 'Greek yogurt', 'Cashew cream'] },
      { original: 'Fresh tomatoes', alternatives: ['Canned whole tomatoes (800g)', 'San Marzano tomatoes'] },
      { original: 'Vegetable broth', alternatives: ['Chicken broth', 'Water + bouillon'] }
    ],
    instructions: [
      { step: 1, text: 'Roughly chop tomatoes and onion. Set aside.', warning: null },
      { step: 2, text: 'Heat olive oil in a large pot over medium heat.', warning: null },
      { step: 3, text: 'Sauté onion until soft and translucent, about 5 minutes.', warning: null },
      { step: 4, text: 'Add tomatoes and cook for 5 minutes, stirring occasionally.', warning: null },
      { step: 5, text: 'Pour in vegetable broth and bring to a boil.', warning: null },
      { step: 6, text: 'Reduce heat and simmer for 20 minutes.', warning: null },
      { step: 7, text: 'Use an immersion blender to puree until smooth.', warning: 'Hot soup can splash - blend carefully and slowly! Keep blender submerged.' },
      { step: 8, text: 'Stir in cream and heat gently (do not boil).', warning: null },
      { step: 9, text: 'Season with salt, pepper, sugar, and fresh basil.', warning: null },
      { step: 10, text: 'Serve hot with crusty bread on the side.', warning: 'Soup is very hot - let cool slightly before serving to children.' }
    ],
    nutrition: {
      calories: 220,
      protein: 6,
      carbs: 26,
      fat: 12,
      fiber: 5
    }
  },
  {
    id: 5,
    name: 'Mediterranean Quinoa Bowl',
    description: 'A nourishing Buddha bowl packed with protein-rich quinoa, fresh vegetables, and tangy Mediterranean flavors. This vibrant meal prep favorite keeps you energized throughout the day. Creamy feta cheese and briny olives add authentic Greek character. The lemon-tahini dressing ties all the elements together beautifully. Perfect for a light lunch that satisfies without weighing you down.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
    time: 20,
    difficulty: 'easy',
    servings: 2,
    cuisine: 'Mediterranean',
    tags: ['Vegan', 'Gluten-Free', 'Healthy', 'Meal Prep'],
    allergens: [],
    ingredients: [
      { name: 'Quinoa', quantity: '150g', haveIt: false },
      { name: 'Cucumber', quantity: '1', haveIt: false },
      { name: 'Cherry tomatoes', quantity: '200g', haveIt: false },
      { name: 'Red onion', quantity: '1/2', haveIt: false },
      { name: 'Kalamata olives', quantity: '50g', haveIt: false },
      { name: 'Lemon', quantity: '1', haveIt: false },
      { name: 'Olive oil', quantity: '3 tbsp', haveIt: true },
      { name: 'Feta cheese', quantity: '100g', haveIt: false }
    ],
    substitutions: [
      { original: 'Feta cheese', alternatives: ['Vegan feta', 'Goat cheese', 'Skip it'] },
      { original: 'Quinoa', alternatives: ['Brown rice', 'Couscous', 'Bulgur wheat'] }
    ],
    instructions: [
      { step: 1, text: 'Rinse quinoa and cook according to package instructions.', warning: null },
      { step: 2, text: 'Dice cucumber and halve cherry tomatoes. Thinly slice red onion.', warning: null },
      { step: 3, text: 'Make dressing: whisk olive oil, lemon juice, salt, and pepper.', warning: null },
      { step: 4, text: 'Fluff cooked quinoa with a fork and let cool slightly.', warning: null },
      { step: 5, text: 'Combine quinoa, vegetables, and olives in a large bowl.', warning: null },
      { step: 6, text: 'Pour dressing over and toss to combine.', warning: null },
      { step: 7, text: 'Top with crumbled feta cheese and serve.', warning: null }
    ],
    nutrition: {
      calories: 380,
      protein: 12,
      carbs: 42,
      fat: 20,
      fiber: 6
    }
  },
  {
    id: 6,
    name: 'Spicy Chickpea Curry',
    description: 'A fragrant Indian-inspired curry with tender chickpeas simmered in aromatic spices and coconut milk. This plant-based powerhouse is hearty, satisfying, and perfect for meatless Mondays. Warm spices like cumin, coriander, and garam masala create complex layers of flavor. The creamy coconut milk balances the heat from the chili peppers. Serve over basmati rice with fresh cilantro for a complete meal.',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop',
    time: 25,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'Indian',
    tags: ['Vegan', 'Gluten-Free', 'Spicy', 'One-Pot'],
    allergens: [],
    ingredients: [
      { name: 'Chickpeas', quantity: '2 cans', haveIt: false },
      { name: 'Coconut milk', quantity: '400ml', haveIt: false },
      { name: 'Spinach', quantity: '200g', haveIt: false },
      { name: 'Onion', quantity: '1', haveIt: false },
      { name: 'Garlic', quantity: '3 cloves', haveIt: false },
      { name: 'Curry powder', quantity: '2 tbsp', haveIt: true },
      { name: 'Rice', quantity: '200g', haveIt: true },
      { name: 'Vegetable oil', quantity: '2 tbsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Chickpeas', alternatives: ['Canned lentils', 'Black beans', 'Kidney beans'] },
      { original: 'Coconut milk', alternatives: ['Cashew cream', 'Oat cream', 'Heavy cream'] }
    ],
    instructions: [
      { step: 1, text: 'Start cooking rice according to package instructions.', warning: null },
      { step: 2, text: 'Dice onion and mince garlic. Drain and rinse chickpeas.', warning: null },
      { step: 3, text: 'Heat oil in a large pan over medium heat.', warning: null },
      { step: 4, text: 'Sauté onion until soft, about 5 minutes. Add garlic and curry powder, cook 1 minute.', warning: null },
      { step: 5, text: 'Add chickpeas and coconut milk. Simmer for 10 minutes.', warning: null },
      { step: 6, text: 'Stir in spinach and cook until wilted, about 2 minutes.', warning: null },
      { step: 7, text: 'Season with salt and pepper. Serve hot over rice.', warning: null }
    ],
    nutrition: {
      calories: 420,
      protein: 14,
      carbs: 58,
      fat: 18,
      fiber: 12
    }
  },
  
  {
    id: 7,
    name: 'Chicken Adobo',
    description: 'The national dish of the Philippines featuring tender chicken braised in a tangy-savory sauce of vinegar, soy sauce, and garlic. This one-pot wonder gets better with time and pairs perfectly with steamed rice.',
    image: 'https://www.jocooks.com/wp-content/uploads/2021/04/chicken-adobo-1-13.jpg',
    time: 45,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Classic', 'Comfort Food', 'One-Pot', 'Gluten-Free'],
    allergens: ['Soy'],
    ingredients: [
      { name: 'Chicken thighs', quantity: '1kg', haveIt: false },
      { name: 'Soy sauce', quantity: '1/2 cup', haveIt: true },
      { name: 'Vinegar', quantity: '1/3 cup', haveIt: true },
      { name: 'Garlic', quantity: '6 cloves', haveIt: false },
      { name: 'Bay leaves', quantity: '3', haveIt: true },
      { name: 'Black peppercorns', quantity: '1 tsp', haveIt: true },
      { name: 'Rice', quantity: '2 cups', haveIt: true },
      { name: 'Cooking oil', quantity: '2 tbsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Vinegar', alternatives: ['Cane vinegar', 'White vinegar', 'Apple cider vinegar'] },
      { original: 'Chicken thighs', alternatives: ['Chicken legs', 'Pork belly', 'Beef chunks'] }
    ],
    instructions: [
      { step: 1, text: 'Marinate chicken in soy sauce and crushed garlic for 30 minutes (optional).', warning: null },
      { step: 2, text: 'Heat oil in a large pot over medium heat. Sear chicken until browned, about 5 minutes per side.', warning: 'Oil may splatter - use a splatter guard!' },
      { step: 3, text: 'Add remaining garlic, bay leaves, and peppercorns.', warning: null },
      { step: 4, text: 'Pour in soy sauce and vinegar. Do not stir for 2-3 minutes.', warning: null },
      { step: 5, text: 'Add 1 cup water and bring to a boil. Reduce heat and simmer covered for 30 minutes.', warning: null },
      { step: 6, text: 'Remove lid and simmer for another 10 minutes to thicken sauce.', warning: null },
      { step: 7, text: 'Serve hot over steamed rice with sauce spooned over.', warning: 'Sauce is hot - let cool slightly before serving to children.' }
    ],
    nutrition: {
      calories: 380,
      protein: 28,
      carbs: 45,
      fat: 12,
      fiber: 2
    }
  },
  {
    id: 8,
    name: 'Pork Sinigang',
    description: 'A comforting Filipino sour soup with tender pork and fresh vegetables in a tangy tamarind broth. This soul-warming dish is beloved across generations for its unique sour-savory flavor profile.',
    image: 'https://asianinspirations.com.au/wp-content/uploads/2022/07/R02988-Pork-Sinigang.jpg',
    time: 60,
    difficulty: 'medium',
    servings: 6,
    cuisine: 'Filipino',
    tags: ['Soup', 'Comfort Food', 'Tangy', 'Family Meal'],
    allergens: [],
    ingredients: [
      { name: 'Pork ribs', quantity: '1kg', haveIt: false },
      { name: 'Tamarind soup base', quantity: '1 packet', haveIt: false },
      { name: 'Tomatoes', quantity: '3', haveIt: false },
      { name: 'Onion', quantity: '1', haveIt: false },
      { name: 'Kangkong/water spinach', quantity: '1 bunch', haveIt: false },
      { name: 'Radish', quantity: '2', haveIt: false },
      { name: 'Okra', quantity: '8 pieces', haveIt: false },
      { name: 'Long beans', quantity: '100g', haveIt: false },
      { name: 'Green chili', quantity: '2', haveIt: true },
      { name: 'Rice', quantity: '2 cups', haveIt: true }
    ],
    substitutions: [
      { original: 'Tamarind soup base', alternatives: ['Fresh tamarind pods', 'Tamarind paste', 'Lemon juice + fish sauce'] },
      { original: 'Pork ribs', alternatives: ['Salmon', 'Shrimp', 'Beef ribs'] },
      { original: 'Kangkong', alternatives: ['Spinach', 'Bok choy', 'Pechay'] }
    ],
    instructions: [
      { step: 1, text: 'Wash pork ribs and place in a large pot with 8 cups water.', warning: null },
      { step: 2, text: 'Bring to a boil, then reduce heat. Skim off any scum that rises.', warning: null },
      { step: 3, text: 'Add onion and tomatoes. Simmer for 40 minutes until pork is tender.', warning: null },
      { step: 4, text: 'Add tamarind soup base and stir to dissolve.', warning: null },
      { step: 5, text: 'Add radish and long beans. Cook for 5 minutes.', warning: null },
      { step: 6, text: 'Add okra and green chili. Cook for 2 minutes.', warning: null },
      { step: 7, text: 'Add kangkong and turn off heat immediately.', warning: null },
      { step: 8, text: 'Season with fish sauce to taste. Serve hot with rice.', warning: 'Soup is very hot - steam can cause burns!' }
    ],
    nutrition: {
      calories: 280,
      protein: 22,
      carbs: 18,
      fat: 14,
      fiber: 4
    }
  },
  {
    id: 9,
    name: 'Kare-Kare (Oxtail Stew)',
    description: 'A luxurious Filipino peanut stew with fall-off-the-bone oxtail and vegetables in a thick, nutty sauce. Traditionally served with bagoong for a flavor contrast that makes this dish unforgettable.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
    time: 120,
    difficulty: 'hard',
    servings: 6,
    cuisine: 'Filipino',
    tags: ['Traditional', 'Special Occasion', 'Rich Flavor'],
    allergens: ['Peanuts'],
    ingredients: [
      { name: 'Oxtail', quantity: '1kg', haveIt: false },
      { name: 'Peanut butter', quantity: '1/2 cup', haveIt: false },
      { name: 'Rice flour', quantity: '3 tbsp', haveIt: true },
      { name: 'Eggplant', quantity: '2', haveIt: false },
      { name: 'String beans', quantity: '100g', haveIt: false },
      { name: 'Pechay', quantity: '1 bunch', haveIt: false },
      { name: 'Banana blossom', quantity: '1 can', haveIt: false },
      { name: 'Annatto seeds', quantity: '2 tbsp', haveIt: false },
      { name: 'Rice', quantity: '3 cups', haveIt: true }
    ],
    substitutions: [
      { original: 'Oxtail', alternatives: ['Beef chuck', 'Tripe', 'Pork hocks'] },
      { original: 'Annatto seeds', alternatives: ['Paprika + oil', 'Annatto powder', 'Skip for lighter color'] },
      { original: 'Banana blossom', alternatives: ['Artichoke hearts', 'Skip it'] }
    ],
    instructions: [
      { step: 1, text: 'Boil oxtail in water for 10 minutes, then drain and rinse. This removes impurities.', warning: null },
      { step: 2, text: 'Place oxtail in a large pot with fresh water. Boil then simmer for 2 hours until very tender.', warning: null },
      { step: 3, text: 'Toast rice flour in a dry pan until light brown. Set aside.', warning: 'Keep stirring to prevent burning!' },
      { step: 4, text: 'Soak annatto seeds in warm water for 30 minutes to extract color.', warning: null },
      { step: 5, text: 'Add peanut butter and toasted rice flour to the oxtail broth. Stir until smooth.', warning: null },
      { step: 6, text: 'Strain annatto water into the pot for orange color.', warning: null },
      { step: 7, text: 'Add vegetables starting with eggplant (10 min), then beans (5 min), then pechay (2 min).', warning: null },
      { step: 8, text: 'Serve with rice and shrimp paste (bagoong) on the side.', warning: null }
    ],
    nutrition: {
      calories: 520,
      protein: 35,
      carbs: 38,
      fat: 28,
      fiber: 6
    }
  },
  {
    id: 10,
    name: 'Lechon Kawali',
    description: 'Crispy deep-fried pork belly with shatteringly crunchy skin and juicy meat inside. This Filipino fiesta favorite delivers the indulgent flavors of lechon without the need for a whole pig.',
    image: 'https://kusinasecrets.com/wp-content/uploads/2024/10/u3317447599_Closeup_of_golden-brown_crispy_Filipino_Lechon_Ka_3f771339-7714-4d28-8817-66adcae0ff26_3.webp',
    time: 90,
    difficulty: 'medium',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Crispy', 'Pork', 'Deep Fried', 'Party Food'],
    allergens: [],
    ingredients: [
      { name: 'Pork belly', quantity: '1kg', haveIt: false },
      { name: 'Bay leaves', quantity: '4', haveIt: true },
      { name: 'Garlic', quantity: '8 cloves', haveIt: false },
      { name: 'Peppercorns', quantity: '1 tbsp', haveIt: true },
      { name: 'Salt', quantity: '2 tbsp', haveIt: true },
      { name: 'Cooking oil', quantity: '4 cups', haveIt: true },
      { name: 'Vinegar', quantity: '1/2 cup', haveIt: true },
      { name: 'Soy sauce', quantity: '1/4 cup', haveIt: true },
      { name: 'Onion', quantity: '1', haveIt: false }
    ],
    substitutions: [
      { original: 'Pork belly', alternatives: ['Pork shoulder', 'Chicken skin (chicharon-style)'] },
      { original: 'Cooking oil', alternatives: ['Any neutral oil', 'Air fryer (healthier option)'] }
    ],
    instructions: [
      { step: 1, text: 'Place pork belly in a pot with water, bay leaves, garlic, peppercorns, and salt.', warning: null },
      { step: 2, text: 'Boil then simmer for 1 hour until pork is tender but not falling apart.', warning: null },
      { step: 3, text: 'Remove pork and pat completely dry with paper towels. Very important for crispiness!', warning: null },
      { step: 4, text: 'Let pork cool, then refrigerate uncovered for at least 4 hours or overnight.', warning: null },
      { step: 5, text: 'Cut pork into serving pieces. Make sure skin is completely dry.', warning: 'Moisture will cause oil to splatter violently!' },
      { step: 6, text: 'Heat oil in a deep pot to 350°F (175°C).', warning: 'Use a thermometer. Oil is extremely hot and dangerous!' },
      { step: 7, text: 'Deep fry pork pieces, skin side down first, until golden and crispy (about 10-15 min).', warning: 'Stand back - oil will splatter! Use long tongs and a splatter guard.' },
      { step: 8, text: 'Drain on a wire rack. Do not drain on paper towels - steam will soften the skin.', warning: null },
      { step: 9, text: 'Make dipping sauce: mix vinegar, soy sauce, and minced onion.', warning: null },
      { step: 10, text: 'Serve immediately while skin is crispy. Enjoy the crunch!', warning: 'Very hot inside - let cool slightly before biting.' }
    ],
    nutrition: {
      calories: 680,
      protein: 32,
      carbs: 8,
      fat: 58,
      fiber: 0
    }
  },
  {
    id: 11,
    name: 'Pancit Canton',
    description: 'A Filipino stir-fried noodle dish loaded with vegetables, meat, and seafood in a savory sauce. This celebration staple symbolizes long life and prosperity in Filipino culture.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
    time: 30,
    difficulty: 'medium',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Noodles', 'Quick', 'Stir Fry', 'Family Meal'],
    allergens: ['Soy', 'Gluten', 'Shellfish'],
    ingredients: [
      { name: 'Canton noodles', quantity: '500g', haveIt: false },
      { name: 'Chicken breast', quantity: '300g', haveIt: false },
      { name: 'Shrimp', quantity: '200g', haveIt: false },
      { name: 'Cabbage', quantity: '1/4 head', haveIt: false },
      { name: 'Carrots', quantity: '2', haveIt: false },
      { name: 'Snow peas', quantity: '100g', haveIt: false },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'Soy sauce', quantity: '3 tbsp', haveIt: true },
      { name: 'Oyster sauce', quantity: '2 tbsp', haveIt: false },
      { name: 'Chicken broth', quantity: '1 cup', haveIt: true },
      { name: 'Cooking oil', quantity: '3 tbsp', haveIt: true },
      { name: 'Lemon', quantity: '1', haveIt: false }
    ],
    substitutions: [
      { original: 'Canton noodles', alternatives: ['Egg noodles', 'Lo mein noodles', 'Spaghetti (in a pinch)'] },
      { original: 'Oyster sauce', alternatives: ['Hoisin sauce', 'Vegetarian stir-fry sauce'] },
      { original: 'Shrimp', alternatives: ['Pork', 'Beef', 'Extra chicken', 'Tofu'] }
    ],
    instructions: [
      { step: 1, text: 'Soak canton noodles in warm water for 5 minutes to soften. Drain well.', warning: null },
      { step: 2, text: 'Slice chicken thinly. Peel and devein shrimp. Julienne carrots and cabbage.', warning: null },
      { step: 3, text: 'Heat oil in a wok over high heat until smoking.', warning: 'High heat can cause oil to splatter - be careful!' },
      { step: 4, text: 'Stir-fry garlic for 30 seconds until fragrant. Do not burn.', warning: 'Burnt garlic becomes bitter!' },
      { step: 5, text: 'Add chicken and cook for 3 minutes until no longer pink.', warning: null },
      { step: 6, text: 'Add shrimp and cook for 2 minutes until pink. Remove meat and set aside.', warning: null },
      { step: 7, text: 'Add vegetables and stir-fry for 3 minutes until crisp-tender.', warning: null },
      { step: 8, text: 'Add noodles, soy sauce, oyster sauce, and broth. Toss constantly.', warning: null },
      { step: 9, text: 'Return chicken and shrimp to wok. Toss everything together for 2 minutes.', warning: null },
      { step: 10, text: 'Serve hot with calamansi or lemon wedges on the side.', warning: null }
    ],
    nutrition: {
      calories: 420,
      protein: 24,
      carbs: 58,
      fat: 12,
      fiber: 4
    }
  },
  {
    id: 12,
    name: 'Lumpia Shanghai',
    description: 'Crispy Filipino spring rolls filled with seasoned ground pork and vegetables. These addictive bite-sized appetizers disappear quickly at any party and are perfect with sweet chili dipping sauce.',
    image: 'https://tse4.mm.bing.net/th/id/OIP.00ac-dW8hJGUPMrj_JbQfAHaFj?pid=Api&P=0&h=220',
    time: 45,
    difficulty: 'medium',
    servings: 6,
    cuisine: 'Filipino',
    tags: ['Appetizer', 'Party Food', 'Deep Fried', 'Crispy'],
    allergens: ['Eggs', 'Soy', 'Wheat'],
    ingredients: [
      { name: 'Ground pork', quantity: '500g', haveIt: false },
      { name: 'Spring roll wrappers', quantity: '30 pieces', haveIt: false },
      { name: 'Carrots', quantity: '2', haveIt: false },
      { name: 'Onion', quantity: '1', haveIt: false },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'Egg', quantity: '1', haveIt: false },
      { name: 'Soy sauce', quantity: '2 tbsp', haveIt: true },
      { name: 'Salt', quantity: '1 tsp', haveIt: true },
      { name: 'Pepper', quantity: '1/2 tsp', haveIt: true },
      { name: 'Cooking oil', quantity: '4 cups', haveIt: true },
      { name: 'Sweet chili sauce', quantity: 'for dipping', haveIt: false }
    ],
    substitutions: [
      { original: 'Ground pork', alternatives: ['Ground chicken', 'Ground beef', 'Shredded vegetables'] },
      { original: 'Spring roll wrappers', alternatives: ['Rice paper (for fresh lumpia style)', 'Egg roll wrappers'] },
      { original: 'Egg', alternatives: ['Water (to seal)', 'Flour paste'] }
    ],
    instructions: [
      { step: 1, text: 'Finely mince carrots, onion, and garlic. The finer the better!', warning: null },
      { step: 2, text: 'In a bowl, mix ground pork, vegetables, soy sauce, egg, salt, and pepper.', warning: null },
      { step: 3, text: 'Mix thoroughly by hand until sticky. This helps the filling hold together.', warning: 'Wash hands thoroughly before and after handling raw meat!' },
      { step: 4, text: 'Lay wrapper in diamond shape. Place 1 tablespoon filling in a line near the bottom.', warning: null },
      { step: 5, text: 'Fold bottom up over filling, then fold in sides. Roll tightly upward.', warning: 'Roll tightly to prevent air pockets which cause oil to seep in!' },
      { step: 6, text: 'Seal edge with beaten egg or water.', warning: null },
      { step: 7, text: 'Heat oil to 350°F (175°C).', warning: 'Use a thermometer for safety!' },
      { step: 8, text: 'Fry lumpia in batches for 3-4 minutes until golden brown.', warning: 'Do not overcrowd - this lowers oil temperature and makes lumpia greasy!' },
      { step: 9, text: 'Drain on wire rack or paper towels.', warning: null },
      { step: 10, text: 'Serve hot with sweet chili sauce for dipping.', warning: 'Filling is very hot - let cool for 2 minutes before eating.' }
    ],
    nutrition: {
      calories: 280,
      protein: 12,
      carbs: 24,
      fat: 16,
      fiber: 2
    }
  },
  {
    id: 13,
    name: 'Beefsteak',
    description: 'Tender beef slices braised in a savory-tangy sauce of calamansi and soy sauce with caramelized onions. This Filipino beef steak is simple yet packed with bold umami flavors that pair perfectly with steamed rice.',
    image: 'https://panlasangpinoy.com/wp-content/uploads/2018/11/Bistek-tagalog.jpg',
    time: 35,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Beef', 'Quick', 'Salty', 'Family Meal'],
    allergens: ['Soy', 'Citrus'],
    ingredients: [
      { name: 'Beef sirloin', quantity: '500g', haveIt: false },
      { name: 'Calamansi', quantity: '10', haveIt: false },
      { name: 'Soy sauce', quantity: '1/3 cup', haveIt: true },
      { name: 'Onion', quantity: '2 large', haveIt: false },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'Peppercorns', quantity: '1 tsp', haveIt: true },
      { name: 'Cooking oil', quantity: '3 tbsp', haveIt: true },
      { name: 'Water', quantity: '1/2 cup', haveIt: true },
      { name: 'Rice', quantity: '2 cups', haveIt: true }
    ],
    substitutions: [
      { original: 'Calamansi', alternatives: ['Lemon + lime mix', 'Lime juice', 'Lemon juice'] },
      { original: 'Beef sirloin', alternatives: ['Flank steak', 'Round steak', 'Pork chops'] }
    ],
    instructions: [
      { step: 1, text: 'Slice beef thinly against the grain. Tenderize with meat mallet if needed.', warning: null },
      { step: 2, text: 'Squeeze calamansi juice and mix with soy sauce. Marinate beef for 30 minutes.', warning: 'Acid in citrus starts "cooking" beef - do not marinate longer than 1 hour!' },
      { step: 3, text: 'Heat oil in a pan over medium-high heat.', warning: null },
      { step: 4, text: 'Fry beef slices in batches for 1-2 minutes per side. Do not overcook!', warning: 'Overcooked beef becomes tough and chewy!' },
      { step: 5, text: 'Remove beef and set aside. Keep warm.', warning: null },
      { step: 6, text: 'In the same pan, sauté garlic and half the onions until soft.', warning: null },
      { step: 7, text: 'Pour in marinade and water. Simmer for 3 minutes.', warning: null },
      { step: 8, text: 'Add beef back to pan and heat through for 1 minute.', warning: null },
      { step: 9, text: 'Top with remaining raw onion rings. Cover and let steam for 2 minutes.', warning: null },
      { step: 10, text: 'Serve immediately over rice. The onions should be slightly softened but still crisp.', warning: null }
    ],
    nutrition: {
      calories: 320,
      protein: 28,
      carbs: 42,
      fat: 8,
      fiber: 2
    }
  },
  {
    id: 14,
    name: 'Tinola (Chicken Ginger Soup)',
    description: 'A comforting Filipino chicken soup with warming ginger, fresh papaya, and leafy greens. This light and nourishing broth is the ultimate comfort food when you are feeling under the weather.',
    image: 'https://www.hungryhuy.com/wp-content/uploads/chicken-tinola-sq.jpg',
    time: 40,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Soup', 'Healthy', 'Comfort Food', 'Light'],
    allergens: ['Fish'],
    ingredients: [
      { name: 'Chicken', quantity: '1 whole, cut up', haveIt: false },
      { name: 'Ginger', quantity: '100g, sliced', haveIt: false },
      { name: 'Green papaya', quantity: '1/2', haveIt: false },
      { name: 'Chili leaves', quantity: '1 bunch', haveIt: false },
      { name: 'Onion', quantity: '1', haveIt: false },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'Fish sauce', quantity: '3 tbsp', haveIt: true },
      { name: 'Cooking oil', quantity: '2 tbsp', haveIt: true },
      { name: 'Rice', quantity: '2 cups', haveIt: true }
    ],
    substitutions: [
      { original: 'Green papaya', alternatives: ['Sayote', 'Green papaya (canned)', 'Potatoes'] },
      { original: 'Chili leaves', alternatives: ['Spinach', 'Malunggay', 'Kangkong'] },
      { original: 'Fish sauce', alternatives: ['Salt', 'Soy sauce', 'Sea salt'] }
    ],
    instructions: [
      { step: 1, text: 'Heat oil in a pot over medium heat.', warning: null },
      { step: 2, text: 'Sauté ginger slices for 2 minutes until fragrant and slightly golden.', warning: null },
      { step: 3, text: 'Add onion and garlic. Cook until onion is translucent.', warning: null },
      { step: 4, text: 'Add chicken pieces and sear for 5 minutes until slightly browned.', warning: null },
      { step: 5, text: 'Add 6 cups water. Bring to a boil then simmer for 20 minutes.', warning: null },
      { step: 6, text: 'Add papaya and cook for 10 minutes until tender but not mushy.', warning: null },
      { step: 7, text: 'Season with fish sauce to taste.', warning: null },
      { step: 8, text: 'Add chili leaves and turn off heat immediately. Do not overcook leaves!', warning: 'Leaves become bitter and slimy if overcooked!' },
      { step: 9, text: 'Serve hot with rice. The ginger broth should be aromatic and warming.', warning: 'Soup is hot - let cool slightly before serving to children.' }
    ],
    nutrition: {
      calories: 240,
      protein: 22,
      carbs: 15,
      fat: 12,
      fiber: 3
    }
  },
  {
    id: 15,
    name: 'Ginisang Monggo',
    description: 'Hearty mung bean stew with leafy greens and smoky pork or fish. This humble Filipino comfort dish is packed with plant-based protein and fiber, perfect for a meatless Friday tradition.',
    image: 'https://yummykitchentv.com/wp-content/uploads/2022/01/ginisang-munggo-yummy-kitchen.jpg',
    time: 50,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Vegetarian', 'Healthy', 'Budget', 'High Fiber'],
    allergens: [],
    ingredients: [
      { name: 'Mung beans', quantity: '1 cup', haveIt: false },
      { name: 'Spinach', quantity: '2 cups', haveIt: false },
      { name: 'Tomato', quantity: '2', haveIt: false },
      { name: 'Onion', quantity: '1', haveIt: false },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'Ginger', quantity: '1 inch', haveIt: false },
      { name: 'Cooking oil', quantity: '2 tbsp', haveIt: true },
      { name: 'Fish sauce', quantity: '2 tbsp', haveIt: true },
      { name: 'Rice', quantity: '2 cups', haveIt: true }
    ],
    substitutions: [
      { original: 'Mung beans', alternatives: ['Lentils', 'Split peas', 'Adzuki beans'] },
      { original: 'Fish sauce', alternatives: ['Salt', 'Soy sauce', 'Vegetable broth'] },
      { original: 'Spinach', alternatives: ['Kangkong', 'Malunggay', 'Pechay'] }
    ],
    instructions: [
      { step: 1, text: 'Rinse mung beans and soak in water for at least 1 hour (or overnight).', warning: null },
      { step: 2, text: 'Boil mung beans in 4 cups water for 30-40 minutes until soft and mushy.', warning: null },
      { step: 3, text: 'In a separate pan, heat oil and sauté garlic, onion, ginger, and tomatoes until soft.', warning: null },
      { step: 4, text: 'Add the sautéed aromatics to the cooked mung beans.', warning: null },
      { step: 5, text: 'Simmer together for 10 minutes, mashing some beans to thicken the stew.', warning: null },
      { step: 6, text: 'Season with fish sauce to taste.', warning: null },
      { step: 7, text: 'Add spinach and cook for 2 minutes until wilted.', warning: null },
      { step: 8, text: 'Serve hot over rice. Traditionally eaten on Fridays.', warning: null }
    ],
    nutrition: {
      calories: 180,
      protein: 10,
      carbs: 28,
      fat: 6,
      fiber: 8
    }
  },
  {
    id: 16,
    name: 'Pork Sisig',
    description: 'Sizzling diced pork face and ears with citrus, onions, and chili on a hot plate. This famous Kapampangan dish is a beer match favorite, served with a raw egg that cooks on the hot plate.',
    image: 'https://www.ajinomoto.com.ph/ajinomoto-static/web/wp-content/uploads/2018/11/Pork-Sisig-2.jpg',
    time: 60,
    difficulty: 'hard',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Pork', 'Spicy', 'Appetizer', 'Beer Food'],
    allergens: ['Soy', 'Eggs'],
    ingredients: [
      { name: 'Pork face/ears', quantity: '1kg', haveIt: false },
      { name: 'Chicken liver', quantity: '200g', haveIt: false },
      { name: 'Onion', quantity: '2', haveIt: false },
      { name: 'Garlic', quantity: '6 cloves', haveIt: false },
      { name: 'Calamansi', quantity: '6', haveIt: false },
      { name: 'Soy sauce', quantity: '2 tbsp', haveIt: true },
      { name: 'Vinegar', quantity: '1 tbsp', haveIt: true },
      { name: 'Green chili', quantity: '4', haveIt: true },
      { name: 'Mayonnaise', quantity: '2 tbsp', haveIt: false },
      { name: 'Egg', quantity: '1', haveIt: false },
      { name: 'Cooking oil', quantity: '3 tbsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Pork face/ears', alternatives: ['Pork belly', 'Pork shoulder', 'Chicken skin'] },
      { original: 'Chicken liver', alternatives: ['Pork liver', 'Skip it (less authentic)'] },
      { original: 'Mayonnaise', alternatives: ['Plain yogurt', 'Sour cream'] }
    ],
    instructions: [
      { step: 1, text: 'Boil pork in salted water for 45 minutes until very tender. Let cool.', warning: null },
      { step: 2, text: 'Grill or pan-fry boiled pork until crispy and charred. Chop into small pieces.', warning: null },
      { step: 3, text: 'Sauté chicken liver until cooked through, then chop finely.', warning: 'Make sure liver is fully cooked - no pink inside!' },
      { step:  4, text: 'Heat oil in a sizzling plate or cast iron pan over high heat until very hot.', warning: 'Pan will be extremely hot - use oven mitts and caution!' },
      { step: 5, text: 'Sauté garlic and half the onion until fragrant and slightly caramelized.', warning: null },
      { step: 6, text: 'Add chopped pork and liver. Mix well and flatten on the hot plate.', warning: 'The sizzling sound is normal - stand back from steam!' },
      { step: 7, text: 'Add calamansi juice, soy sauce, vinegar, and green chili. Mix well.', warning: null },
      { step: 8, text: 'Add mayonnaise and stir until creamy. Top with remaining raw onion.', warning: null },
      { step: 9, text: 'Make a well in center and crack egg into it. The heat will partially cook it.', warning: 'Do not fully cook egg - runny yolk is traditional!' },
      { step: 10, text: 'Serve immediately while sizzling. Mix everything together at the table.', warning: 'Plate is extremely hot - use a trivet and warn guests!' }
    ],
    nutrition: {
      calories: 420,
      protein: 24,
      carbs: 12,
      fat: 32,
      fiber: 2
    }
  },
  
  {
    id: 17,
    name: 'Pinakbet (Pakbet)',
    description: 'A vibrant vegetable stew from Ilocos featuring bittermelon, squash, eggplant, and string beans with shrimp paste. This healthy dish showcases the natural flavors of fresh Filipino vegetables.',
    image: 'https://i.pinimg.com/originals/00/7e/49/007e49db70d80b2d578dbb31669e0aa8.jpg',
    time: 35,
    difficulty: 'medium',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Vegetable', 'Healthy', 'One-Pot', 'Shrimp Paste'],
    allergens: ['Shellfish'],
    ingredients: [
      { name: 'Eggplant', quantity: '2 pieces', haveIt: false },
      { name: 'Bitter melon', quantity: '1 piece', haveIt: false },
      { name: 'String beans', quantity: '200g', haveIt: false },
      { name: 'Okra', quantity: '10 pieces', haveIt: false },
      { name: 'Squash', quantity: '300g', haveIt: false },
      { name: 'Tomatoes', quantity: '3 pieces', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: false },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'Shrimp paste (bagoong)', quantity: '2 tbsp', haveIt: false },
      { name: 'Pork belly', quantity: '200g', haveIt: false },
      { name: 'Cooking oil', quantity: '2 tbsp', haveIt: true },
      { name: 'Water', quantity: '1 cup', haveIt: true }
    ],
    substitutions: [
      { original: 'Shrimp paste', alternatives: ['Fish sauce', 'Salt', 'Skip for vegetarian'] },
      { original: 'Bitter melon', alternatives: ['Zucchini', 'Cucumber', 'More eggplant'] },
      { original: 'Pork belly', alternatives: ['Shrimp', 'Skip for vegetarian version'] }
    ],
    instructions: [
      { step: 1, text: 'Cut all vegetables into uniform bite-sized pieces. Set aside.', warning: null },
      { step: 2, text: 'Heat oil in a pot and sauté pork belly until slightly browned and oil is released.', warning: 'Oil may splatter - use caution!' },
      { step: 3, text: 'Add onion and garlic, sauté until fragrant.', warning: null },
      { step: 4, text: 'Add tomatoes and cook until soft, about 3 minutes.', warning: null },
      { step: 5, text: 'Add squash and water. Cover and simmer for 5 minutes.', warning: null },
      { step: 6, text: 'Add eggplant, bitter melon, and string beans. Cover and cook 5 more minutes.', warning: null },
      { step: 7, text: 'Add okra and shrimp paste. Mix gently to combine.', warning: 'Shrimp paste is very salty - start with less!' },
      { step: 8, text: 'Simmer uncovered until vegetables are tender but not mushy, about 5 minutes.', warning: 'Do not overcook - vegetables should keep their shape!' },
      { step: 9, text: 'Adjust seasoning if needed. Serve hot with rice.', warning: null }
    ],
    nutrition: { calories: 220, protein: 12, carbs: 18, fat: 14, fiber: 6 }
  },
  {
    id: 18,
    name: 'Escabeche (Sweet & Sour Fish)',
    description: 'Crispy fried whole fish topped with a vibrant sweet and sour sauce with bell peppers and ginger. This festive Filipino dish brings together tangy, sweet, and savory flavors in perfect harmony.',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop',
    time: 40,
    difficulty: 'medium',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Fish', 'Sweet & Sour', 'Healthy', 'Gluten-Free'],
    allergens: ['Fish', 'Soy'],
    ingredients: [
      { name: 'Whole tilapia', quantity: '2 pieces', haveIt: false },
      { name: 'Carrots', quantity: '1 piece', haveIt: false },
      { name: 'Red bell pepper', quantity: '1 piece', haveIt: false },
      { name: 'Green bell pepper', quantity: '1 piece', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: false },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'Ginger', quantity: '1 inch', haveIt: false },
      { name: 'Vinegar', quantity: '1/3 cup', haveIt: true },
      { name: 'Sugar', quantity: '3 tbsp', haveIt: true },
      { name: 'Tomato ketchup', quantity: '2 tbsp', haveIt: false },
      { name: 'Soy sauce', quantity: '1 tbsp', haveIt: true },
      { name: 'Cooking oil', quantity: '1 cup', haveIt: true }
    ],
    substitutions: [
      { original: 'Tilapia', alternatives: ['Red snapper', 'Bangus', 'Grouper', 'Any white fish'] },
      { original: 'Tomato ketchup', alternatives: ['Tomato sauce + sugar', 'Banana ketchup'] }
    ],
    instructions: [
      { step: 1, text: 'Clean and score fish on both sides. Pat dry with paper towels.', warning: 'Remove all scales and clean inside cavity thoroughly!' },
      { step: 2, text: 'Season fish with salt and pepper. Heat oil in a wok for deep frying.', warning: 'Oil will be very hot - use caution!' },
      { step: 3, text: 'Fry fish until golden brown and crispy, about 5-7 minutes per side.', warning: 'Stand back - oil may splatter violently!' },
      { step: 4, text: 'Remove fish and drain on paper towels. Keep warm.', warning: null },
      { step: 5, text: 'Remove excess oil, leaving about 3 tbsp. Sauté garlic, ginger, and onion.', warning: null },
      { step: 6, text: 'Add carrots and cook for 2 minutes until slightly tender.', warning: null },
      { step: 7, text: 'Mix vinegar, sugar, ketchup, soy sauce, and 1/2 cup water. Pour into pan.', warning: 'Vinegar fumes are strong - ventilate!' },
      { step: 8, text: 'Add bell peppers. Bring sauce to a boil and simmer for 2 minutes.', warning: null },
      { step: 9, text: 'Pour sauce over fried fish. Serve immediately with rice.', warning: null }
    ],
    nutrition: { calories: 320, protein: 28, carbs: 22, fat: 14, fiber: 3 }
  },
  {
    id: 19,
    name: 'Inihaw na Bangus (Grilled Milkfish)',
    description: 'Fresh milkfish stuffed with tomatoes and onions, then grilled to smoky perfection. This healthy Filipino seafood dish highlights the natural sweetness of the national fish of the Philippines.',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
    time: 25,
    difficulty: 'easy',
    servings: 2,
    cuisine: 'Filipino',
    tags: ['Fish', 'Grilled', 'Healthy', 'Low Carb'],
    allergens: ['Fish'],
    ingredients: [
      { name: 'Whole milkfish (bangus)', quantity: '1 piece', haveIt: false },
      { name: 'Calamansi', quantity: '8 pieces', haveIt: false },
      { name: 'Tomatoes', quantity: '2 pieces', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: false },
      { name: 'Ginger', quantity: '2 inches', haveIt: false },
      { name: 'Cooking oil', quantity: '2 tbsp', haveIt: true },
      { name: 'Salt', quantity: '1 tsp', haveIt: true },
      { name: 'Black pepper', quantity: '1/2 tsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Milkfish', alternatives: ['Tilapia', 'Snapper', 'Mackerel', 'Any fish'] },
      { original: 'Calamansi', alternatives: ['Lime', 'Lemon', 'Vinegar'] }
    ],
    instructions: [
      { step: 1, text: 'Have fish vendor debone bangus or butterfly cut it. Clean thoroughly.', warning: 'Bangus has many small bones - ask for help deboning!' },
      { step: 2, text: 'Mix calamansi juice, salt, and pepper. Marinate fish for 15 minutes.', warning: 'Do not marinate too long - citrus "cooks" fish!' },
      { step: 3, text: 'Make stuffing: mix chopped tomatoes, onion, and ginger.', warning: null },
      { step: 4, text: 'Stuff mixture into fish cavity. Brush outside with oil.', warning: null },
      { step: 5, text: 'Preheat grill to medium-high heat. Clean grates well.', warning: 'Grill will be hot - use long tongs!' },
      { step: 6, text: 'Grill fish skin-side down first for 5-7 minutes. Do not move.', warning: 'Fish may stick - be patient before flipping!' },
      { step: 7, text: 'Flip carefully and grill other side for 5 minutes until cooked.', warning: 'Fish is delicate - flip gently with two spatulas!' },
      { step: 8, text: 'Serve with dipping sauce of calamansi, soy sauce, and chili.', warning: null }
    ],
    nutrition: { calories: 280, protein: 32, carbs: 8, fat: 14, fiber: 2 }
  },
  {
    id: 20,
    name: 'Daing na Bangus (Marinated Milkfish)',
    description: 'Butterflied milkfish marinated in vinegar and garlic then fried until crispy. This Filipino breakfast staple pairs perfectly with garlic fried rice and sunny side up eggs for a traditional silog meal.',
    image: 'https://tse4.mm.bing.net/th/id/OIP.c_sr-65QG43FTTWYgHhodwHaHa?pid=Api&P=0&h=220',
    time: 20,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Fish', 'Breakfast', 'Quick', 'Marinated'],
    allergens: ['Fish'],
    ingredients: [
      { name: 'Milkfish (bangus)', quantity: '1 whole', haveIt: false },
      { name: 'Garlic', quantity: '8 cloves', haveIt: false },
      { name: 'Vinegar', quantity: '1/2 cup', haveIt: true },
      { name: 'Salt', quantity: '1 tsp', haveIt: true },
      { name: 'Black pepper', quantity: '1/2 tsp', haveIt: true },
      { name: 'Cooking oil', quantity: '3 tbsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Milkfish', alternatives: ['Galunggong', 'Tilapia', 'Any firm white fish'] },
      { original: 'Vinegar', alternatives: ['Cane vinegar', 'White vinegar'] }
    ],
    instructions: [
      { step: 1, text: 'Have bangus butterflied and deboned. Clean and pat dry.', warning: null },
      { step: 2, text: 'Crush garlic cloves and mix with vinegar, salt, and pepper.', warning: null },
      { step: 3, text: 'Place fish in a shallow dish and pour marinade over it.', warning: 'Ensure marinade covers all parts of fish!' },
      { step: 4, text: 'Marinate in refrigerator for at least 4 hours or overnight.', warning: 'Fish can be marinated up to 2 days in fridge!' },
      { step: 5, text: 'Heat oil in a pan over medium heat. Shake off excess marinade.', warning: null },
      { step: 6, text: 'Fry fish skin-side down first until crispy, about 4-5 minutes.', warning: 'Oil may splatter - use a splatter guard!' },
      { step: 7, text: 'Flip and fry other side until golden brown and cooked through.', warning: null },
      { step: 8, text: 'Serve with garlic rice and atchara (pickled papaya).', warning: 'Fish has small bones - eat carefully!' }
    ],
    nutrition: { calories: 260, protein: 30, carbs: 4, fat: 14, fiber: 0 }
  },
  {
    id: 21,
    name: 'Ginataang Tilapia',
    description: 'Tender tilapia fillets simmered in rich coconut milk with vegetables and spices. This creamy Bicolano-inspired dish brings tropical comfort with every spoonful of that luscious coconut sauce.',
    image: 'https://tse3.mm.bing.net/th/id/OIP.3R8Hk59mC6lJwJY-uDOsdgHaFn?pid=Api&P=0&h=220',
    time: 30,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Fish', 'Coconut', 'Spicy', 'One-Pot'],
    allergens: ['Fish', 'Shellfish'],
    ingredients: [
      { name: 'Tilapia', quantity: '4 pieces', haveIt: false },
      { name: 'Coconut milk', quantity: '2 cups', haveIt: false },
      { name: 'Coconut cream', quantity: '1/2 cup', haveIt: false },
      { name: 'Garlic', quantity: '6 cloves', haveIt: false },
      { name: 'Ginger', quantity: '2 inches', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: false },
      { name: 'Green chili', quantity: '4 pieces', haveIt: true },
      { name: 'Fish sauce', quantity: '1 tbsp', haveIt: true },
      { name: 'Spinach or pechay', quantity: '2 cups', haveIt: false },
      { name: 'Cooking oil', quantity: '2 tbsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Tilapia', alternatives: ['Bangus', 'Galunggong', 'Any fish'] },
      { original: 'Coconut cream', alternatives: ['More coconut milk', 'Evaporated milk'] },
      { original: 'Spinach', alternatives: ['Kangkong', 'Pechay', 'Mustasa'] }
    ],
    instructions: [
      { step: 1, text: 'Clean fish and make 2-3 diagonal cuts on each side. Pat dry.', warning: null },
      { step: 2, text: 'Season fish with salt and pepper. Pan-fry until golden on both sides.', warning: 'Do not cook through - just brown the outside!' },
      { step: 3, text: 'Remove fish. In the same pan, sauté ginger, garlic, and onion.', warning: null },
      { step: 4, text: 'Pour in coconut milk and bring to a gentle simmer. Do not boil vigorously.', warning: 'High heat will make coconut milk separate!' },
      { step: 5, text: 'Add fish sauce and green chili. Simmer for 5 minutes.', warning: null },
      { step: 6, text: 'Return fish to pan and spoon sauce over them. Simmer 5 minutes.', warning: 'Fish is delicate - do not stir vigorously!' },
      { step: 7, text: 'Add coconut cream and simmer until slightly thickened.', warning: null },
      { step: 8, text: 'Add spinach and cook just until wilted, about 1 minute.', warning: 'Do not overcook greens!' },
      { step: 9, text: 'Serve hot with rice. Spoon extra sauce over fish.', warning: null }
    ],
    nutrition: { calories: 340, protein: 26, carbs: 8, fat: 24, fiber: 2 }
  },
 
  {
    id: 22,
    name: 'Margherita Pizza',
    description: 'A classic Neapolitan pizza with simple fresh ingredients: San Marzano tomatoes, mozzarella, basil, and olive oil. This iconic Italian dish represents the colors of the Italian flag in every bite.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
    time: 45,
    difficulty: 'medium',
    servings: 2,
    cuisine: 'Italian',
    tags: ['Vegetarian', 'Classic', 'Homemade', 'Cheese'],
    allergens: ['Gluten', 'Dairy'],
    ingredients: [
      { name: 'Pizza dough', quantity: '1 ball', haveIt: false },
      { name: 'San Marzano tomatoes', quantity: '400g can', haveIt: false },
      { name: 'Fresh mozzarella', quantity: '250g', haveIt: false },
      { name: 'Fresh basil', quantity: '1 bunch', haveIt: false },
      { name: 'Olive oil', quantity: '2 tbsp', haveIt: true },
      { name: 'Salt', quantity: '1 tsp', haveIt: true },
      { name: 'Semolina flour', quantity: '2 tbsp', haveIt: false }
    ],
    substitutions: [
      { original: 'Pizza dough', alternatives: ['Store-bought dough', 'Flatbread', 'Tortilla'] },
      { original: 'San Marzano tomatoes', alternatives: ['Any canned tomatoes', 'Fresh tomatoes'] },
      { name: 'Fresh mozzarella', alternatives: ['Regular mozzarella', 'Bocconcini', 'Buratta'] }
    ],
    instructions: [
      { step: 1, text: 'Preheat oven to highest setting (250-300°C) with pizza stone inside.', warning: 'Oven is extremely hot - use caution!' },
      { step: 2, text: 'Make sauce: crush tomatoes by hand, add salt and a drizzle of olive oil.', warning: null },
      { step: 3, text: 'Stretch dough into a thin round, leaving edges slightly thicker for crust.', warning: 'Work quickly - dough will stick if too warm!' },
      { step: 4, text: 'Place on semolina-dusted pizza peel or upside-down baking sheet.', warning: null },
      { step: 5, text: 'Spread thin layer of sauce, leaving 1-inch border for crust.', warning: 'Too much sauce makes pizza soggy!' },
      { step: 6, text: 'Tear mozzarella into pieces and distribute evenly.', warning: 'Do not overload with cheese!' },
      { step: 7, text: 'Drizzle with olive oil and slide onto hot pizza stone.', warning: 'Stone is extremely hot - be careful!' },
      { step: 8, text: 'Bake for 8-12 minutes until crust is charred and cheese is bubbling.', warning: 'Watch closely - burns quickly at high heat!' },
      { step: 9, text: 'Remove and immediately top with fresh basil leaves.', warning: 'Basil goes on AFTER baking!' },
      { step: 10, text: 'Drizzle with more olive oil, slice, and serve hot.', warning: 'Cheese is extremely hot - let cool 2 minutes!' }
    ],
    nutrition: { calories: 580, protein: 22, carbs: 72, fat: 24, fiber: 4 }
  },
  {
    id: 23,
    name: 'Risotto Milanese',
    description: 'Creamy Italian rice dish with golden saffron threads creating its signature yellow color. This luxurious Northern Italian specialty is rich, comforting, and perfect for special occasions.',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop',
    time: 35,
    difficulty: 'medium',
    servings: 4,
    cuisine: 'Italian',
    tags: ['Rice', 'Saffron', 'Creamy', 'Classic'],
    allergens: ['Dairy'],
    ingredients: [
      { name: 'Arborio rice', quantity: '300g', haveIt: false },
      { name: 'Saffron threads', quantity: '1 pinch', haveIt: false },
      { name: 'Chicken broth', quantity: '1L', haveIt: true },
      { name: 'Onion', quantity: '1 piece', haveIt: false },
      { name: 'White wine', quantity: '100ml', haveIt: false },
      { name: 'Butter', quantity: '60g', haveIt: false },
      { name: 'Parmesan', quantity: '80g', haveIt: false },
      { name: 'Olive oil', quantity: '2 tbsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Arborio rice', alternatives: ['Carnaroli rice', 'Vialone nano'] },
      { original: 'Saffron', alternatives: ['Turmeric (color only)', 'Saffron powder'] },
      { original: 'White wine', alternatives: ['Dry vermouth', 'Skip it'] }
    ],
    instructions: [
      { step: 1, text: 'Heat broth in a pot and keep warm on low heat. Steep saffron in warm broth.', warning: 'Saffron is expensive - handle carefully!' },
      { step: 2, text: 'Heat oil and 30g butter in a wide pan. Sauté onion until soft, not brown.', warning: 'Onions should be translucent, not caramelized!' },
      { step: 3, text: 'Add rice and toast for 2-3 minutes until edges are translucent.', warning: 'Stir constantly - rice burns easily!' },
      { step: 4, text: 'Add wine and stir until completely absorbed.', warning: 'Wine should sizzle and evaporate quickly!' },
      { step: 5, text: 'Add one ladle of warm broth. Stir constantly until absorbed.', warning: 'Risotto requires constant attention - keep stirring!' },
      { step: 6, text: 'Continue adding broth one ladle at a time, stirring constantly.', warning: 'Rice should always be just covered with liquid!' },
      { step: 7, text: 'After 18-20 minutes, rice should be al dente and creamy.', warning: 'Taste frequently - overcooked risotto is mushy!' },
      { step: 8, text: 'Remove from heat. Add remaining butter and Parmesan. Stir vigorously.', warning: 'This "mantecatura" creates creaminess!' },
      { step: 9, text: 'Cover and let rest 2 minutes. Serve immediately in warm bowls.', warning: 'Risotto waits for no one - serve immediately!' }
    ],
    nutrition: { calories: 420, protein: 14, carbs: 58, fat: 16, fiber: 2 }
  },
  {
    id: 24,
    name: 'Osso Buco',
    description: 'Braised veal shanks in white wine and broth until fork-tender with a rich gremolata topping. This Milanese classic features melt-in-your-mouth meat and the prized marrow inside the bone.',
    image: 'https://cdn.momsdish.com/wp-content/uploads/2024/11/Osso-Buco-08.jpg',
    time: 150,
    difficulty: 'hard',
    servings: 4,
    cuisine: 'Italian',
    tags: ['Beef', 'Braised', 'Special Occasion', 'Rich'],
    allergens: [],
    ingredients: [
      { name: 'Veal shanks', quantity: '4 pieces', haveIt: false },
      { name: 'Flour', quantity: '1/2 cup', haveIt: true },
      { name: 'White wine', quantity: '200ml', haveIt: false },
      { name: 'Chicken broth', quantity: '2 cups', haveIt: true },
      { name: 'Canned tomatoes', quantity: '400g', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: false },
      { name: 'Carrots', quantity: '2 pieces', haveIt: false },
      { name: 'Celery', quantity: '2 stalks', haveIt: false },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'Gremolata (lemon, garlic, parsley)', quantity: '1/4 cup', haveIt: false },
      { name: 'Olive oil', quantity: '3 tbsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Veal shanks', alternatives: ['Beef shanks', 'Short ribs', 'Oxtail'] },
      { original: 'Gremolata', alternatives: ['Just parsley', 'Skip it'] }
    ],
    instructions: [
      { step: 1, text: 'Tie veal shanks with kitchen twine to keep them together during cooking.', warning: 'Shanks will fall apart without tying!' },
      { step: 2, text: 'Dredge shanks in seasoned flour, shaking off excess.', warning: null },
      { step: 3, text: 'Heat oil in a heavy Dutch oven over medium-high heat.', warning: 'Pan will be hot - use caution!' },
      { step: 4, text: 'Sear shanks on all sides until deep golden brown, about 4 minutes per side.', warning: 'Do not crowd pan - sear in batches!' },
      { step: 5, text: 'Remove shanks. Add onion, carrots, and celery. Sauté until soft.', warning: null },
      { step: 6, text: 'Add garlic and cook 1 minute. Add wine and scrape up browned bits.', warning: 'Scrape vigorously - this is flavor!' },
      { step: 7, text: 'Add tomatoes and broth. Return shanks to pot, nestling them in liquid.', warning: 'Liquid should come 2/3 up the shanks!' },
      { step: 8, text: 'Cover and simmer on low heat for 2-2.5 hours until fork-tender.', warning: 'Check occasionally - add broth if needed!' },
      { step: 9, text: 'Remove twine. Top with gremolata. Serve with risotto or polenta.', warning: null }
    ],
    nutrition: { calories: 480, protein: 42, carbs: 18, fat: 26, fiber: 3 }
  },
  {
    id: 25,
    name: 'Pesto Pasta',
    description: 'Fresh basil pesto with pine nuts, garlic, Parmesan, and olive oil tossed with al dente pasta. This Ligurian classic bursts with herbaceous flavor and comes together in just 20 minutes.',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&h=300&fit=crop',
    time: 20,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'Italian',
    tags: ['Vegetarian', 'Quick', 'Fresh', 'No-Cook Sauce'],
    allergens: ['Gluten', 'Dairy', 'Nuts'],
    ingredients: [
      { name: 'Pasta', quantity: '400g', haveIt: false },
      { name: 'Fresh basil', quantity: '3 cups', haveIt: false },
      { name: 'Pine nuts', quantity: '1/3 cup', haveIt: false },
      { name: 'Garlic', quantity: '3 cloves', haveIt: false },
      { name: 'Parmesan', quantity: '1/2 cup', haveIt: false },
      { name: 'Olive oil', quantity: '1/2 cup', haveIt: true },
      { name: 'Salt', quantity: 'to taste', haveIt: true },
      { name: 'Pasta water', quantity: '1 cup', haveIt: true }
    ],
    substitutions: [
      { original: 'Pine nuts', alternatives: ['Walnuts', 'Cashews', 'Sunflower seeds', 'Almonds'] },
      { original: 'Parmesan', alternatives: ['Pecorino', 'Grana Padano', 'Nutritional yeast'] },
      { original: 'Basil', alternatives: ['Spinach + basil', 'Arugula', 'Kale'] }
    ],
    instructions: [
      { step: 1, text: 'Toast pine nuts in a dry pan until golden, about 3 minutes. Let cool.', warning: 'Nuts burn quickly - watch carefully!' },
      { step: 2, text: 'In a food processor, combine basil, pine nuts, garlic, and Parmesan.', warning: null },
      { step: 3, text: 'Pulse until coarsely chopped. With motor running, drizzle in olive oil.', warning: 'Do not over-process - keep some texture!' },
      { step: 4, text: 'Season with salt. Taste and adjust. Set aside.', warning: 'Pesto should be thick but pourable!' },
      { step: 5, text: 'Cook pasta in salted boiling water until al dente. Reserve 1 cup pasta water.', warning: 'Water should taste like the sea!' },
      { step: 6, text: 'Drain pasta and return to pot. Add pesto and splash of pasta water.', warning: 'Pasta water is starchy - helps sauce cling!' },
      { step: 7, text: 'Toss vigorously until pasta is evenly coated, adding more water if needed.', warning: 'Work quickly - pasta cools fast!' },
      { step: 8, text: 'Serve immediately with extra Parmesan and fresh basil.', warning: 'Pesto is best served immediately!' }
    ],
    nutrition: { calories: 520, protein: 16, carbs: 62, fat: 24, fiber: 4 }
  },
  
  {
    id: 26,
    name: 'Classic Burger',
    description: 'Juicy beef patty on a toasted bun with fresh lettuce, tomato, pickles, and melted cheese. This American classic satisfies every time, whether grilled outdoors or cooked on a stovetop griddle.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    time: 20,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'American',
    tags: ['Beef', 'Grilled', 'Classic', 'Comfort Food'],
    allergens: ['Gluten', 'Dairy', 'Eggs'],
    ingredients: [
      { name: 'Ground beef', quantity: '600g', haveIt: false },
      { name: 'Burger buns', quantity: '4 pieces', haveIt: false },
      { name: 'Cheddar cheese', quantity: '4 slices', haveIt: false },
      { name: 'Lettuce', quantity: '4 leaves', haveIt: false },
      { name: 'Tomatoes', quantity: '1 piece', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: false },
      { name: 'Pickles', quantity: '8 slices', haveIt: false },
      { name: 'Ketchup', quantity: '4 tbsp', haveIt: false },
      { name: 'Mustard', quantity: '2 tbsp', haveIt: false },
      { name: 'Mayonnaise', quantity: '2 tbsp', haveIt: false },
      { name: 'Salt', quantity: '1 tsp', haveIt: true },
      { name: 'Black pepper', quantity: '1/2 tsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Ground beef', alternatives: ['Turkey', 'Chicken', 'Plant-based'] },
      { original: 'Buns', alternatives: ['Lettuce wrap', 'Gluten-free buns', 'Bread'] }
    ],
    instructions: [
      { step: 1, text: 'Form beef into 4 loose patties, about 1-inch thick. Make indent in center.', warning: 'Do not overwork meat - keeps burgers tender!' },
      { step: 2, text: 'Season both sides generously with salt and pepper.', warning: 'Seasoning is crucial - do not skip!' },
      { step: 3, text: 'Preheat grill or pan to high heat. Clean and oil grates.', warning: 'Grill must be hot for good sear!' },
      { step: 4, text: 'Grill burgers 3-4 minutes per side for medium. Do not press down!', warning: 'Pressing squeezes out juices!' },
      { step: 5, text: 'Add cheese in last minute to melt. Close lid or tent with foil.', warning: null },
      { step: 6, text: 'Toast buns cut-side down for 30 seconds until golden.', warning: 'Buns burn quickly - watch closely!' },
      { step: 7, text: 'Assemble: sauce on bun, lettuce, patty, tomato, onion, pickles, top bun.', warning: 'Lettuce under patty prevents soggy bun!' },
      { step: 8, text: 'Serve immediately with fries or coleslaw.', warning: 'Burgers are best eaten right away!' }
    ],
    nutrition: { calories: 650, protein: 38, carbs: 42, fat: 36, fiber: 3 }
  },
  {
    id: 27,
    name: 'Southern Fried Chicken',
    description: 'Buttermilk-brined chicken coated in seasoned flour and fried until golden and crispy. This Southern comfort food classic delivers juicy meat with a satisfying crunchy coating that everyone loves.',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop',
    time: 45,
    difficulty: 'medium',
    servings: 4,
    cuisine: 'American',
    tags: ['Chicken', 'Fried', 'Southern', 'Comfort Food'],
    allergens: ['Gluten', 'Dairy', 'Eggs'],
    ingredients: [
      { name: 'Chicken pieces', quantity: '1kg', haveIt: false },
      { name: 'Buttermilk', quantity: '2 cups', haveIt: false },
      { name: 'Flour', quantity: '2 cups', haveIt: true },
      { name: 'Paprika', quantity: '1 tbsp', haveIt: true },
      { name: 'Garlic powder', quantity: '1 tsp', haveIt: true },
      { name: 'Onion powder', quantity: '1 tsp', haveIt: true },
      { name: 'Cayenne pepper', quantity: '1 tsp', haveIt: true },
      { name: 'Salt', quantity: '1 tbsp', haveIt: true },
      { name: 'Black pepper', quantity: '1 tsp', haveIt: true },
      { name: 'Vegetable oil', quantity: '1L', haveIt: true }
    ],
    substitutions: [
      { original: 'Buttermilk', alternatives: ['Milk + lemon juice', 'Yogurt thinned with milk'] },
      { original: 'Chicken pieces', alternatives: ['Chicken breast', 'Drumsticks only', 'Wings'] }
    ],
    instructions: [
      { step: 1, text: 'Marinate chicken in buttermilk for at least 4 hours or overnight.', warning: 'Buttermilk tenderizes and flavors chicken!' },
      { step: 2, text: 'Mix flour with all seasonings in a shallow dish.', warning: 'Season flour well - this is the coating!' },
      { step: 3, text: 'Dredge chicken in seasoned flour, pressing to adhere. Shake off excess.', warning: 'Thin coating = crispy chicken!' },
      { step: 4, text: 'Heat oil in a deep pan to 175°C (350°F).', warning: 'Oil is dangerous at this temperature - be careful!' },
      { step: 5, text: 'Fry chicken in batches, skin-side down first. Do not overcrowd.', warning: 'Overcrowding lowers oil temperature!' },
      { step: 6, text: 'Fry 12-15 minutes total, turning once, until golden and internal temp is 74°C.', warning: 'Use meat thermometer - undercooked chicken is dangerous!' },
      { step: 7, text: 'Drain on wire rack (not paper towels - keeps it crispy).', warning: null },
      { step: 8, text: 'Sprinkle with salt while hot. Rest 5 minutes before serving.', warning: 'Chicken is very hot inside!' }
    ],
    nutrition: { calories: 580, protein: 42, carbs: 32, fat: 32, fiber: 2 }
  },
  {
    id: 28,
    name: 'Mac and Cheese',
    description: 'Creamy, cheesy pasta with a velvety sauce and golden breadcrumb topping. This nostalgic American comfort dish is the ultimate crowd-pleaser for kids and adults alike at any gathering.',
    image: 'https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=400&h=300&fit=crop',
    time: 30,
    difficulty: 'easy',
    servings: 6,
    cuisine: 'American',
    tags: ['Pasta', 'Cheese', 'Comfort Food', 'Kid-Friendly'],
    allergens: ['Gluten', 'Dairy'],
    ingredients: [
      { name: 'Elbow macaroni', quantity: '400g', haveIt: false },
      { name: 'Cheddar cheese', quantity: '300g', haveIt: false },
      { name: 'Milk', quantity: '2 cups', haveIt: true },
      { name: 'Butter', quantity: '4 tbsp', haveIt: false },
      { name: 'Flour', quantity: '1/4 cup', haveIt: true },
      { name: 'Mustard powder', quantity: '1 tsp', haveIt: true },
      { name: 'Paprika', quantity: '1/2 tsp', haveIt: true },
      { name: 'Salt', quantity: 'to taste', haveIt: true },
      { name: 'Black pepper', quantity: '1/2 tsp', haveIt: true },
      { name: 'Breadcrumbs', quantity: '1/2 cup', haveIt: false }
    ],
    substitutions: [
      { original: 'Cheddar', alternatives: ['Gruyère', 'Fontina', 'Mix of cheeses'] },
      { original: 'Elbow macaroni', alternatives: ['Any short pasta', 'Shells', 'Penne'] }
    ],
    instructions: [
      { step: 1, text: 'Cook macaroni in salted boiling water until just under al dente. Drain.', warning: 'Pasta continues cooking in the sauce!' },
      { step: 2, text: 'Make roux: melt butter, whisk in flour. Cook 2 minutes until golden.', warning: 'Raw flour taste = bad sauce. Cook it out!' },
      { step: 3, text: 'Gradually whisk in milk. Bring to a simmer, stirring constantly.', warning: 'Add milk slowly to avoid lumps!' },
      { step: 4, text: 'Simmer until thickened, about 5 minutes. Remove from heat.', warning: 'Sauce should coat the back of a spoon!' },
      { step: 5, text: 'Add mustard, paprika, salt, pepper. Stir in 2/3 of the cheese.', warning: 'Save some cheese for topping!' },
      { step: 6, text: 'Stir in cooked pasta until well coated.', warning: 'Pasta should be swimming in sauce!' },
      { step: 7, text: 'Transfer to a baking dish. Top with remaining cheese and breadcrumbs.', warning: null },
      { step: 8, text: 'Broil 2-3 minutes until top is golden and bubbly.', warning: 'Watch closely - burns in seconds!' },
      { step: 9, text: 'Rest 5 minutes before serving (sauce thickens as it cools).', warning: 'Molten cheese is very hot!' }
    ],
    nutrition: { calories: 520, protein: 22, carbs: 48, fat: 28, fiber: 2 }
  },
  {
    id: 29,
    name: 'BBQ Ribs',
    description: 'Slow-cooked pork ribs with smoky barbecue sauce that falls off the bone. These finger-licking ribs are perfect for summer cookouts and bring authentic American BBQ flavor to your table.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
    time: 180,
    difficulty: 'medium',
    servings: 4,
    cuisine: 'American',
    tags: ['Pork', 'Grilled', 'BBQ', 'Slow Cooked'],
    allergens: [],
    ingredients: [
      { name: 'Pork ribs', quantity: '1.5kg', haveIt: false },
      { name: 'Brown sugar', quantity: '1/2 cup', haveIt: true },
      { name: 'Paprika', quantity: '2 tbsp', haveIt: true },
      { name: 'Garlic powder', quantity: '1 tbsp', haveIt: true },
      { name: 'Onion powder', quantity: '1 tbsp', haveIt: true },
      { name: 'Cayenne pepper', quantity: '1 tsp', haveIt: true },
      { name: 'Black pepper', quantity: '1 tbsp', haveIt: true },
      { name: 'Salt', quantity: '1 tbsp', haveIt: true },
      { name: 'BBQ sauce', quantity: '1 cup', haveIt: false },
      { name: 'Apple cider vinegar', quantity: '1/4 cup', haveIt: true }
    ],
    substitutions: [
      { original: 'BBQ sauce', alternatives: ['Ketchup + brown sugar', 'Make your own'] },
      { original: 'Apple cider vinegar', alternatives: ['White vinegar', 'Lemon juice'] }
    ],
    instructions: [
      { step: 1, text: 'Remove membrane from back of ribs using a paper towel for grip.', warning: 'Membrane is tough - must be removed!' },
      { step: 2, text: 'Mix all dry spices and sugar to make the rub.', warning: 'Rub should be generous - this is the flavor!' },
      { step: 3, text: 'Apply rub liberally to all sides of ribs. Pat to adhere.', warning: 'Work rub into every crevice!' },
      { step: 4, text: 'Wrap tightly in foil. Refrigerate 2 hours or overnight.', warning: 'Longer is better - flavors penetrate!' },
      { step: 5, text: 'Preheat grill or oven to 135°C (275°F).', warning: 'Low and slow is key!' },
      { step: 6, text: 'Cook ribs wrapped for 2.5 hours until meat is tender.', warning: 'Check at 2 hours - different ribs cook differently!' },
      { step: 7, text: 'Unwrap and brush with BBQ sauce mixed with vinegar.', warning: 'Vinegar cuts sweetness!' },
      { step: 8, text: 'Grill or broil 5-10 minutes, turning and basting, until sticky.', warning: 'Sauce burns easily - watch closely!' },
      { step: 9, text: 'Rest 10 minutes. Cut between bones and serve with extra sauce.', warning: 'Ribs are fall-off-bone hot!' }
    ],
    nutrition: { calories: 680, protein: 46, carbs: 24, fat: 44, fiber: 1 }
  },
  
  {
    id: 30,
    name: 'Chicken Teriyaki',
    description: 'Juicy chicken glazed with sweet-savory teriyaki sauce and caramelized to perfection. This Japanese-American favorite is quick to make and pairs beautifully with steamed rice and vegetables.',
    image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?w=400&h=300&fit=crop',
    time: 25,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'Asian',
    tags: ['Japanese', 'Chicken', 'Quick', 'Gluten-Free Option'],
    allergens: ['Soy', 'Gluten'],
    ingredients: [
      { name: 'Chicken thighs', quantity: '600g', haveIt: false },
      { name: 'Soy sauce', quantity: '1/3 cup', haveIt: true },
      { name: 'Mirin', quantity: '3 tbsp', haveIt: false },
      { name: 'Sake', quantity: '3 tbsp', haveIt: false },
      { name: 'Sugar', quantity: '2 tbsp', haveIt: true },
      { name: 'Ginger', quantity: '1 inch', haveIt: false },
      { name: 'Garlic', quantity: '2 cloves', haveIt: false },
      { name: 'Sesame seeds', quantity: '1 tbsp', haveIt: false },
      { name: 'Green onions', quantity: '2 pieces', haveIt: false },
      { name: 'Cooking oil', quantity: '1 tbsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Mirin', alternatives: ['Rice vinegar + sugar', 'Sherry + sugar'] },
      { original: 'Sake', alternatives: ['Chinese cooking wine', 'Dry sherry', 'Skip it'] },
      { original: 'Chicken thighs', alternatives: ['Chicken breast', 'Tofu'] }
    ],
    instructions: [
      { step: 1, text: 'Make teriyaki sauce: mix soy sauce, mirin, sake, sugar, grated ginger, and minced garlic.', warning: 'Sugar helps create the glossy glaze!' },
      { step: 2, text: 'Cut chicken into bite-sized pieces. Pat dry.', warning: 'Dry chicken sears better!' },
      { step: 3, text: 'Heat oil in a pan over medium-high heat.', warning: null },
      { step: 4, text: 'Sear chicken until golden brown on all sides, about 5-6 minutes.', warning: 'Do not crowd the pan!' },
      { step: 5, text: 'Pour in teriyaki sauce. Reduce heat to medium.', warning: null },
      { step: 6, text: 'Simmer, turning chicken frequently, until sauce thickens and glazes chicken.', warning: 'Sauce burns easily - watch closely!' },
      { step: 7, text: 'Spoon excess sauce over chicken as it reduces.', warning: null },
      { step: 8, text: 'Sprinkle with sesame seeds and green onions. Serve with rice.', warning: 'Chicken is hot and sticky!' }
    ],
    nutrition: { calories: 320, protein: 28, carbs: 18, fat: 16, fiber: 1 }
  },
  {
    id: 31,
    name: 'Pad Thai',
    description: 'Thai stir-fried rice noodles with shrimp, tofu, peanuts, and tangy tamarind sauce. This iconic street food balances sweet, sour, salty, and spicy flavors in every delicious bite.',
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=300&fit=crop',
    time: 30,
    difficulty: 'medium',
    servings: 2,
    cuisine: 'Asian',
    tags: ['Thai', 'Noodles', 'Street Food', 'Sweet & Sour'],
    allergens: ['Fish', 'Shellfish', 'Peanuts', 'Soy', 'Eggs'],
    ingredients: [
      { name: 'Rice noodles', quantity: '200g', haveIt: false },
      { name: 'Shrimp', quantity: '200g', haveIt: false },
      { name: 'Firm tofu', quantity: '150g', haveIt: false },
      { name: 'Eggs', quantity: '2 pieces', haveIt: true },
      { name: 'Bean sprouts', quantity: '1 cup', haveIt: false },
      { name: 'Green onions', quantity: '3 pieces', haveIt: false },
      { name: 'Garlic', quantity: '3 cloves', haveIt: false },
      { name: 'Tamarind paste', quantity: '2 tbsp', haveIt: false },
      { name: 'Fish sauce', quantity: '2 tbsp', haveIt: true },
      { name: 'Palm sugar', quantity: '2 tbsp', haveIt: false },
      { name: 'Lime', quantity: '1 piece', haveIt: false },
      { name: 'Peanuts', quantity: '1/4 cup', haveIt: false },
      { name: 'Cooking oil', quantity: '3 tbsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Tamarind paste', alternatives: ['Lime juice + vinegar', 'Tamarind concentrate'] },
      { original: 'Palm sugar', alternatives: ['Brown sugar', 'White sugar'] },
      { original: 'Shrimp', alternatives: ['Chicken', 'Skip for vegetarian'] }
    ],
    instructions: [
      { step: 1, text: 'Soak rice noodles in warm water for 30 minutes until pliable. Drain.', warning: 'Do not oversoak - they cook more in the wok!' },
      { step: 2, text: 'Make sauce: mix tamarind, fish sauce, and palm sugar until dissolved.', warning: 'Taste and adjust balance - should be sweet, sour, salty!' },
      { step: 3, text: 'Press tofu to remove water, then cut into cubes. Prepare all ingredients.', warning: 'Pad Thai cooks very fast - mise en place is crucial!' },
      { step: 4, text: 'Heat wok until smoking. Add oil, garlic, and tofu. Stir-fry 1 minute.', warning: 'Wok must be very hot!' },
      { step: 5, text: 'Add shrimp. Cook 1 minute until pink. Push everything to one side.', warning: null },
      { step: 6, text: 'Crack eggs into empty space. Scramble quickly.', warning: null },
      { step: 7, text: 'Add drained noodles and sauce. Toss everything together vigorously.', warning: 'Noodles break easily - toss gently but quickly!' },
      { step: 8, text: 'Add bean sprouts and most of green onions. Toss 30 seconds.', warning: 'Bean sprouts should stay crunchy!' },
      { step: 9, text: 'Serve immediately with lime wedge, crushed peanuts, and remaining onions.', warning: 'Pad Thai is best eaten right away!' }
    ],
    nutrition: { calories: 480, protein: 24, carbs: 56, fat: 18, fiber: 4 }
  },
  {
    id: 32,
    name: 'Korean Bibimbap',
    description: 'A colorful Korean rice bowl topped with assorted vegetables, beef, and a fried egg with gochujang. Mix everything together for a satisfying meal that is as beautiful as it is delicious.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.SguBSAJ77Kz2pBt36hPqCAHaFN?pid=Api&P=0&h=220',
    time: 40,
    difficulty: 'medium',
    servings: 2,
    cuisine: 'Asian',
    tags: ['Korean', 'Rice Bowl', 'Healthy', 'Vegetarian Option'],
    allergens: ['Soy', 'Eggs', 'Sesame'],
    ingredients: [
      { name: 'Rice', quantity: '2 cups cooked', haveIt: true },
      { name: 'Beef sirloin', quantity: '200g', haveIt: false },
      { name: 'Spinach', quantity: '2 cups', haveIt: false },
      { name: 'Bean sprouts', quantity: '1 cup', haveIt: false },
      { name: 'Carrots', quantity: '1 piece', haveIt: false },
      { name: 'Zucchini', quantity: '1 piece', haveIt: false },
      { name: 'Shiitake mushrooms', quantity: '4 pieces', haveIt: false },
      { name: 'Eggs', quantity: '2 pieces', haveIt: true },
      { name: 'Soy sauce', quantity: '2 tbsp', haveIt: true },
      { name: 'Sesame oil', quantity: '2 tbsp', haveIt: true },
      { name: 'Gochujang', quantity: '2 tbsp', haveIt: false },
      { name: 'Garlic', quantity: '3 cloves', haveIt: false },
      { name: 'Sesame seeds', quantity: '1 tbsp', haveIt: false }
    ],
    substitutions: [
      { original: 'Gochujang', alternatives: ['Sriracha + miso', 'Any chili paste'] },
      { original: 'Beef', alternatives: ['Chicken', 'Tofu', 'Skip for vegetarian'] },
      { original: 'Shiitake', alternatives: ['Any mushrooms', 'Skip it'] }
    ],
    instructions: [
      { step: 1, text: 'Cook rice and keep warm. Prepare all vegetables - julienne carrots and zucchini.', warning: 'Uniform cuts ensure even cooking!' },
      { step: 2, text: 'Blanch spinach in boiling water for 30 seconds. Squeeze dry. Season with sesame oil and salt.', warning: 'Squeeze out all water - soggy spinach is bad!' },
      { step: 3, text: 'Blanch bean sprouts for 1 minute. Drain and season with sesame oil and salt.', warning: null },
      { step: 4, text: 'Sauté carrots with pinch of salt until tender, about 3 minutes. Set aside.', warning: null },
      { step: 5, text: 'Sauté zucchini with pinch of salt until tender, about 3 minutes. Set aside.', warning: null },
      { step: 6, text: 'Sauté mushrooms with garlic and soy sauce until golden. Set aside.', warning: null },
      { step: 7, text: 'Marinate beef briefly in soy sauce, garlic, and sesame oil. Stir-fry quickly.', warning: 'Cook beef quickly over high heat!' },
      { step: 8, text: 'Fry eggs sunny-side up with runny yolks.', warning: 'Runny yolk is traditional!' },
      { step: 9, text: 'Assemble: rice in bowl, arrange vegetables and beef in sections, top with egg.', warning: 'Arrange by color for visual appeal!' },
      { step: 10, text: 'Serve with gochujang on the side. Mix everything together before eating.', warning: 'Hot stone bowl (dolsot) makes crispy rice bottom!' }
    ],
    nutrition: { calories: 540, protein: 28, carbs: 62, fat: 20, fiber: 6 }
  },
  {
    id: 33,
    name: 'Chinese Kung Pao Chicken',
    description: 'Spicy stir-fried chicken with peanuts, vegetables, and chili peppers in a bold Sichuan sauce. This classic Chinese dish delivers addictive heat and crunch in every mouthwatering bite.',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&h=300&fit=crop',
    time: 25,
    difficulty: 'medium',
    servings: 3,
    cuisine: 'Asian',
    tags: ['Chinese', 'Chicken', 'Spicy', 'Stir-Fry'],
    allergens: ['Soy', 'Peanuts'],
    ingredients: [
      { name: 'Chicken breast', quantity: '400g', haveIt: false },
      { name: 'Dried red chilies', quantity: '10 pieces', haveIt: false },
      { name: 'Peanuts', quantity: '1/2 cup', haveIt: false },
      { name: 'Green onions', quantity: '4 pieces', haveIt: false },
      { name: 'Ginger', quantity: '1 inch', haveIt: false },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'Soy sauce', quantity: '3 tbsp', haveIt: true },
      { name: 'Rice vinegar', quantity: '1 tbsp', haveIt: false },
      { name: 'Sugar', quantity: '1 tbsp', haveIt: true },
      { name: 'Cornstarch', quantity: '1 tbsp', haveIt: false },
      { name: 'Sesame oil', quantity: '1 tsp', haveIt: true },
      { name: 'Cooking oil', quantity: '3 tbsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Dried red chilies', alternatives: ['Fresh red chilies', 'Chili flakes'] },
      { original: 'Peanuts', alternatives: ['Cashews', 'Skip for nut-free'] },
      { original: 'Rice vinegar', alternatives: ['White vinegar', 'Apple cider vinegar'] }
    ],
    instructions: [
      { step: 1, text: 'Cut chicken into 1-inch cubes. Marinate in 1 tbsp soy sauce and 1 tsp cornstarch for 10 minutes.', warning: 'Cornstarch creates velvety texture!' },
      { step: 2, text: 'Make sauce: mix remaining soy sauce, vinegar, sugar, cornstarch, and sesame oil.', warning: null },
      { step: 3, text: 'Cut green onions into 1-inch pieces. Slice ginger and garlic.', warning: null },
      { step: 4, text: 'Heat wok until smoking. Add cooking oil.', warning: 'Wok must be very hot for stir-fry!' },
      { step: 5, text: 'Add chicken in single layer. Let sear 1 minute, then stir-fry until golden. Remove.', warning: 'Sear first - develops flavor!' },
      { step: 6, text: 'Add dried chilies, ginger, and garlic. Stir-fry 30 seconds until fragrant.', warning: 'Dried chilies burn easily - be quick!' },
      { step: 7, text: 'Return chicken to wok. Add peanuts and most of green onions.', warning: null },
      { step: 8, text: 'Pour in sauce. Toss vigorously until sauce thickens and coats everything.', warning: 'Sauce thickens fast - work quickly!' },
      { step: 9, text: 'Garnish with remaining green onions. Serve immediately with rice.', warning: 'Kung pao should be spicy and numbing!' }
    ],
    nutrition: { calories: 380, protein: 32, carbs: 16, fat: 22, fiber: 3 }
  },
  {
    id: 34,
    name: 'Japanese Ramen',
    description: 'Rich, umami-packed noodle soup with tender chashu pork, soft-boiled egg, and aromatic broth. This comforting Japanese bowl warms the soul with layers of complex, satisfying flavors.',
    image: 'https://sudachirecipes.com/wp-content/uploads/2022/09/shoyu-ramen-sq.jpg',
    time: 40,
    difficulty: 'hard',
    servings: 2,
    cuisine: 'Asian',
    tags: ['Japanese', 'Noodles', 'Soup', 'Comfort Food'],
    allergens: ['Gluten', 'Soy', 'Eggs'],
    ingredients: [
      { name: 'Ramen noodles', quantity: '2 portions', haveIt: false },
      { name: 'Chicken broth', quantity: '6 cups', haveIt: true },
      { name: 'Soy sauce', quantity: '3 tbsp', haveIt: true },
      { name: 'Mirin', quantity: '2 tbsp', haveIt: false },
      { name: 'Miso paste', quantity: '1 tbsp', haveIt: false },
      { name: 'Sesame oil', quantity: '1 tsp', haveIt: true },
      { name: 'Chashu pork', quantity: '4 slices', haveIt: false },
      { name: 'Soft-boiled eggs', quantity: '2 pieces', haveIt: true },
      { name: 'Green onions', quantity: '2 pieces', haveIt: false },
      { name: 'Nori sheets', quantity: '2 pieces', haveIt: false },
      { name: 'Corn kernels', quantity: '1/2 cup', haveIt: false },
      { name: 'Bean sprouts', quantity: '1 cup', haveIt: false },
      { name: 'Ginger', quantity: '1 inch', haveIt: false },
      { name: 'Garlic', quantity: '3 cloves', haveIt: false }
    ],
    substitutions: [
      { original: 'Chashu pork', alternatives: ['Chicken breast', 'Tofu', 'Skip it'] },
      { original: 'Ramen noodles', alternatives: ['Chinese wheat noodles', 'Fresh pasta'] },
      { original: 'Miso paste', alternatives: ['More soy sauce', 'Fish sauce'] }
    ],
    instructions: [
      { step: 1, text: 'Make broth: combine chicken broth, soy sauce, mirin, miso, ginger, and garlic. Simmer 20 minutes.', warning: 'Do not boil - keep at gentle simmer!' },
      { step: 2, text: 'Strain broth and return to pot. Keep hot on low heat.', warning: 'Hot broth is crucial!' },
      { step: 3, text: 'Cook eggs: boil 6.5 minutes for jammy yolks. Ice bath immediately.', warning: 'Precise timing matters - use timer!' },
      { step: 4, text: 'Cook ramen noodles according to package. Drain well.', warning: 'Overcooked noodles are mushy - watch carefully!' },
      { step: 5, text: 'Divide noodles between two bowls.', warning: 'Work fast - noodles stick!' },
      { step: 6, text: 'Ladle hot broth over noodles. Drizzle with sesame oil.', warning: 'Broth should be very hot!' },
      { step: 7, text: 'Arrange toppings: chashu, halved egg, green onions, corn, bean sprouts, nori.', warning: 'Visual appeal is important!' },
      { step: 8, text: 'Serve immediately. Eat quickly while hot!', warning: 'Slurping is encouraged in Japan!' }
    ],
    nutrition: { calories: 520, protein: 28, carbs: 58, fat: 20, fiber: 4 }
  },
 
  {
    id: 35,
    name: 'Tacos al Pastor',
    description: 'Marinated pork roasted on a vertical spit and served on corn tortillas with pineapple. This iconic Mexican street food brings together savory meat and sweet tropical fruit in perfect harmony.',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&h=300&fit=crop',
    time: 60,
    difficulty: 'medium',
    servings: 4,
    cuisine: 'Mexican',
    tags: ['Pork', 'Tacos', 'Spicy', 'Street Food'],
    allergens: ['Gluten', 'Pineapple'],
    ingredients: [
      { name: 'Pork shoulder', quantity: '800g', haveIt: false },
      { name: 'Corn tortillas', quantity: '12 pieces', haveIt: false },
      { name: 'Pineapple', quantity: '1/2 piece', haveIt: false },
      { name: 'Dried guajillo chilies', quantity: '4 pieces', haveIt: false },
      { name: 'Dried ancho chilies', quantity: '2 pieces', haveIt: false },
      { name: 'Achiote paste', quantity: '2 tbsp', haveIt: false },
      { name: 'White vinegar', quantity: '1/4 cup', haveIt: true },
      { name: 'Orange juice', quantity: '1/2 cup', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: false },
      { name: 'Cilantro', quantity: '1 bunch', haveIt: false },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'Oregano', quantity: '1 tsp', haveIt: true },
      { name: 'Cumin', quantity: '1 tsp', haveIt: true },
      { name: 'Salt', quantity: '1 tbsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Dried chilies', alternatives: ['Chili powder blend', 'Chipotle in adobo'] },
      { original: 'Achiote paste', alternatives: ['Paprika + turmeric', 'Skip it'] },
      { original: 'Corn tortillas', alternatives: ['Flour tortillas', 'Lettuce wraps'] }
    ],
    instructions: [
      { step: 1, text: 'Toast dried chilies in a dry pan for 30 seconds. Remove stems and seeds.', warning: 'Do not burn chilies - they turn bitter!' },
      { step: 2, text: 'Soak chilies in hot water for 15 minutes until soft.', warning: null },
      { step: 3, text: 'Blend soaked chilies with achiote, vinegar, orange juice, garlic, oregano, cumin, and salt.', warning: 'Blend until completely smooth!' },
      { step: 4, text: 'Slice pork into thin steaks. Marinate in chili mixture for at least 2 hours.', warning: 'Overnight is even better!' },
      { step: 5, text: 'Grill or pan-fry pork until charred and cooked through, about 4 minutes per side.', warning: 'High heat creates char marks!' },
      { step: 6, text: 'Chop pork into small pieces. Dice pineapple.', warning: null },
      { step: 7, text: 'Warm tortillas on a dry pan until soft and slightly charred.', warning: 'Keep wrapped in towel to stay warm!' },
      { step: 8, text: 'Assemble tacos: tortilla, pork, pineapple, diced onion, cilantro, lime.', warning: 'Authentic tacos are simple!' },
      { step: 9, text: 'Serve immediately with salsa verde or roja.', warning: null }
    ],
    nutrition: { calories: 420, protein: 28, carbs: 32, fat: 22, fiber: 4 }
  },
  {
    id: 36,
    name: 'Chicken Enchiladas',
    description: 'Rolled corn tortillas filled with seasoned chicken and smothered in rich chili sauce and cheese. This comforting Mexican casserole is perfect for family dinners and potluck gatherings.',
    image: 'https://www.jessicagavin.com/wp-content/uploads/2018/04/chicken-enchiladas-5.jpg',
    time: 50,
    difficulty: 'medium',
    servings: 6,
    cuisine: 'Mexican',
    tags: ['Chicken', 'Baked', 'Cheesy', 'Comfort Food'],
    allergens: ['Gluten', 'Dairy'],
    ingredients: [
      { name: 'Corn tortillas', quantity: '12 pieces', haveIt: false },
      { name: 'Chicken breast', quantity: '500g', haveIt: false },
      { name: 'Enchilada sauce', quantity: '2 cans', haveIt: false },
      { name: 'Cheddar cheese', quantity: '300g', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: false },
      { name: 'Sour cream', quantity: '1 cup', haveIt: false },
      { name: 'Cilantro', quantity: '1/2 bunch', haveIt: false },
      { name: 'Cumin', quantity: '1 tsp', haveIt: true },
      { name: 'Garlic powder', quantity: '1 tsp', haveIt: true },
      { name: 'Cooking oil', quantity: '2 tbsp', haveIt: true },
      { name: 'Salt', quantity: 'to taste', haveIt: true }
    ],
    substitutions: [
      { original: 'Enchilada sauce', alternatives: ['Make your own', 'Salsa'] },
      { original: 'Corn tortillas', alternatives: ['Flour tortillas'] },
      { original: 'Cheddar', alternatives: ['Monterey Jack', 'Queso fresco'] }
    ],
    instructions: [
      { step: 1, text: 'Cook chicken: poach in simmering water 15 minutes until done. Shred.', warning: 'Do not overcook - dry chicken is bad!' },
      { step: 2, text: 'Mix shredded chicken with half the cheese, cumin, garlic powder, and half the onion.', warning: null },
      { step: 3, text: 'Warm tortillas in microwave or pan until pliable.', warning: 'Cold tortillas crack when rolled!' },
      { step: 4, text: 'Spread some sauce in bottom of baking dish.', warning: 'Prevents sticking!' },
      { step: 5, text: 'Fill each tortilla with chicken mixture. Roll tightly and place seam-down in dish.', warning: 'Do not overfill - hard to roll!' },
      { step: 6, text: 'Pour remaining sauce over enchiladas, spreading to edges.', warning: 'Cover completely or they dry out!' },
      { step: 7, text: 'Top with remaining cheese. Cover with foil.', warning: null },
      { step: 8, text: 'Bake at 190°C (375°F) for 20 minutes. Remove foil, bake 10 more minutes.', warning: 'Watch carefully after removing foil!' },
      { step: 9, text: 'Garnish with sour cream, cilantro, and remaining onion. Serve hot.', warning: 'Cheese is molten - be careful!' }
    ],
    nutrition: { calories: 480, protein: 32, carbs: 28, fat: 28, fiber: 4 }
  },
  {
    id: 37,
    name: 'Guacamole',
    description: 'Fresh, creamy avocado dip with lime, cilantro, onions, and a hint of jalapeno. This essential Mexican appetizer comes together in minutes and disappears even faster at any party.',
    image: 'https://www.maricruzavalos.com/wp-content/uploads/2010/09/mexican-authentic-guacamole-recipe.jpg',
    time: 10,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'Mexican',
    tags: ['Dip', 'Vegetarian', 'Vegan', 'Quick', 'No-Cook'],
    allergens: [],
    ingredients: [
      { name: 'Ripe avocados', quantity: '3 pieces', haveIt: false },
      { name: 'Lime', quantity: '1 piece', haveIt: false },
      { name: 'Red onion', quantity: '1/4 piece', haveIt: false },
      { name: 'Tomatoes', quantity: '1 piece', haveIt: false },
      { name: 'Cilantro', quantity: '1/4 bunch', haveIt: false },
      { name: 'Jalapeño', quantity: '1 piece', haveIt: false },
      { name: 'Garlic', quantity: '1 clove', haveIt: false },
      { name: 'Salt', quantity: '1 tsp', haveIt: true },
      { name: 'Cumin', quantity: '1/4 tsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Jalapeño', alternatives: ['Serrano', 'Skip for mild', 'Hot sauce'] },
      { original: 'Cilantro', alternatives: ['Skip it (some people taste soap)', 'Parsley'] },
      { original: 'Red onion', alternatives: ['White onion', 'Green onions'] }
    ],
    instructions: [
      { step: 1, text: 'Cut avocados in half. Remove pits. Scoop flesh into a bowl.', warning: 'Avocados should yield to gentle pressure when ripe!' },
      { step: 2, text: 'Mash with a fork, leaving some chunks for texture.', warning: 'Do not over-mash - chunky is better!' },
      { step: 3, text: 'Immediately add lime juice and mix. This prevents browning.', warning: 'Acid is crucial for flavor and color!' },
      { step: 4, text: 'Finely dice onion, tomatoes, jalapeño (remove seeds for less heat), and cilantro.', warning: 'Small, even dice looks best!' },
      { step: 5, text: 'Mince garlic finely.', warning: 'Raw garlic is strong - small pieces!' },
      { step: 6, text: 'Fold vegetables into mashed avocado. Add salt and cumin.', warning: 'Taste and adjust salt - avocados need it!' },
      { step: 7, text: 'Taste and adjust: more lime? More salt? More heat?', warning: 'Guacamole is personal - make it yours!' },
      { step: 8, text: 'Press plastic wrap directly onto surface to prevent browning. Chill if not serving immediately.', warning: 'Air is the enemy of guacamole!' },
      { step: 9, text: 'Serve with tortilla chips or as a topping.', warning: 'Best eaten within a few hours!' }
    ],
    nutrition: { calories: 180, protein: 2, carbs: 12, fat: 16, fiber: 8 }
  },
  {
    id: 38,
    name: 'Quesadillas',
    description: 'Golden, crispy tortillas stuffed with melted cheese and savory fillings. This versatile Mexican staple makes a perfect quick meal, snack, or appetizer any time of the day.',
    image: 'https://cdn.loveandlemons.com/wp-content/uploads/2024/01/quesadilla.jpg',
    time: 15,
    difficulty: 'easy',
    servings: 2,
    cuisine: 'Mexican',
    tags: ['Quick', 'Cheese', 'Vegetarian', 'Kid-Friendly'],
    allergens: ['Gluten', 'Dairy'],
    ingredients: [
      { name: 'Flour tortillas', quantity: '4 pieces', haveIt: false },
      { name: 'Oaxaca cheese', quantity: '200g', haveIt: false },
      { name: 'Butter', quantity: '2 tbsp', haveIt: false },
      { name: 'Salsa', quantity: '1/2 cup', haveIt: false },
      { name: 'Sour cream', quantity: '1/4 cup', haveIt: false },
      { name: 'Guacamole', quantity: '1/4 cup', haveIt: false },
      { name: 'Chicken (optional)', quantity: '100g', haveIt: false }
    ],
    substitutions: [
      { original: 'Oaxaca cheese', alternatives: ['Monterey Jack', 'Cheddar', 'Mozzarella'] },
      { original: 'Flour tortillas', alternatives: ['Corn tortillas', 'Whole wheat tortillas'] }
    ],
    instructions: [
      { step: 1, text: 'Shred cheese and prepare any fillings (cooked chicken, sautéed veggies).', warning: 'Fillings must be cooked - quesadilla just melts cheese!' },
      { step: 2, text: 'Heat a non-stick pan over medium heat. Add a bit of butter.', warning: 'Butter makes the tortilla crispy and golden!' },
      { step: 3, text: 'Place one tortilla in pan. Sprinkle cheese on half of it.', warning: 'Do not overfill - cheese should be a single layer!' },
      { step: 4, text: 'Add fillings on top of cheese. Sprinkle a bit more cheese on top.', warning: 'Cheese on both sides "glues" the quesadilla!' },
      { step: 5, text: 'Fold tortilla in half. Press down gently.', warning: null },
      { step: 6, text: 'Cook 2-3 minutes per side until golden brown and crispy.', warning: 'Low and steady heat - high heat burns outside before cheese melts!' },
      { step: 7, text: 'Flip carefully with spatula. Cook other side.', warning: 'Cheese may ooze - that is okay!' },
      { step: 8, text: 'Remove to cutting board. Let rest 1 minute before cutting into wedges.', warning: 'Resting keeps cheese from running out!' },
      { step: 9, text: 'Serve with salsa, sour cream, and guacamole.', warning: 'Hot cheese inside - caution!' }
    ],
    nutrition: { calories: 420, protein: 18, carbs: 32, fat: 26, fiber: 2 }
  },
  {
    id: 39,
    name: 'Chiles Rellenos',
    description: 'Poblano peppers stuffed with cheese, coated in fluffy egg batter, and fried until golden. These stuffed peppers are a labor of love that delivers impressive results for special occasions.',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
    time: 60,
    difficulty: 'hard',
    servings: 4,
    cuisine: 'Mexican',
    tags: ['Peppers', 'Cheese', 'Stuffed', 'Vegetarian'],
    allergens: ['Gluten', 'Dairy', 'Eggs'],
    ingredients: [
      { name: 'Poblano peppers', quantity: '6 pieces', haveIt: false },
      { name: 'Queso fresco', quantity: '300g', haveIt: false },
      { name: 'Eggs', quantity: '3 pieces', haveIt: true },
      { name: 'Flour', quantity: '1/2 cup', haveIt: true },
      { name: 'Tomatoes', quantity: '4 pieces', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: false },
      { name: 'Garlic', quantity: '3 cloves', haveIt: false },
      { name: 'Vegetable oil', quantity: '2 cups', haveIt: true },
      { name: 'Cumin', quantity: '1 tsp', haveIt: true },
      { name: 'Oregano', quantity: '1 tsp', haveIt: true },
      { name: 'Salt', quantity: 'to taste', haveIt: true }
    ],
    substitutions: [
      { original: 'Poblano peppers', alternatives: ['Anaheim chilies', 'Bell peppers (milder)'] },
      { original: 'Queso fresco', alternatives: ['Monterey Jack', 'Cotija', 'Mozzarella'] }
    ],
    instructions: [
      { step: 1, text: 'Roast poblanos directly over flame or under broiler until charred on all sides.', warning: 'Turn frequently - you want blackened skin, not burned flesh!' },
      { step: 2, text: 'Place in a covered bowl to steam for 10 minutes. This loosens skin.', warning: null },
      { step: 3, text: 'Make salsa: blend tomatoes, onion, garlic, cumin, oregano. Simmer 15 minutes.', warning: null },
      { step: 4, text: 'Carefully peel charred skin from peppers. Do not rinse - washes away flavor!', warning: 'Skin should slip off easily after steaming!' },
      { step: 5, text: 'Make a small slit near stem. Remove seeds gently, keeping stem intact.', warning: 'Keep peppers whole - do not tear!' },
      { step: 6, text: 'Stuff peppers with cheese. Secure opening with toothpicks if needed.', warning: 'Do not overstuff - peppers may burst!' },
      { step: 7, text: 'Separate eggs. Beat whites to stiff peaks. Fold in yolks gently.', warning: 'Egg whites must be stiff for batter to puff!' },
      { step: 8, text: 'Dredge peppers in flour, then coat in egg batter.', warning: 'Work quickly - egg deflates!' },
      { step: 9, text: 'Fry in hot oil until golden brown, turning once, about 3 minutes per side.', warning: 'Oil is very hot - stand back from splatter!' },
      { step: 10, text: 'Drain on paper towels. Serve covered with salsa.', warning: 'Serve immediately - egg coating gets soggy!' }
    ],
    nutrition: { calories: 380, protein: 18, carbs: 18, fat: 28, fiber: 4 }
  },
  {
    id: 45,
    name: 'Mechado',
    description: 'Classic Filipino beef stew with chunks of beef braised in tomato sauce with potatoes and carrots. The name comes from the Spanish practice of larding meat with fat, but today it is a beloved comfort dish.',
    image: 'https://boondockingrecipes.com/wp-content/uploads/2025/01/27.-Filipino-Beef-Mechado-Recipe-2.jpg',
    time: 90,
    difficulty: 'medium',
    servings: 6,
    cuisine: 'Filipino',
    tags: ['Beef', 'Stew', 'Comfort Food', 'One-Pot'],
    allergens: ['Soy'],
    ingredients: [
      { name: 'Beef chuck', quantity: '1kg', haveIt: false },
      { name: 'Potatoes', quantity: '3 large', haveIt: false },
      { name: 'Carrots', quantity: '2 pieces', haveIt: false },
      { name: 'Tomatoes', quantity: '3 pieces', haveIt: false },
      { name: 'Onion', quantity: '1 large', haveIt: true },
      { name: 'Garlic', quantity: '5 cloves', haveIt: false },
      { name: 'Soy sauce', quantity: '1/3 cup', haveIt: true },
      { name: 'Lemon', quantity: '1 piece', haveIt: false },
      { name: 'Bay leaves', quantity: '2', haveIt: true },
      { name: 'Beef broth', quantity: '2 cups', haveIt: false }
    ],
    substitutions: [
      { original: 'Beef chuck', alternatives: ['Beef brisket', 'Short ribs'] },
      { original: 'Lemon', alternatives: ['Calamansi', 'Lime'] }
    ],
    instructions: [
      { step: 1, text: 'Cut beef into 2-inch cubes. Make a small slit in each piece and insert a strip of lemon peel (this is the traditional larding).', warning: null },
      { step: 2, text: 'Marinate beef in soy sauce, lemon juice, and crushed garlic for 30 minutes.', warning: null },
      { step: 3, text: 'Heat oil in a large pot. Sear beef until browned on all sides.', warning: 'Oil may splatter!' },
      { step: 4, text: 'Add onions and cook until soft. Add tomatoes and cook until mushy.', warning: null },
      { step: 5, text: 'Add bay leaves and beef broth. Bring to a boil, then reduce heat and simmer for 1 hour.', warning: null },
      { step: 6, text: 'Add potatoes and carrots. Continue simmering for 30 minutes until tender.', warning: null },
      { step: 7, text: 'Season with salt and pepper. Serve hot with steamed rice.', warning: 'Sauce is hot!' }
    ],
    nutrition: { calories: 420, protein: 32, carbs: 28, fat: 18, fiber: 4 }
  },
  {
    id: 46,
    name: 'Beef Salpicao',
    description: 'Filipino-style garlic beef with Worcestershire sauce and lots of golden fried garlic. This Spanish-influenced dish is quick to make and incredibly flavorful with minimal ingredients.',
    image: 'https://yummykitchentv.com/wp-content/uploads/2022/06/beef-salpicao-recipe-03.jpg',
    time: 30,
    difficulty: 'easy',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Beef', 'Garlic', 'Quick Meal', 'Spanish-Filipino'],
    allergens: [],
    ingredients: [
      { name: 'Beef tenderloin', quantity: '500g', haveIt: false },
      { name: 'Garlic', quantity: '10 cloves', haveIt: false },
      { name: 'Butter', quantity: '4 tbsp', haveIt: true },
      { name: 'Olive oil', quantity: '3 tbsp', haveIt: true },
      { name: 'Worcestershire sauce', quantity: '2 tbsp', haveIt: true },
      { name: 'Salt', quantity: '1 tsp', haveIt: true },
      { name: 'Black pepper', quantity: '1 tsp', haveIt: true }
    ],
    substitutions: [
      { original: 'Beef tenderloin', alternatives: ['Sirloin', 'Ribeye', 'New York strip'] },
      { original: 'Worcestershire sauce', alternatives: ['Soy sauce + vinegar', 'Liquid seasoning'] }
    ],
    instructions: [
      { step: 1, text: 'Cut beef into 1-inch cubes. Season with salt and pepper.', warning: null },
      { step: 2, text: 'Mince garlic finely. Set aside.', warning: null },
      { step: 3, text: 'Heat butter and olive oil in a pan over high heat until very hot.', warning: 'Pan must be hot for proper searing!' },
      { step: 4, text: 'Add beef cubes in batches. Sear for 2-3 minutes, turning once. Do not overcrowd.', warning: 'Do not move beef too much - let it sear!' },
      { step: 5, text: 'Remove beef. Add garlic to the same pan and cook until golden and fragrant.', warning: 'Garlic burns quickly - watch closely!' },
      { step: 6, text: 'Return beef to pan. Add Worcestershire sauce. Toss everything together.', warning: null },
      { step: 7, text: 'Serve immediately with rice or crusty bread.', warning: null }
    ],
    nutrition: { calories: 380, protein: 35, carbs: 8, fat: 24, fiber: 1 }
  },
  {
    id: 47,
    name: 'Picadillo',
    description: 'Sweet and savory Filipino ground pork stew with raisins, olives, potatoes, and vegetables. This family-friendly dish balances unexpected sweet and salty flavors that kids and adults love.',
    image: 'https://somuchfoodblog.com/wp-content/uploads/2023/04/mexican-picadillo10.jpg',
    time: 40,
    difficulty: 'easy',
    servings: 6,
    cuisine: 'Filipino',
    tags: ['Ground Pork', 'Family Meal', 'One-Pot', 'Budget-Friendly'],
    allergens: ['Soy'],
    ingredients: [
      { name: 'Ground pork', quantity: '800g', haveIt: false },
      { name: 'Potatoes', quantity: '2 pieces', haveIt: false },
      { name: 'Carrots', quantity: '1 piece', haveIt: false },
      { name: 'Tomatoes', quantity: '3 pieces', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: true },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'Raisins', quantity: '1/2 cup', haveIt: true },
      { name: 'Green olives', quantity: '1/4 cup', haveIt: false },
      { name: 'Soy sauce', quantity: '2 tbsp', haveIt: true },
      { name: 'Fish sauce', quantity: '1 tbsp', haveIt: true },
      { name: 'Tomato sauce', quantity: '1 cup', haveIt: true }
    ],
    substitutions: [
      { original: 'Ground pork', alternatives: ['Ground beef', 'Ground chicken'] },
      { original: 'Green olives', alternatives: ['Black olives', 'Capers'] },
      { original: 'Raisins', alternatives: ['Dried currants', 'Sweet pickle relish'] }
    ],
    instructions: [
      { step: 1, text: 'Dice potatoes and carrots into small cubes. Dice tomatoes, onion, and garlic.', warning: null },
      { step: 2, text: 'Heat oil in a large skillet. Saute onion and garlic until fragrant.', warning: null },
      { step: 3, text: 'Add ground pork. Break up with a spatula and cook until no longer pink.', warning: null },
      { step: 4, text: 'Add tomatoes and cook until softened, about 5 minutes.', warning: null },
      { step: 5, text: 'Add soy sauce, fish sauce, and tomato sauce. Simmer for 10 minutes.', warning: null },
      { step: 6, text: 'Add potatoes, carrots, and 1/2 cup water. Cover and cook until vegetables are tender.', warning: null },
      { step: 7, text: 'Stir in raisins and olives. Simmer for 5 more minutes. Serve with rice.', warning: null }
    ],
    nutrition: { calories: 340, protein: 22, carbs: 24, fat: 18, fiber: 3 }
  },
  {
    id: 48,
    name: 'Albondigas',
    description: 'Filipino meatball soup with pork and beef meatballs in a clear broth with vegetables. This hearty Spanish-Filipino dish warms you up on rainy days and is perfect for feeding a hungry family.',
    image: 'https://www.allrecipes.com/thmb/Oe5xbwc55J_8zHzbvis_r20XTP4=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/62642-albondigas-DDMFS-4x3-b82436562afb4e1587841a5cb5cb2d53.jpg',
    time: 50,
    difficulty: 'medium',
    servings: 6,
    cuisine: 'Filipino',
    tags: ['Meatballs', 'Soup', 'Comfort Food', 'Spanish-Filipino'],
    allergens: ['Eggs'],
    ingredients: [
      { name: 'Ground pork', quantity: '500g', haveIt: false },
      { name: 'Ground beef', quantity: '300g', haveIt: false },
      { name: 'Eggs', quantity: '2', haveIt: true },
      { name: 'Breadcrumbs', quantity: '1/2 cup', haveIt: true },
      { name: 'Garlic', quantity: '4 cloves', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: true },
      { name: 'Tomatoes', quantity: '3 pieces', haveIt: false },
      { name: 'Potatoes', quantity: '2 pieces', haveIt: false },
      { name: 'Carrots', quantity: '2 pieces', haveIt: false },
      { name: 'Peas', quantity: '1/2 cup', haveIt: false },
      { name: 'Chicken broth', quantity: '6 cups', haveIt: false }
    ],
    substitutions: [
      { original: 'Ground beef', alternatives: ['All ground pork', 'Ground turkey'] },
      { original: 'Breadcrumbs', alternatives: ['Crushed crackers', 'Oats'] },
      { original: 'Peas', alternatives: ['Green beans', 'Edamame'] }
    ],
    instructions: [
      { step: 1, text: 'Make meatballs: Mix ground pork, beef, eggs, breadcrumbs, minced garlic, salt, and pepper. Form into 1.5-inch balls.', warning: 'Do not overmix - makes meatballs tough!' },
      { step: 2, text: 'Dice onions, tomatoes, potatoes, and carrots.', warning: null },
      { step: 3, text: 'Heat oil in a pot. Saute onions and garlic until soft.', warning: null },
      { step: 4, text: 'Add tomatoes and cook until mushy, about 5 minutes.', warning: null },
      { step: 5, text: 'Add chicken broth and bring to a boil.', warning: null },
      { step: 6, text: 'Carefully drop meatballs into the boiling soup. Do not stir for 5 minutes.', warning: 'Stirring too early makes meatballs fall apart!' },
      { step: 7, text: 'Add potatoes and carrots. Simmer for 20 minutes.', warning: null },
      { step: 8, text: 'Add peas in the last 5 minutes. Season with salt and pepper. Serve hot.', warning: 'Soup is very hot!' }
    ],
    nutrition: { calories: 380, protein: 28, carbs: 22, fat: 20, fiber: 4 }
  },
  {
    id: 49,
    name: 'Bicol Express',
    description: 'Spicy Bicolano pork stew with coconut milk, shrimp paste, and plenty of chili peppers. Named after the train to Bicol region, this creamy, fiery dish is not for the faint of heart.',
    image: 'https://i.pinimg.com/originals/44/e1/76/44e17655f3864e91a766099f70f2048b.jpg',
    time: 45,
    difficulty: 'medium',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Spicy', 'Pork', 'Coconut', 'Regional Specialty'],
    allergens: ['Shrimp', 'Shellfish'],
    ingredients: [
      { name: 'Pork belly', quantity: '500g', haveIt: false },
      { name: 'Coconut milk', quantity: '2 cans', haveIt: true },
      { name: 'Coconut cream', quantity: '1 can', haveIt: true },
      { name: 'Green chilies (siling haba)', quantity: '10 pieces', haveIt: false },
      { name: 'Thai bird chilies', quantity: '5 pieces', haveIt: false },
      { name: 'Shrimp paste (bagoong)', quantity: '2 tbsp', haveIt: true },
      { name: 'Garlic', quantity: '5 cloves', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: true },
      { name: 'Ginger', quantity: '1 thumb', haveIt: true }
    ],
    substitutions: [
      { original: 'Shrimp paste', alternatives: ['Fish sauce', 'Salt', 'Vegetarian shrimp paste'] },
      { original: 'Green chilies', alternatives: ['Green beans', 'Bell peppers (milder)'] },
      { original: 'Pork belly', alternatives: ['Pork shoulder', 'Chicken thighs'] }
    ],
    instructions: [
      { step: 1, text: 'Cut pork belly into 1-inch cubes. Slice chilies lengthwise, keeping stems intact.', warning: 'Wear gloves - chilies are very hot!' },
      { step: 2, text: 'Slice onions, mince garlic, and julienne ginger.', warning: null },
      { step: 3, text: 'Heat a little oil in a pot. Saute garlic, onion, and ginger until fragrant.', warning: null },
      { step: 4, text: 'Add pork and cook until no longer pink, about 5 minutes.', warning: null },
      { step: 5, text: 'Add shrimp paste and stir well. Cook for 2 minutes.', warning: 'Shrimp paste is pungent - ventilate kitchen!' },
      { step: 6, text: 'Pour in coconut milk. Bring to a boil, then simmer for 20 minutes.', warning: null },
      { step: 7, text: 'Add chilies and coconut cream. Simmer for 10 more minutes until thickened.', warning: 'Do not let coconut milk boil over - stir occasionally!' },
      { step: 8, text: 'Serve with lots of rice to balance the heat!', warning: 'Very spicy - keep milk nearby!' }
    ],
    nutrition: { calories: 480, protein: 18, carbs: 12, fat: 42, fiber: 2 }
  },
  {
    id: 50,
    name: 'Kaldereta',
    description: 'Rich Filipino beef stew with liver spread, cheese, and vegetables in a thick tomato sauce. This fiesta favorite is more decadent than regular afritada and perfect for special celebrations.',
    image: 'https://salu-salo.com/wp-content/uploads/2013/04/Beef-Kaldereta_.jpg',
    time: 120,
    difficulty: 'medium',
    servings: 6,
    cuisine: 'Filipino',
    tags: ['Beef', 'Stew', 'Fiesta Food', 'Party Dish'],
    allergens: ['Dairy'],
    ingredients: [
      { name: 'Beef chuck', quantity: '1kg', haveIt: false },
      { name: 'Liver spread', quantity: '1 small can', haveIt: false },
      { name: 'Potatoes', quantity: '4 pieces', haveIt: false },
      { name: 'Carrots', quantity: '2 pieces', haveIt: false },
      { name: 'Red bell pepper', quantity: '2 pieces', haveIt: false },
      { name: 'Green olives', quantity: '1/2 cup', haveIt: false },
      { name: 'Tomato sauce', quantity: '1 cup', haveIt: true },
      { name: 'Garlic', quantity: '6 cloves', haveIt: false },
      { name: 'Onion', quantity: '1 large', haveIt: true },
      { name: 'Cheddar cheese', quantity: '1/4 cup grated', haveIt: true },
      { name: 'Beef broth', quantity: '3 cups', haveIt: false }
    ],
    substitutions: [
      { original: 'Liver spread', alternatives: ['Peanut butter', 'Mashed liver', 'Skip it'] },
      { original: 'Cheddar cheese', alternatives: ['Quick-melt cheese', 'Eden cheese'] },
      { original: 'Green olives', alternatives: ['Pickles', 'Capers'] }
    ],
    instructions: [
      { step: 1, text: 'Cut beef into cubes. Cut potatoes, carrots, and bell peppers into chunks.', warning: null },
      { step: 2, text: 'Heat oil in a large pot. Sear beef until browned on all sides. Remove and set aside.', warning: 'Do not overcrowd the pot!' },
      { step: 3, text: 'Saute garlic and onions in the same pot until soft.', warning: null },
      { step: 4, text: 'Return beef to pot. Add tomato sauce, beef broth, and liver spread. Mix well.', warning: null },
      { step: 5, text: 'Bring to a boil, then reduce heat and simmer covered for 1.5 hours until beef is tender.', warning: null },
      { step: 6, text: 'Add potatoes and carrots. Cook for 15 minutes.', warning: null },
      { step: 7, text: 'Add bell peppers, olives, and grated cheese. Simmer for 10 more minutes.', warning: null },
      { step: 8, text: 'Season with salt and pepper. Serve hot for special occasions!', warning: null }
    ],
    nutrition: { calories: 420, protein: 32, carbs: 18, fat: 26, fiber: 3 }
  },
  {
    id: 51,
    name: 'Bulalo',
    description: 'Hearty Filipino beef shank soup with corn, vegetables, and the prized bone marrow. This Batangas specialty is the ultimate comfort food, especially during cold weather or rainy days.',
    image: 'https://www.desidakaar.com/wp-content/uploads/2019/12/Screen-Shot-2019-12-11-at-11.03.13-PM.png',
    time: 180,
    difficulty: 'medium',
    servings: 8,
    cuisine: 'Filipino',
    tags: ['Soup', 'Beef', 'Comfort Food', 'Family Meal'],
    allergens: [],
    ingredients: [
      { name: 'Beef shank with bone', quantity: '1.5kg', haveIt: false },
      { name: 'Beef marrow bones', quantity: '500g', haveIt: false },
      { name: 'Corn on the cob', quantity: '2 pieces', haveIt: false },
      { name: 'Pechay (bok choy)', quantity: '1 bunch', haveIt: false },
      { name: 'Green beans', quantity: '200g', haveIt: false },
      { name: 'Cabbage', quantity: '1/4 head', haveIt: true },
      { name: 'Onion', quantity: '1 large', haveIt: true },
      { name: 'Garlic', quantity: '6 cloves', haveIt: false },
      { name: 'Peppercorns', quantity: '1 tbsp', haveIt: true },
      { name: 'Fish sauce', quantity: '3 tbsp', haveIt: true },
      { name: 'Beef broth', quantity: '10 cups', haveIt: false }
    ],
    substitutions: [
      { original: 'Beef shank', alternatives: ['Beef brisket', 'Short ribs', 'Oxtail'] },
      { original: 'Pechay', alternatives: ['Baby spinach', 'Napa cabbage'] },
      { original: 'Corn on the cob', alternatives: ['Frozen corn', 'Canned corn'] }
    ],
    instructions: [
      { step: 1, text: 'Place beef shank and marrow bones in a large pot. Fill with water to cover. Bring to a boil for 5 minutes to remove scum. Drain and rinse.', warning: 'This blanching step is essential for clear broth!' },
      { step: 2, text: 'In a clean pot, add blanched beef, peppercorns, onion, and garlic. Cover with beef broth.', warning: null },
      { step: 3, text: 'Bring to a boil, then reduce to a very low simmer. Cook covered for 2-3 hours until beef is fall-off-the-bone tender.', warning: 'Low and slow is the secret - do not rush!' },
      { step: 4, text: 'Add corn on the cob and cook for 15 minutes.', warning: null },
      { step: 5, text: 'Add fish sauce. Taste and adjust seasoning.', warning: null },
      { step: 6, text: 'Add green beans and cabbage. Cook for 5 minutes.', warning: null },
      { step: 7, text: 'Turn off heat and add pechay. Let it wilt in the hot broth.', warning: 'Do not overcook the pechay!' },
      { step: 8, text: 'Serve steaming hot with rice. The marrow is the best part!', warning: 'Marrow bones are hot - scoop carefully!' }
    ],
    nutrition: { calories: 380, protein: 28, carbs: 16, fat: 24, fiber: 3 }
  },
  {
    id: 52,
    name: 'Bopis',
    description: 'Spicy Filipino dish made with pork lungs and heart, vinegar, and annatto for its signature orange color. This traditional delicacy from Batangas is bold, spicy, and truly unique Filipino fare.',
    image: 'https://eatlikepinoy.com/wp-content/uploads/2019/11/bopis1.jpg',
    time: 60,
    difficulty: 'medium',
    servings: 4,
    cuisine: 'Filipino',
    tags: ['Spicy', 'Pork', 'Unique', 'Traditional'],
    allergens: [],
    ingredients: [
      { name: 'Pork lungs', quantity: '500g', haveIt: false },
      { name: 'Pork heart', quantity: '250g', haveIt: false },
      { name: 'Carrots', quantity: '1 piece', haveIt: false },
      { name: 'Onion', quantity: '1 piece', haveIt: true },
      { name: 'Garlic', quantity: '6 cloves', haveIt: false },
      { name: 'Ginger', quantity: '1 thumb', haveIt: true },
      { name: 'Vinegar', quantity: '1/2 cup', haveIt: true },
      { name: 'Soy sauce', quantity: '3 tbsp', haveIt: true },
      { name: 'Bird chilies', quantity: '5 pieces', haveIt: false },
      { name: 'Annatto powder', quantity: '1 tbsp', haveIt: false },
      { name: 'Bay leaves', quantity: '2', haveIt: true }
    ],
    substitutions: [
      { original: 'Pork lungs', alternatives: ['Ground pork', 'Pork belly', 'Beef lungs'] },
      { original: 'Pork heart', alternatives: ['Chicken gizzards', 'More pork lungs'] },
      { original: 'Annatto powder', alternatives: ['Paprika', 'Turmeric'] },
      { original: 'Bird chilies', alternatives: ['Red pepper flakes', 'Sriracha'] }
    ],
    instructions: [
      { step: 1, text: 'Boil pork lungs and heart in water with vinegar, ginger, and bay leaves for 30 minutes to remove gamey taste. Drain and cool.', warning: 'This step is crucial to remove strong odors!' },
      { step: 2, text: 'Finely dice the boiled lungs and heart into small pieces. Dice carrots.', warning: 'Small dice is traditional for bopis!' },
      { step: 3, text: 'Heat oil in a wok or large pan. Saute garlic, onion, and ginger until fragrant.', warning: null },
      { step: 4, text: 'Add diced pork organs. Stir-fry for 5 minutes until slightly browned.', warning: null },
      { step: 5, text: 'Add annatto powder dissolved in water for the signature orange color.', warning: 'Annatto stains - wear an apron!' },
      { step: 6, text: 'Add soy sauce, vinegar, and carrots. Simmer for 15 minutes.', warning: null },
      { step: 7, text: 'Add bird chilies. Cook for another 5 minutes. Season with salt and pepper.', warning: 'Chilies are spicy - adjust to taste!' },
      { step: 8, text: 'Serve with calamansi and rice. Enjoy this traditional delicacy!', warning: null }
    ],
    nutrition: { calories: 280, protein: 24, carbs: 8, fat: 18, fiber: 2 }
  }
];


let inventory = [
  
  { id: 1, name: 'Pasta', quantity: '500g', category: 'pantry', expiry: '2025-12-31', days: 600 },
  { id: 2, name: 'Rice', quantity: '2kg', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 3, name: 'Quinoa', quantity: '300g', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 4, name: 'Chickpeas', quantity: '2 cans', category: 'pantry', expiry: '2025-03-01', days: 300 },
  { id: 5, name: 'Olive oil', quantity: '500ml', category: 'pantry', expiry: '2025-12-01', days: 600 },
  { id: 6, name: 'Soy sauce', quantity: '300ml', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 7, name: 'Vinegar', quantity: '500ml', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 8, name: 'Cooking oil', quantity: '1L', category: 'pantry', expiry: '2025-09-01', days: 550 },
  { id: 9, name: 'Vegetable oil', quantity: '500ml', category: 'pantry', expiry: '2025-09-01', days: 550 },
  { id: 10, name: 'Sesame oil', quantity: '200ml', category: 'pantry', expiry: '2025-07-01', days: 480 },
  { id: 11, name: 'Chicken broth', quantity: '1L', category: 'pantry', expiry: '2025-05-01', days: 360 },
  { id: 12, name: 'Vegetable broth', quantity: '500ml', category: 'pantry', expiry: '2025-05-01', days: 360 },
  { id: 13, name: 'Curry powder', quantity: '100g', category: 'pantry', expiry: '2025-12-01', days: 600 },
  { id: 14, name: 'Tamarind soup base', quantity: '2 packets', category: 'pantry', expiry: '2025-04-01', days: 350 },
  { id: 15, name: 'Fish sauce', quantity: '200ml', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 16, name: 'Oyster sauce', quantity: '150ml', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 17, name: 'Rice flour', quantity: '200g', category: 'pantry', expiry: '2025-10-01', days: 520 },
  { id: 18, name: 'Annatto seeds', quantity: '50g', category: 'pantry', expiry: '2025-12-01', days: 600 },
  { id: 19, name: 'Mung beans', quantity: '500g', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 20, name: 'Coconut milk', quantity: '2 cans', category: 'pantry', expiry: '2025-04-01', days: 350 },
  { id: 21, name: 'White wine', quantity: '250ml', category: 'pantry', expiry: '2025-03-01', days: 300 },
  { id: 22, name: 'Sugar', quantity: '500g', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 23, name: 'Salt', quantity: '200g', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 24, name: 'Black pepper', quantity: '50g', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 25, name: 'Peanut butter', quantity: '300g', category: 'pantry', expiry: '2025-05-01', days: 380 },
  { id: 26, name: 'Mayonnaise', quantity: '200g', category: 'pantry', expiry: '2025-04-15', days: 365 },
  { id: 27, name: 'Spring roll wrappers', quantity: '1 pack', category: 'pantry', expiry: '2025-03-01', days: 300 },
  { id: 28, name: 'Canton noodles', quantity: '500g', category: 'pantry', expiry: '2025-04-01', days: 350 },
  { id: 29, name: 'Coconut cream', quantity: '1 can', category: 'pantry', expiry: '2025-04-01', days: 350 },
  { id: 30, name: 'Ramen noodles', quantity: '4 portions', category: 'pantry', expiry: '2025-05-01', days: 380 },
  { id: 31, name: 'Rice noodles', quantity: '400g', category: 'pantry', expiry: '2025-05-01', days: 380 },
  { id: 32, name: 'Pizza dough', quantity: '2 balls', category: 'pantry', expiry: '2024-04-20', days: 10 },
  { id: 33, name: 'Arborio rice', quantity: '600g', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 34, name: 'Saffron threads', quantity: '1 small pack', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 35, name: 'Elbow macaroni', quantity: '400g', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 36, name: 'Breadcrumbs', quantity: '1 cup', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 37, name: 'Mustard powder', quantity: '50g', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 38, name: 'Brown sugar', quantity: '500g', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 39, name: 'BBQ sauce', quantity: '1 bottle', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 40, name: 'Apple cider vinegar', quantity: '250ml', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 41, name: 'Mirin', quantity: '200ml', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 42, name: 'Sake', quantity: '200ml', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 43, name: 'Miso paste', quantity: '200g', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 44, name: 'Tamarind paste', quantity: '100g', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 45, name: 'Palm sugar', quantity: '200g', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 46, name: 'Gochujang', quantity: '200g', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 47, name: 'Cornstarch', quantity: '100g', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 48, name: 'Rice vinegar', quantity: '250ml', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 49, name: 'Achiote paste', quantity: '100g', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 50, name: 'Corn tortillas', quantity: '24 pieces', category: 'pantry', expiry: '2024-04-20', days: 10 },
  { id: 51, name: 'Flour tortillas', quantity: '12 pieces', category: 'pantry', expiry: '2024-04-20', days: 10 },
  { id: 52, name: 'Enchilada sauce', quantity: '2 cans', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 53, name: 'Semolina flour', quantity: '200g', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 54, name: 'San Marzano tomatoes', quantity: '1 can', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 55, name: 'Canned tomatoes', quantity: '2 cans', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 56, name: 'Pine nuts', quantity: '100g', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 57, name: 'Ketchup', quantity: '1 bottle', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 58, name: 'Mustard', quantity: '1 bottle', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 59, name: 'Pickles', quantity: '1 jar', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 60, name: 'Dried guajillo chilies', quantity: '8 pieces', category: 'pantry', expiry: '2025-12-01', days: 600 },
  { id: 61, name: 'Dried ancho chilies', quantity: '4 pieces', category: 'pantry', expiry: '2025-12-01', days: 600 },
  { id: 62, name: 'Nori sheets', quantity: '1 pack', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 63, name: 'Tomato ketchup', quantity: '1 bottle', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 64, name: 'Garlic powder', quantity: '100g', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 65, name: 'Onion powder', quantity: '100g', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 66, name: 'Cayenne pepper', quantity: '50g', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 67, name: 'Cumin', quantity: '50g', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 68, name: 'Oregano', quantity: '50g', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 69, name: 'Sesame seeds', quantity: '100g', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 70, name: 'Peanuts', quantity: '200g', category: 'pantry', expiry: '2025-06-01', days: 400 },
  { id: 71, name: 'Salsa', quantity: '1 jar', category: 'pantry', expiry: '2024-05-01', days: 21 },
  { id: 72, name: 'Dried red chilies', quantity: '20 pieces', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 73, name: 'Orange juice', quantity: '1L', category: 'pantry', expiry: '2024-04-20', days: 10 },
  { id: 74, name: 'White vinegar', quantity: '500ml', category: 'pantry', expiry: '2026-01-01', days: 700 },
  { id: 75, name: 'Buttermilk', quantity: '1L', category: 'pantry', expiry: '2024-04-18', days: 8 },
  { id: 76, name: 'Shrimp paste (bagoong)', quantity: '1 jar', category: 'pantry', expiry: '2025-08-01', days: 500 },
  { id: 77, name: 'Flour', quantity: '1kg', category: 'pantry', expiry: '2025-12-01', days: 600 },
  
  
  { id: 50, name: 'Cream', quantity: '200ml', category: 'dairy', expiry: '2024-04-20', days: 10 },
  { id: 51, name: 'Parmesan', quantity: '150g', category: 'dairy', expiry: '2024-04-25', days: 15 },
  { id: 52, name: 'Butter', quantity: '200g', category: 'dairy', expiry: '2024-04-18', days: 8 },
  { id: 53, name: 'Heavy cream', quantity: '200ml', category: 'dairy', expiry: '2024-04-15', days: 5 },
  { id: 54, name: 'Feta cheese', quantity: '200g', category: 'dairy', expiry: '2024-04-22', days: 12 },
  { id: 55, name: 'Milk', quantity: '1L', category: 'dairy', expiry: '2024-04-14', days: 4 },
  { id: 56, name: 'Eggs', quantity: '12 pieces', category: 'dairy', expiry: '2024-04-25', days: 15 },
  { id: 57, name: 'Greek yogurt', quantity: '200g', category: 'dairy', expiry: '2024-04-16', days: 6 },
  { id: 58, name: 'Fresh mozzarella', quantity: '500g', category: 'dairy', expiry: '2024-04-18', days: 8 },
  { id: 59, name: 'Cheddar cheese', quantity: '600g', category: 'dairy', expiry: '2024-04-25', days: 15 },
  { id: 60, name: 'Oaxaca cheese', quantity: '400g', category: 'dairy', expiry: '2024-04-22', days: 12 },
  { id: 61, name: 'Queso fresco', quantity: '500g', category: 'dairy', expiry: '2024-04-22', days: 12 },
  { id: 62, name: 'Sour cream', quantity: '500g', category: 'dairy', expiry: '2024-04-18', days: 8 },
  { id: 63, name: 'Butter', quantity: '400g', category: 'dairy', expiry: '2024-04-18', days: 8 },
  
  
  { id: 100, name: 'Mushrooms', quantity: '300g', category: 'produce', expiry: '2024-04-12', days: 2 },
  { id: 101, name: 'Garlic', quantity: '2 bulbs', category: 'produce', expiry: '2024-05-01', days: 21 },
  { id: 102, name: 'Lemon', quantity: '4 pieces', category: 'produce', expiry: '2024-04-18', days: 8 },
  { id: 103, name: 'Fresh herbs', quantity: '1 bunch', category: 'produce', expiry: '2024-04-09', days: -1 },
  { id: 104, name: 'Parsley', quantity: '1 bunch', category: 'produce', expiry: '2024-04-10', days: 0 },
  { id: 105, name: 'Basil', quantity: '1 bunch', category: 'produce', expiry: '2024-04-11', days: 1 },
  { id: 106, name: 'Potatoes', quantity: '1kg', category: 'produce', expiry: '2024-04-30', days: 20 },
  { id: 107, name: 'Tomatoes', quantity: '1kg', category: 'produce', expiry: '2024-04-14', days: 4 },
  { id: 108, name: 'Cherry tomatoes', quantity: '500g', category: 'produce', expiry: '2024-04-13', days: 3 },
  { id: 109, name: 'Onion', quantity: '5 pieces', category: 'produce', expiry: '2024-04-25', days: 15 },
  { id: 110, name: 'Red onion', quantity: '3 pieces', category: 'produce', expiry: '2024-04-22', days: 12 },
  { id: 111, name: 'Ginger', quantity: '200g', category: 'produce', expiry: '2024-04-28', days: 18 },
  { id: 112, name: 'Carrots', quantity: '500g', category: 'produce', expiry: '2024-04-20', days: 10 },
  { id: 113, name: 'Cucumber', quantity: '3 pieces', category: 'produce', expiry: '2024-04-16', days: 6 },
  { id: 114, name: 'Bell peppers', quantity: '4 pieces', category: 'produce', expiry: '2024-04-15', days: 5 },
  { id: 115, name: 'Cabbage', quantity: '1/2 head', category: 'produce', expiry: '2024-04-18', days: 8 },
  { id: 116, name: 'Spinach', quantity: '300g', category: 'produce', expiry: '2024-04-13', days: 3 },
  { id: 117, name: 'Eggplant', quantity: '2 pieces', category: 'produce', expiry: '2024-04-17', days: 7 },
  { id: 118, name: 'String beans', quantity: '200g', category: 'produce', expiry: '2024-04-16', days: 6 },
  { id: 119, name: 'Okra', quantity: '10 pieces', category: 'produce', expiry: '2024-04-14', days: 4 },
  { id: 120, name: 'Long beans', quantity: '150g', category: 'produce', expiry: '2024-04-15', days: 5 },
  { id: 121, name: 'Radish', quantity: '3 pieces', category: 'produce', expiry: '2024-04-19', days: 9 },
  { id: 122, name: 'Kangkong (water spinach)', quantity: '1 bunch', category: 'produce', expiry: '2024-04-12', days: 2 },
  { id: 123, name: 'Pechay', quantity: '2 bunches', category: 'produce', expiry: '2024-04-15', days: 5 },
  { id: 124, name: 'Green papaya', quantity: '1 piece', category: 'produce', expiry: '2024-04-18', days: 8 },
  { id: 125, name: 'Chili leaves', quantity: '1 bunch', category: 'produce', expiry: '2024-04-11', days: 1 },
  { id: 126, name: 'Green onions', quantity: '1 bunch', category: 'produce', expiry: '2024-04-14', days: 4 },
  { id: 127, name: 'Green chili', quantity: '8 pieces', category: 'produce', expiry: '2024-04-20', days: 10 },
  { id: 128, name: 'Snow peas', quantity: '150g', category: 'produce', expiry: '2024-04-16', days: 6 },
  { id: 129, name: 'Zucchini', quantity: '2 pieces', category: 'produce', expiry: '2024-04-17', days: 7 },
  { id: 130, name: 'Mixed vegetables', quantity: '500g', category: 'produce', expiry: '2024-04-12', days: 2 },
  { id: 131, name: 'Banana blossom', quantity: '1 can', category: 'produce', expiry: '2025-06-01', days: 400 },
  { id: 132, name: 'Calamansi', quantity: '20 pieces', category: 'produce', expiry: '2024-04-25', days: 15 },
  { id: 133, name: 'Kalamata olives', quantity: '100g', category: 'produce', expiry: '2025-03-01', days: 350 },
  
  
  { id: 200, name: 'Chicken thighs', quantity: '1kg', category: 'meat', expiry: '2024-04-12', days: 2 },
  { id: 201, name: 'Chicken breast', quantity: '600g', category: 'meat', expiry: '2024-04-13', days: 3 },
  { id: 202, name: 'Whole chicken', quantity: '1 piece', category: 'meat', expiry: '2024-04-14', days: 4 },
  { id: 203, name: 'Pork ribs', quantity: '1kg', category: 'meat', expiry: '2024-04-11', days: 1 },
  { id: 204, name: 'Pork belly', quantity: '1.5kg', category: 'meat', expiry: '2024-04-13', days: 3 },
  { id: 205, name: 'Ground pork', quantity: '500g', category: 'meat', expiry: '2024-04-12', days: 2 },
  { id: 206, name: 'Beef sirloin', quantity: '500g', category: 'meat', expiry: '2024-04-14', days: 4 },
  { id: 207, name: 'Oxtail', quantity: '1kg', category: 'meat', expiry: '2024-04-13', days: 3 },
  { id: 208, name: 'Shrimp', quantity: '300g', category: 'meat', expiry: '2024-04-12', days: 2 },
  { id: 209, name: 'Tofu', quantity: '400g', category: 'other', expiry: '2024-04-15', days: 5 },
  { id: 210, name: 'Chicken liver', quantity: '200g', category: 'meat', expiry: '2024-04-12', days: 2 },
  { id: 211, name: 'Tilapia', quantity: '1kg', category: 'meat', expiry: '2024-04-14', days: 4 },
  { id: 212, name: 'Milkfish (bangus)', quantity: '3 whole', category: 'meat', expiry: '2024-04-14', days: 4 },
  { id: 213, name: 'Ground beef', quantity: '800g', category: 'meat', expiry: '2024-04-14', days: 4 },
  { id: 214, name: 'Pork shoulder', quantity: '1.5kg', category: 'meat', expiry: '2024-04-13', days: 3 },
  { id: 215, name: 'Veal shanks', quantity: '4 pieces', category: 'meat', expiry: '2024-04-13', days: 3 },
  { id: 216, name: 'Chicken pieces', quantity: '2kg', category: 'meat', expiry: '2024-04-14', days: 4 },
  { id: 217, name: 'Chashu pork', quantity: '300g', category: 'meat', expiry: '2024-04-13', days: 3 },
  { id: 218, name: 'Chicken breast', quantity: '1.2kg', category: 'meat', expiry: '2024-04-14', days: 4 },
  
  
  { id: 220, name: 'Lettuce', quantity: '1 head', category: 'produce', expiry: '2024-04-16', days: 6 },
  { id: 221, name: 'Celery', quantity: '1 bunch', category: 'produce', expiry: '2024-04-18', days: 8 },
  { id: 222, name: 'Cilantro', quantity: '2 bunches', category: 'produce', expiry: '2024-04-14', days: 4 },
  { id: 223, name: 'Lime', quantity: '10 pieces', category: 'produce', expiry: '2024-04-20', days: 10 },
  { id: 224, name: 'Pineapple', quantity: '1 piece', category: 'produce', expiry: '2024-04-18', days: 8 },
  { id: 225, name: 'Avocados', quantity: '6 pieces', category: 'produce', expiry: '2024-04-16', days: 6 },
  { id: 226, name: 'Jalapeño', quantity: '6 pieces', category: 'produce', expiry: '2024-04-18', days: 8 },
  { id: 227, name: 'Poblano peppers', quantity: '8 pieces', category: 'produce', expiry: '2024-04-18', days: 8 },
  { id: 228, name: 'Corn', quantity: '4 cobs', category: 'produce', expiry: '2024-04-16', days: 6 },
  { id: 229, name: 'Bitter melon', quantity: '2 pieces', category: 'produce', expiry: '2024-04-16', days: 6 },
  { id: 230, name: 'Squash', quantity: '1kg', category: 'produce', expiry: '2024-04-25', days: 15 },
  { id: 231, name: 'Red bell pepper', quantity: '3 pieces', category: 'produce', expiry: '2024-04-15', days: 5 },
  { id: 232, name: 'Green bell pepper', quantity: '3 pieces', category: 'produce', expiry: '2024-04-15', days: 5 },
  { id: 233, name: 'Fresh basil', quantity: '3 bunches', category: 'produce', expiry: '2024-04-11', days: 1 },
  { id: 234, name: 'Shiitake mushrooms', quantity: '200g', category: 'produce', expiry: '2024-04-14', days: 4 },
  { id: 235, name: 'Bean sprouts', quantity: '500g', category: 'produce', expiry: '2024-04-12', days: 2 },
  
  
  { id: 300, name: 'Bay leaves', quantity: '10 pieces', category: 'spices', expiry: '2026-01-01', days: 700 },
  { id: 301, name: 'Black peppercorns', quantity: '50g', category: 'spices', expiry: '2026-01-01', days: 700 },
  { id: 302, name: 'Dried oregano', quantity: '30g', category: 'spices', expiry: '2025-12-01', days: 600 },
  { id: 303, name: 'Italian seasoning', quantity: '30g', category: 'spices', expiry: '2025-12-01', days: 600 },
  { id: 304, name: 'Paprika', quantity: '40g', category: 'spices', expiry: '2025-12-01', days: 600 }
];


function addToInventory(name, quantity, category, daysUntilExpiry = 7) {
  const id = inventory.length > 0 ? Math.max(...inventory.map(i => i.id)) + 1 : 1;
  const expiry = new Date();
  expiry.setDate(expiry.getDate() + daysUntilExpiry);
  
  const newItem = {
    id,
    name,
    quantity,
    category,
    expiry: expiry.toISOString().split('T')[0],
    days: daysUntilExpiry
  };
  
  inventory.push(newItem);
  saveToStorage('inventory', inventory);
  return newItem;
}


function removeFromInventory(id) {
  inventory = inventory.filter(item => item.id !== id);
  saveToStorage('inventory', inventory);
}


function loadInventory() {
  const saved = loadFromStorage('inventory');
  if (saved && saved.length > 0) {
    inventory = saved;
  }
}



function getRecipeById(id) {
  return recipes.find(r => r.id === parseInt(id));
}

function getInventoryItemById(id) {
  return inventory.find(i => i.id === parseInt(id));
}

function getCategoryIcon(category) {
  const icons = {
    produce: '🥬',
    dairy: '🥛',
    meat: '🥩',
    pantry: '🥫',
    spices: '🌶️',
    other: '📦'
  };
  return icons[category] || '📦';
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getExpiryStatus(days) {
  if (days < 0) return { class: 'expired', label: 'Expired', color: '#DC2626' };
  if (days === 0) return { class: 'today', label: 'Expires today', color: '#DC2626' };
  if (days === 1) return { class: 'tomorrow', label: 'Expires tomorrow', color: '#DC2626' };
  if (days <= 3) return { class: 'soon', label: `Expires in ${days} days`, color: '#F59E0B' };
  if (days <= 7) return { class: 'week', label: `Expires in ${days} days`, color: '#F59E0B' };
  return { class: 'good', label: `Expires in ${days} days`, color: '#22C55E' };
}

function calculateMatchScore(recipe, userIngredients) {
  const userNames = userIngredients.map(i => i.name.toLowerCase());
  const matched = recipe.ingredients.filter(ing => 
    userNames.some(name => 
      ing.name.toLowerCase().includes(name) || 
      name.includes(ing.name.toLowerCase())
    )
  );
  return Math.round((matched.length / recipe.ingredients.length) * 100);
}

function generateShoppingList(mealPlan) {
  const ingredients = {};
  
  Object.values(mealPlan).forEach(meal => {
    if (meal && meal.ingredients) {
      meal.ingredients.forEach(ing => {
        const key = ing.name.toLowerCase();
        if (!ingredients[key]) {
          ingredients[key] = { name: ing.name, count: 0, quantity: ing.quantity };
        }
        ingredients[key].count++;
      });
    }
  });
  
  return Object.values(ingredients);
}


function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (e) {
    console.error('Error saving to localStorage:', e);
    return false;
  }
}

function loadFromStorage(key, defaultValue = null) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch (e) {
    console.error('Error loading from localStorage:', e);
    return defaultValue;
  }
}



function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    padding: 1rem 1.5rem;
    background: ${type === 'success' ? '#22C55E' : type === 'error' ? '#DC2626' : '#6BA36B'};
    color: white;
    border-radius: 12px;
    box-shadow: 0 8px 30px rgba(0,0,0,0.2);
    z-index: 1000;
    font-weight: 500;
    animation: slideIn 0.3s ease;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}



document.addEventListener('DOMContentLoaded', () => {
  
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
  

  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
});


document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modals = document.querySelectorAll('[id$="Modal"]');
    modals.forEach(modal => {
      if (!modal.classList.contains('hidden')) {
        modal.classList.add('hidden');
      }
    });
  }
});



if (typeof module !== 'undefined' && module.exports) {
  module.exports = { recipes, inventory, getRecipeById, getInventoryItemById, generateShoppingList };
}
