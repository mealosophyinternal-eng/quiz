// Dosha Content Matrix - Complete Email Template Content
// Based on Mealosophy Dosha Content Matrix document

export const doshaContent = {
  Vata: {
    type: "Vata",
    archetype: "The Visionary",
    elements: "Air + Space",
    icon: "🌬️",
    colors: { primary: "#17a2b8", secondary: "#4299e1" },
    introduction: "You're The Visionary — creative, quick-thinking, and full of ideas. Your enthusiasm and adaptability are your superpowers, but you thrive best with warm, grounding, and nourishing foods that anchor your vibrant energy.",
    strengths: [
      "Creativity and imagination",
      "Quick learning ability",
      "Adaptability and flexibility",
      "Enthusiasm and vivacity",
      "Natural multitasker"
    ],
    watchOutFor: [
      "Anxiety and worry",
      "Irregular digestion",
      "Dry skin and hair",
      "Difficulty sleeping",
      "Feeling scattered or overwhelmed"
    ],
    foodsToFavor: {
      grains: "Rice, wheat, oats, quinoa (cooked and warm)",
      vegetables: "Sweet potatoes, carrots, beets, asparagus, zucchini (cooked)",
      spices: "Ginger, cumin, cinnamon, cardamom, fennel, turmeric",
      fruits: "Bananas, mangoes, grapes, avocados, dates, figs",
      proteins: "Mung dal, tofu, warm milk, ghee, nuts (soaked)",
      other: "Warm soups, stews, herbal teas, room temperature water"
    },
    foodsToReduce: {
      avoid: "Raw, cold, and dry foods",
      limit: "Caffeine, carbonated drinks, and stimulants",
      reduce: "Bitter, astringent, and pungent tastes in excess",
      skip: "Frozen foods, crackers, dried fruits (unless soaked)"
    },
    lifestyleTips: [
      { icon: "🌅", tip: "Maintain routine: Regular sleep and meal times stabilize Vata" },
      { icon: "🧘", tip: "Practice calming exercises: Gentle yoga, meditation, and deep breathing" },
      { icon: "🛁", tip: "Oil massage (Abhyanga): Warm sesame oil massage before bathing" },
      { icon: "🌡️", tip: "Stay warm: Avoid cold and windy environments" },
      { icon: "🍵", tip: "Drink warm: Favor warm beverages throughout the day" }
    ],
    recipe: {
      name: "Nourishing Sweet Potato & Ginger Soup",
      time: "35 mins",
      difficulty: "Easy",
      description: "A warming, grounding soup with sweet potatoes, ginger, and cumin — perfect to calm Vata's airy nature and support digestion.",
      imageUrl: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=600",
      ingredients: [
        "2 medium sweet potatoes, cubed",
        "1 inch fresh ginger, minced",
        "1 tsp cumin seeds",
        "1/2 tsp turmeric",
        "2 tbsp ghee",
        "4 cups vegetable broth",
        "Salt to taste",
        "Fresh cilantro for garnish"
      ],
      instructions: [
        "Heat ghee in a pot and add cumin seeds until they splutter",
        "Add ginger and sauté for 1 minute",
        "Add sweet potatoes and turmeric, stir for 2 minutes",
        "Pour in vegetable broth, bring to boil, then simmer for 25 minutes",
        "Blend until smooth, season with salt",
        "Serve warm garnished with fresh cilantro"
      ]
    }
  },

  Pitta: {
    type: "Pitta",
    archetype: "The Transformer",
    elements: "Fire + Water",
    icon: "🔥",
    colors: { primary: "#ff6b35", secondary: "#f56565" },
    introduction: "You're The Transformer — driven, focused, and naturally ambitious. Your sharp intellect and determination are your superpowers, but you thrive best with cooling, calming foods that balance your inner fire.",
    strengths: [
      "Sharp intellect and focus",
      "Strong digestion and metabolism",
      "Natural leadership abilities",
      "Courage and determination",
      "Excellent problem-solving skills"
    ],
    watchOutFor: [
      "Irritability and impatience",
      "Acid reflux and heartburn",
      "Skin inflammation and rashes",
      "Overheating and excessive sweating",
      "Tendency toward perfectionism"
    ],
    foodsToFavor: {
      grains: "Basmati rice, barley, oats, wheat",
      vegetables: "Cucumber, leafy greens, broccoli, cauliflower, zucchini",
      spices: "Coriander, fennel, mint, cardamom, turmeric (in moderation)",
      fruits: "Sweet fruits — melons, grapes, pomegranates, coconut, pears",
      proteins: "Mung dal, chickpeas, coconut milk, sunflower seeds",
      other: "Coconut water, aloe vera juice, cooling herbal teas"
    },
    foodsToReduce: {
      avoid: "Hot, spicy, and fermented foods",
      limit: "Sour fruits like citrus, tomatoes, and vinegar",
      reduce: "Red meat, alcohol, and caffeine",
      skip: "Fried foods, excessive salt, and pungent spices"
    },
    lifestyleTips: [
      { icon: "🌙", tip: "Avoid midday sun: Exercise in cooler morning or evening hours" },
      { icon: "🧊", tip: "Stay cool: Seek shade, use cooling oils like coconut" },
      { icon: "🌿", tip: "Practice moderation: Balance work with relaxation and play" },
      { icon: "💧", tip: "Stay hydrated: Drink plenty of room temperature or cool water" },
      { icon: "🧘", tip: "Cooling practices: Moon gazing, swimming, and gentle yoga" }
    ],
    recipe: {
      name: "Cooling Cucumber Mint Raita",
      time: "10 mins",
      difficulty: "Easy",
      description: "A refreshing yogurt-based side dish with cucumber, mint, and cooling spices — perfect to pacify Pitta's fiery nature.",
      imageUrl: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600",
      ingredients: [
        "1 cup fresh yogurt (not sour)",
        "1 cucumber, grated and squeezed",
        "2 tbsp fresh mint, chopped",
        "1/2 tsp roasted cumin powder",
        "1/4 tsp rock salt",
        "Pinch of sugar (optional)"
      ],
      instructions: [
        "Whisk yogurt until smooth in a bowl",
        "Add grated cucumber and mix well",
        "Stir in chopped mint and cumin powder",
        "Season with rock salt and sugar if using",
        "Refrigerate for 15 minutes before serving",
        "Garnish with extra mint leaves"
      ]
    }
  },

  Kapha: {
    type: "Kapha",
    archetype: "The Anchor",
    elements: "Earth + Water",
    icon: "⚓",
    colors: { primary: "#48bb78", secondary: "#38a169" },
    introduction: "You're The Anchor — grounded, steady, and strong. Your patience and emotional stability are your superpowers, but you thrive best with light, warm, and activating foods that keep your energy flowing.",
    strengths: [
      "Patience and calmness",
      "Emotional stability",
      "Physical endurance and strength",
      "Reliability and loyalty",
      "Compassion and nurturing nature"
    ],
    watchOutFor: [
      "Slow digestion and metabolism",
      "Water retention and congestion",
      "Weight gain tendency",
      "Lethargy and oversleeping",
      "Attachment and resistance to change"
    ],
    foodsToFavor: {
      grains: "Barley, millet, buckwheat, quinoa, corn",
      vegetables: "Leafy greens, asparagus, bitter gourd, radish, cabbage",
      spices: "Ginger, black pepper, turmeric, cumin, mustard seeds, chili",
      fruits: "Apples, pomegranates, berries, dried fruits (in moderation)",
      proteins: "Mung dal, lentils, chickpeas, light legumes",
      other: "Warm water with honey, ginger tea, light soups"
    },
    foodsToReduce: {
      avoid: "Heavy, oily, and fried foods",
      limit: "Dairy products, especially cold milk and cheese",
      reduce: "Sweet, sour, and salty tastes in excess",
      skip: "Cold beverages, ice cream, excessive wheat"
    },
    lifestyleTips: [
      { icon: "🌅", tip: "Wake early: Rise before 6 AM to avoid morning sluggishness" },
      { icon: "🏃", tip: "Stay active: Vigorous daily exercise is essential for you" },
      { icon: "🍽️", tip: "Light dinner: Eat your lightest meal in the evening" },
      { icon: "🔥", tip: "Seek warmth: Dry sauna and warm environments balance you" },
      { icon: "🆕", tip: "Embrace change: Try new activities and vary your routine" }
    ],
    recipe: {
      name: "Warming Millet Khichdi with Turmeric",
      time: "30 mins",
      difficulty: "Easy",
      description: "A light yet satisfying one-pot meal with foxtail millet, moong dal, and digestive spices — perfect for Kapha's constitution.",
      imageUrl: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600",
      ingredients: [
        "1/2 cup foxtail millet",
        "1/4 cup moong dal (split)",
        "1 tsp cumin seeds",
        "1/2 tsp turmeric",
        "1/2 tsp black pepper",
        "1 inch ginger, grated",
        "1 tbsp ghee",
        "3 cups water",
        "Salt to taste"
      ],
      instructions: [
        "Wash millet and dal together, soak for 15 minutes",
        "Heat ghee in pressure cooker, add cumin seeds",
        "Add ginger, turmeric, and pepper, sauté briefly",
        "Add drained millet and dal, stir for 2 minutes",
        "Add water and salt, pressure cook for 3 whistles",
        "Let pressure release naturally, fluff and serve warm"
      ]
    }
  },

  "Vata-Pitta": {
    type: "Vata-Pitta",
    archetype: "The Innovator",
    elements: "Air + Space + Fire + Water",
    icon: "⚡",
    colors: { primary: "#17a2b8", secondary: "#ff6b35" },
    introduction: "You're The Innovator — combining creativity with intensity. Your quick mind and driven nature are your superpowers. You need foods that are both grounding and cooling to balance your dynamic dual nature.",
    strengths: [
      "Quick thinking with strong execution",
      "Creative problem-solving",
      "Adaptable leadership style",
      "High energy and motivation",
      "Intellectual curiosity with focus"
    ],
    watchOutFor: [
      "Burnout from overexertion",
      "Digestive sensitivity",
      "Anxiety combined with irritability",
      "Skin dryness or inflammation",
      "Irregular sleep patterns"
    ],
    foodsToFavor: {
      grains: "Basmati rice, oats, wheat, quinoa (warm)",
      vegetables: "Sweet potatoes, zucchini, asparagus, leafy greens (cooked)",
      spices: "Cumin, coriander, fennel, cardamom, small amounts of ginger",
      fruits: "Grapes, melons, avocados, sweet berries, mangoes",
      proteins: "Mung dal, tofu, ghee, soaked almonds",
      other: "Warm milk with cardamom, herbal teas, coconut water"
    },
    foodsToReduce: {
      avoid: "Very hot, spicy, or raw cold foods",
      limit: "Caffeine, alcohol, and sour foods",
      reduce: "Dry, crunchy snacks and fermented foods",
      skip: "Excessive fasting or irregular meals"
    },
    lifestyleTips: [
      { icon: "⚖️", tip: "Balance activity: Alternate intense work with rest periods" },
      { icon: "🌡️", tip: "Moderate temperature: Avoid extremes of hot and cold" },
      { icon: "🧘", tip: "Calming practices: Regular meditation and gentle yoga" },
      { icon: "🕐", tip: "Consistent routine: Regular meals and sleep times" },
      { icon: "🏖️", tip: "Relaxation: Schedule downtime to prevent burnout" }
    ],
    recipe: {
      name: "Balancing Coconut Rice with Mild Spices",
      time: "25 mins",
      difficulty: "Easy",
      description: "A soothing dish with basmati rice, coconut, and gentle spices — perfect for grounding Vata while cooling Pitta.",
      imageUrl: "https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=600",
      ingredients: [
        "1 cup basmati rice",
        "1/2 cup coconut milk",
        "1.5 cups water",
        "1 tsp cumin seeds",
        "1/4 tsp turmeric",
        "2 tbsp fresh coconut (grated)",
        "1 tbsp ghee",
        "Fresh curry leaves",
        "Salt to taste"
      ],
      instructions: [
        "Wash and soak rice for 20 minutes, drain",
        "Heat ghee, add cumin seeds and curry leaves",
        "Add rice and turmeric, sauté for 2 minutes",
        "Pour in water and coconut milk, add salt",
        "Cook covered on low heat until done (15-18 mins)",
        "Fluff with fork, garnish with fresh coconut"
      ]
    }
  },

  "Pitta-Vata": {
    type: "Pitta-Vata",
    archetype: "The Dynamo",
    elements: "Fire + Water + Air + Space",
    icon: "💫",
    colors: { primary: "#ff6b35", secondary: "#17a2b8" },
    introduction: "You're The Dynamo — intense, creative, and fast-moving. Your combination of fire and air gives you tremendous drive and ideas. Balance comes from cooling and grounding foods that steady your powerful energy.",
    strengths: [
      "Intense focus with creative flair",
      "Quick decision-making",
      "Energetic and persuasive",
      "Innovative thinking",
      "Strong willpower with flexibility"
    ],
    watchOutFor: [
      "Stress-related digestive issues",
      "Tendency to skip meals when busy",
      "Irritability when tired",
      "Skin sensitivity",
      "Difficulty winding down"
    ],
    foodsToFavor: {
      grains: "Basmati rice, wheat, oats (cooked and warm)",
      vegetables: "Cucumber, sweet potato, zucchini, cooked greens",
      spices: "Coriander, fennel, cumin, cardamom, mint",
      fruits: "Sweet melons, grapes, coconut, ripe mangoes",
      proteins: "Mung dal, coconut milk, ghee, soaked nuts",
      other: "Cooling herbal teas, room temperature water, fresh juices"
    },
    foodsToReduce: {
      avoid: "Very spicy, sour, and raw cold foods",
      limit: "Coffee, alcohol, and fermented foods",
      reduce: "Dry snacks, excessive salt, and fried foods",
      skip: "Eating on the go or when stressed"
    },
    lifestyleTips: [
      { icon: "🧘", tip: "Daily meditation: Essential for calming both doshas" },
      { icon: "💧", tip: "Stay hydrated: Drink plenty of room temperature water" },
      { icon: "🍽️", tip: "Regular meals: Never skip meals; eat at consistent times" },
      { icon: "🌙", tip: "Evening routine: Wind down 2 hours before bed" },
      { icon: "🏊", tip: "Cooling exercise: Swimming and moderate yoga" }
    ],
    recipe: {
      name: "Cooling Sweet Potato & Coriander Bowl",
      time: "35 mins",
      difficulty: "Easy",
      description: "A grounding and cooling bowl with roasted sweet potato, fresh coriander, and soothing coconut — balances both Pitta and Vata.",
      imageUrl: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600",
      ingredients: [
        "2 sweet potatoes, cubed",
        "1/2 cup coconut cream",
        "1 bunch fresh coriander",
        "1 tsp cumin seeds",
        "1/2 tsp fennel seeds",
        "2 tbsp coconut oil",
        "Juice of 1 lime",
        "Salt to taste"
      ],
      instructions: [
        "Preheat oven to 200°C (400°F)",
        "Toss sweet potato cubes with coconut oil, cumin, and salt",
        "Roast for 25-30 minutes until tender",
        "Toast fennel seeds lightly in a dry pan",
        "Mix coconut cream with lime juice and fennel",
        "Serve sweet potatoes with coconut sauce and fresh coriander"
      ]
    }
  },

  "Vata-Kapha": {
    type: "Vata-Kapha",
    archetype: "The Dreamer",
    elements: "Air + Space + Earth + Water",
    icon: "🌊",
    colors: { primary: "#17a2b8", secondary: "#48bb78" },
    introduction: "You're The Dreamer — combining creativity with steadfastness. Your imagination paired with patience is unique. You need warming, light, and stimulating foods to keep both doshas in balance.",
    strengths: [
      "Creative imagination with follow-through",
      "Patient and thoughtful approach",
      "Emotionally resilient",
      "Good long-term memory",
      "Gentle yet persistent nature"
    ],
    watchOutFor: [
      "Low digestive fire (Agni)",
      "Tendency toward coldness",
      "Fluctuating energy levels",
      "Water retention with dry skin",
      "Procrastination tendencies"
    ],
    foodsToFavor: {
      grains: "Millet, quinoa, barley, buckwheat (warm preparations)",
      vegetables: "Cooked leafy greens, carrots, beets, asparagus, ginger",
      spices: "Ginger, black pepper, cumin, cinnamon, mustard seeds, turmeric",
      fruits: "Warm stewed apples, berries, pomegranates, dried fruits (soaked)",
      proteins: "Light lentils, mung dal, warm spiced milk",
      other: "Ginger tea, warm water with honey, light soups"
    },
    foodsToReduce: {
      avoid: "Cold, raw, and heavy foods",
      limit: "Dairy (especially cold), wheat, and sugar",
      reduce: "Oily, fried, and dense foods",
      skip: "Cold drinks, ice cream, and heavy desserts"
    },
    lifestyleTips: [
      { icon: "🔥", tip: "Kindle digestive fire: Start day with warm water and ginger" },
      { icon: "🏃", tip: "Regular movement: Daily exercise to counter both doshas" },
      { icon: "☀️", tip: "Seek warmth: Stay warm and dry; avoid cold environments" },
      { icon: "🌅", tip: "Morning routine: Wake early and stay active" },
      { icon: "🎯", tip: "Set goals: Structure helps overcome procrastination" }
    ],
    recipe: {
      name: "Warming Ginger-Spiced Dal Soup",
      time: "30 mins",
      difficulty: "Easy",
      description: "A light, warming soup with mung dal, ginger, and stimulating spices — perfect for stoking digestive fire and balancing both Vata and Kapha.",
      imageUrl: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600",
      ingredients: [
        "1/2 cup mung dal (whole or split)",
        "1 inch ginger, grated",
        "1/2 tsp black pepper",
        "1 tsp cumin seeds",
        "1/2 tsp turmeric",
        "1/4 tsp hing (asafoetida)",
        "1 tbsp ghee",
        "4 cups water",
        "Salt to taste",
        "Fresh cilantro"
      ],
      instructions: [
        "Wash dal and soak for 30 minutes",
        "Heat ghee, add cumin seeds until they splutter",
        "Add hing, ginger, turmeric, and pepper",
        "Add drained dal, stir for 1 minute",
        "Add water, bring to boil, then simmer 20-25 mins",
        "Season with salt, garnish with cilantro"
      ]
    }
  },

  "Kapha-Vata": {
    type: "Kapha-Vata",
    archetype: "The Guardian",
    elements: "Earth + Water + Air + Space",
    icon: "🛡️",
    colors: { primary: "#48bb78", secondary: "#17a2b8" },
    introduction: "You're The Guardian — combining stability with adaptability. Your grounded nature with creative flexibility makes you uniquely balanced. Focus on warming, light foods with mild stimulation.",
    strengths: [
      "Stable yet adaptable",
      "Patient with creative ideas",
      "Emotionally grounded",
      "Strong physical constitution",
      "Reliable with imaginative thinking"
    ],
    watchOutFor: [
      "Sluggish digestion",
      "Feeling cold easily",
      "Variable energy — stable then scattered",
      "Congestion and respiratory issues",
      "Difficulty initiating new projects"
    ],
    foodsToFavor: {
      grains: "Millet, quinoa, corn, buckwheat (always warm)",
      vegetables: "Cooked greens, carrots, beets, radish, light squashes",
      spices: "Ginger, cinnamon, black pepper, cumin, cloves, turmeric",
      fruits: "Apples (cooked), pomegranates, berries, dried fruits (soaked)",
      proteins: "Light lentils, mung dal, spiced warm milk",
      other: "Ginger-honey water, chai with spices, vegetable broths"
    },
    foodsToReduce: {
      avoid: "Cold, raw, heavy, and oily foods",
      limit: "Dairy, refined sugars, wheat products",
      reduce: "Sweet, sour, and salty tastes together",
      skip: "Cold beverages, frozen desserts, dense breads"
    },
    lifestyleTips: [
      { icon: "☀️", tip: "Morning sun: Get early morning light exposure" },
      { icon: "🏋️", tip: "Daily exercise: Moderate to vigorous movement is essential" },
      { icon: "🔥", tip: "Stay warm: Warmth helps both doshas" },
      { icon: "📅", tip: "Consistent routine: Helps ground Vata and motivate Kapha" },
      { icon: "🌟", tip: "Try new things: Variety prevents stagnation" }
    ],
    recipe: {
      name: "Energizing Spiced Carrot & Beet Soup",
      time: "35 mins",
      difficulty: "Easy",
      description: "A warming, light soup with root vegetables and stimulating spices — perfect for warming both Kapha and Vata while keeping things light.",
      imageUrl: "https://images.unsplash.com/photo-1503019570370-7dc6d3849385?w=600",
      ingredients: [
        "2 carrots, chopped",
        "1 beet, chopped",
        "1 inch ginger, minced",
        "1 tsp cumin seeds",
        "1/2 tsp cinnamon",
        "1/4 tsp black pepper",
        "1 tbsp ghee",
        "4 cups vegetable broth",
        "Salt to taste"
      ],
      instructions: [
        "Heat ghee in pot, add cumin seeds until fragrant",
        "Add ginger, sauté for 1 minute",
        "Add carrots, beet, cinnamon, and pepper",
        "Pour in broth, bring to boil",
        "Simmer for 25 minutes until vegetables are soft",
        "Blend until smooth, season and serve warm"
      ]
    }
  },

  "Pitta-Kapha": {
    type: "Pitta-Kapha",
    archetype: "The Builder",
    elements: "Fire + Water + Earth",
    icon: "🏛️",
    colors: { primary: "#ff6b35", secondary: "#48bb78" },
    introduction: "You're The Builder — combining drive with endurance. Your ambition paired with stamina makes you a force of nature. Focus on light, cooling foods that keep your fire balanced while preventing heaviness.",
    strengths: [
      "Strong determination with staying power",
      "Physical strength and endurance",
      "Focused and methodical",
      "Natural resilience",
      "Steady energy when balanced"
    ],
    watchOutFor: [
      "Tendency to overwork",
      "Inflammation combined with congestion",
      "Weight gain with digestive heat",
      "Stubbornness and rigidity",
      "Skin issues — oily or inflamed"
    ],
    foodsToFavor: {
      grains: "Barley, millet, basmati rice, quinoa",
      vegetables: "Bitter greens, asparagus, Brussels sprouts, broccoli, cabbage",
      spices: "Turmeric, coriander, fennel, small amounts of ginger and pepper",
      fruits: "Apples, pomegranates, berries, pears (not too sweet)",
      proteins: "Mung dal, light lentils, small amounts of white meat",
      other: "Room temperature water, bitter herbal teas, vegetable juices"
    },
    foodsToReduce: {
      avoid: "Heavy, oily, and very spicy foods",
      limit: "Dairy, red meat, and sweet tastes",
      reduce: "Sour and salty foods in excess",
      skip: "Fried foods, alcohol, and heavy desserts"
    },
    lifestyleTips: [
      { icon: "🏃", tip: "Regular exercise: Essential but avoid overheating" },
      { icon: "🥗", tip: "Light meals: Avoid heavy dinners especially" },
      { icon: "🧘", tip: "Moderate activity: Balance intensity with relaxation" },
      { icon: "💨", tip: "Stay cool: Avoid excessive heat and humidity" },
      { icon: "🕐", tip: "Don't skip meals: But keep portions moderate" }
    ],
    recipe: {
      name: "Light Barley & Bitter Greens Bowl",
      time: "40 mins",
      difficulty: "Medium",
      description: "A cooling yet stimulating bowl with barley, bitter greens, and balancing spices — perfect for Pitta-Kapha's dual nature.",
      imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
      ingredients: [
        "1 cup barley",
        "2 cups mixed bitter greens (kale, arugula)",
        "1 tsp coriander seeds",
        "1/2 tsp turmeric",
        "1/4 tsp black pepper",
        "1 tbsp olive oil",
        "Juice of 1 lemon",
        "3 cups water",
        "Salt to taste"
      ],
      instructions: [
        "Rinse barley, cook in water until tender (30-35 mins)",
        "Toast coriander seeds lightly, crush",
        "Sauté greens in olive oil with turmeric and pepper",
        "Combine cooked barley with greens",
        "Add crushed coriander and lemon juice",
        "Season with salt and serve warm or room temperature"
      ]
    }
  },

  "Kapha-Pitta": {
    type: "Kapha-Pitta",
    archetype: "The Powerhouse",
    elements: "Earth + Water + Fire",
    icon: "⚡",
    colors: { primary: "#48bb78", secondary: "#ff6b35" },
    introduction: "You're The Powerhouse — combining stability with intensity. Your steady strength with focused fire makes you formidable. Light, slightly cooling foods with digestive spices keep you balanced.",
    strengths: [
      "Tremendous physical strength",
      "Emotional and mental stability",
      "Focused determination",
      "Excellent stamina",
      "Loyal and dependable leader"
    ],
    watchOutFor: [
      "Weight gain if sedentary",
      "Overheating with sluggishness",
      "Water retention",
      "Possessiveness or jealousy",
      "Skin oiliness or congestion"
    ],
    foodsToFavor: {
      grains: "Millet, barley, buckwheat, small portions of rice",
      vegetables: "Leafy greens, bitter vegetables, asparagus, green beans",
      spices: "Turmeric, cumin, coriander, fennel, moderate ginger",
      fruits: "Apples, pears, pomegranates, cranberries",
      proteins: "Mung dal, light lentils, moderate legumes",
      other: "Warm water, herbal teas, vegetable broths"
    },
    foodsToReduce: {
      avoid: "Heavy, oily, sweet, and very spicy foods",
      limit: "Dairy, red meat, and rich desserts",
      reduce: "Sour, salty, and fried items",
      skip: "Cold drinks, ice cream, excess carbohydrates"
    },
    lifestyleTips: [
      { icon: "🏋️", tip: "Vigorous exercise: Daily movement is non-negotiable" },
      { icon: "🥗", tip: "Light eating: Favor smaller, more frequent meals" },
      { icon: "🌡️", tip: "Moderate temperature: Avoid extreme heat" },
      { icon: "🆕", tip: "Stay active mentally: Learn new skills regularly" },
      { icon: "⏰", tip: "Don't oversleep: Wake early and stay engaged" }
    ],
    recipe: {
      name: "Spiced Millet Bowl with Greens",
      time: "30 mins",
      difficulty: "Easy",
      description: "A light, satisfying bowl with millet, sautéed greens, and digestive spices — balances Kapha's heaviness and Pitta's heat.",
      imageUrl: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600",
      ingredients: [
        "1 cup millet",
        "2 cups mixed greens (spinach, kale)",
        "1 tsp cumin seeds",
        "1/2 tsp turmeric",
        "1/2 tsp coriander powder",
        "1 tbsp ghee",
        "2.5 cups water",
        "Lemon wedges",
        "Salt to taste"
      ],
      instructions: [
        "Toast millet in dry pan for 2 minutes",
        "Add water, bring to boil, simmer 15-18 minutes",
        "Heat ghee, add cumin seeds until fragrant",
        "Add greens with turmeric and coriander, sauté until wilted",
        "Combine millet with spiced greens",
        "Serve with lemon wedges and season to taste"
      ]
    }
  }
};

// Helper function to get dosha content based on scores
export function getDoshaContent(scores) {
  const sortedDoshas = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const highest = sortedDoshas[0];
  const second = sortedDoshas[1];

  let doshaType;
  if (highest[1] - second[1] >= 15) {
    doshaType = highest[0].charAt(0).toUpperCase() + highest[0].slice(1);
  } else {
    const first = highest[0].charAt(0).toUpperCase() + highest[0].slice(1);
    const secondName = second[0].charAt(0).toUpperCase() + second[0].slice(1);
    doshaType = `${first}-${secondName}`;
  }

  return doshaContent[doshaType] || doshaContent["Vata"];
}

export default doshaContent;
