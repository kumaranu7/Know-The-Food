const packFormats = [
  ["Trial pack", "Small"],
  ["Regular pack", "Regular"],
  ["Multipack", "Multi"],
  ["Sharing pack", "Large"],
  ["Value pack", "Value"],
];

const categoryConfigs = [
  {
    name: "Chocolate & confectionery",
    short: "Chocolate",
    color: "#754936",
    baseScore: 1.7,
    concerns: ["Added sugar", "Saturated fat", "Low fibre"],
    positives: ["Portion context", "Transparent ingredient list"],
    items: [
      ["Cadbury", "Dairy Milk"], ["Nestlé", "KitKat 4 Finger"],
      ["Cadbury", "5 Star"], ["Mars", "Snickers"],
      ["Nestlé", "Munch"], ["Ferrero", "Rocher"],
      ["Amul", "Dark Chocolate"], ["Kinder", "Joy"],
      ["Cadbury", "Gems"], ["Entisi", "85% Plain Dark Bar"],
    ],
  },
  {
    name: "Biscuits & cookies",
    short: "Biscuits",
    color: "#A96D36",
    baseScore: 2.1,
    concerns: ["Refined flour", "Added sugar", "Saturated fat"],
    positives: ["Wholegrain content", "Fibre content"],
    items: [
      ["Parle", "Parle-G Original"], ["Britannia", "Good Day Butter"],
      ["Sunfeast", "Dark Fantasy Choco Fills"], ["Oreo", "Original"],
      ["Britannia", "Marie Gold"], ["Parle", "Hide & Seek"],
      ["McVitie's", "Digestives"], ["Britannia", "NutriChoice Digestive"],
      ["Unibic", "Choco Chip Cookies"], ["Priya Gold", "Butter Bite"],
    ],
  },
  {
    name: "Instant noodles & pasta",
    short: "Noodles",
    color: "#C25743",
    baseScore: 1.9,
    concerns: ["Sodium", "Refined grains", "Saturated fat"],
    positives: ["Protein content", "Vegetable content"],
    items: [
      ["Maggi", "2-Minute Masala Noodles"], ["Sunfeast YiPPee!", "Magic Masala Noodles"],
      ["Top Ramen", "Curry Noodles"], ["Ching's Secret", "Schezwan Instant Noodles"],
      ["Wai Wai", "Instant Noodles"], ["Maggi", "Cuppa Mania Masala"],
      ["Knorr", "Soupy Noodles"], ["Nissin", "Cup Noodles Mazedaar Masala"],
      ["Bambino", "Macaroni"], ["Weikfield", "Penne Pasta"],
    ],
  },
  {
    name: "Chips & namkeen",
    short: "Snacks",
    color: "#C68C22",
    baseScore: 1.7,
    concerns: ["Sodium", "Added fat", "Energy density"],
    positives: ["Pulse or grain base", "Portion size"],
    items: [
      ["Lay's", "Classic Salted"], ["Lay's", "India's Magic Masala"],
      ["Kurkure", "Masala Munch"], ["Bingo!", "Mad Angles Achaari Masti"],
      ["Haldiram's", "Aloo Bhujia"], ["Haldiram's", "Bhujia Sev"],
      ["Balaji", "Masala Masti Wafers"], ["Too Yumm!", "Multigrain Chips"],
      ["Yellow Diamond", "Rings"], ["Cornitos", "Nacho Crisps"],
    ],
  },
  {
    name: "Breakfast cereals & oats",
    short: "Breakfast",
    color: "#857838",
    baseScore: 3.2,
    concerns: ["Added sugar", "Sodium", "Refined grains"],
    positives: ["Wholegrain content", "Fibre", "Protein"],
    items: [
      ["Kellogg's", "Corn Flakes Original"], ["Kellogg's", "Chocos"],
      ["Quaker", "Oats"], ["Saffola", "Oats"],
      ["Bagrry's", "Muesli"], ["Yoga Bar", "Muesli"],
      ["Tata Soulfull", "Ragi Bites"], ["Nestlé", "Koko Krunch"],
      ["True Elements", "Rolled Oats"], ["Manna", "Multigrain Health Mix"],
    ],
  },
  {
    name: "Bread & bakery",
    short: "Bakery",
    color: "#A96F54",
    baseScore: 2.8,
    concerns: ["Refined flour", "Added sugar", "Sodium"],
    positives: ["Wholegrain content", "Fibre", "Short ingredient list"],
    items: [
      ["Britannia", "Whole Wheat Bread"], ["Harvest Gold", "Hearty Brown Bread"],
      ["Modern", "Milk Bread"], ["The Baker's Dozen", "Sourdough"],
      ["Britannia", "Fruit Cake"], ["Britannia", "Brown Bread"],
      ["Harvest Gold", "White Bread"], ["English Oven", "Multigrain Bread"],
      ["Monginis", "Marble Cake"], ["Winkies", "Swiss Roll"],
    ],
  },
  {
    name: "Dairy & yogurt",
    short: "Dairy",
    color: "#62869A",
    baseScore: 3.5,
    concerns: ["Saturated fat", "Added sugar", "Sodium"],
    positives: ["Protein", "Calcium", "Minimal processing"],
    items: [
      ["Amul", "Masti Dahi"], ["Mother Dairy", "Classic Dahi"],
      ["Epigamia", "Greek Yogurt Natural"], ["Nestlé a+", "Slim Dahi"],
      ["Amul", "Cheese Slices"], ["Britannia", "Cheese Cubes"],
      ["Milky Mist", "Paneer"], ["Mother Dairy", "Paneer"],
      ["Amul", "Butter"], ["Gowardhan", "Fresh Paneer"],
    ],
  },
  {
    name: "Milk & malt beverages",
    short: "Milk drinks",
    color: "#82698F",
    baseScore: 2.7,
    concerns: ["Added sugar", "Saturated fat", "Serving assumptions"],
    positives: ["Protein", "Calcium", "Micronutrient fortification"],
    items: [
      ["Amul", "Taaza Toned Milk"], ["Mother Dairy", "Toned Milk"],
      ["Nestlé", "Everyday Dairy Whitener"], ["Cadbury", "Bournvita"],
      ["Horlicks", "Classic Malt"], ["Complan", "Royale Chocolate"],
      ["Amul", "Kool Kesar"], ["Hershey's", "Chocolate Milkshake"],
      ["Paper Boat", "Thandai"], ["Nestlé", "Milo"],
    ],
  },
  {
    name: "Soft drinks",
    short: "Soft drinks",
    color: "#B74343",
    baseScore: 1.3,
    concerns: ["Added sugar", "Low nutrient density", "Acidity"],
    positives: ["Sugar-free option", "Serving size"],
    items: [
      ["Coca-Cola", "Original Taste"], ["Pepsi", "Original"],
      ["Sprite", "Lemon-Lime"], ["Thums Up", "Original"],
      ["Limca", "Lemon 'n' Lime"], ["Fanta", "Orange"],
      ["Coca-Cola", "Zero Sugar"], ["Pepsi", "Black"],
      ["7UP", "Original"], ["Mountain Dew", "Original"],
    ],
  },
  {
    name: "Juices & functional beverages",
    short: "Beverages",
    color: "#C87535",
    baseScore: 2.4,
    concerns: ["Free sugar", "Low fibre", "Serving size"],
    positives: ["Fruit content", "No added sugar", "Micronutrients"],
    items: [
      ["Real Fruit Power", "Mixed Fruit"], ["Tropicana", "Orange"],
      ["Minute Maid", "Pulpy Orange"], ["Paper Boat", "Aamras"],
      ["B Natural", "Mixed Fruit"], ["Raw Pressery", "Valencia Orange"],
      ["Dabur", "Glucose-D"], ["Gatorade", "Orange"],
      ["Sting", "Energy Drink"], ["Red Bull", "Energy Drink"],
    ],
  },
  {
    name: "Tea & coffee",
    short: "Tea & coffee",
    color: "#665143",
    baseScore: 3.7,
    concerns: ["Added sugar in mixes", "Creamer content", "Serving preparation"],
    positives: ["Unsweetened format", "Short ingredient list", "Low energy density"],
    items: [
      ["Tata Tea", "Premium"], ["Brooke Bond", "Red Label"],
      ["Wagh Bakri", "Premium Tea"], ["Taj Mahal", "Tea"],
      ["Nescafé", "Classic"], ["Bru", "Instant Coffee"],
      ["Sleepy Owl", "Cold Brew Coffee"], ["Country Bean", "Instant Coffee"],
      ["Society", "Masala Tea"], ["Tetley", "Green Tea"],
    ],
  },
  {
    name: "Sauces, spreads & condiments",
    short: "Condiments",
    color: "#89493B",
    baseScore: 2.5,
    concerns: ["Sodium", "Added sugar", "Added fat"],
    positives: ["Nut or seed content", "Tomato content", "Short ingredient list"],
    items: [
      ["Kissan", "Fresh Tomato Ketchup"], ["Maggi", "Hot & Sweet Sauce"],
      ["Veeba", "Eggless Mayonnaise"], ["Dr. Oetker FunFoods", "Peanut Butter"],
      ["Pintola", "All Natural Peanut Butter"], ["Sundrop", "Peanut Butter"],
      ["Nutella", "Hazelnut Cocoa Spread"], ["Amul", "Cheese Spread"],
      ["Ching's Secret", "Schezwan Chutney"], ["Del Monte", "Pasta Sauce"],
    ],
  },
  {
    name: "Ready-to-eat & instant meals",
    short: "Instant meals",
    color: "#AF5A3D",
    baseScore: 2.6,
    concerns: ["Sodium", "Added fat", "Energy density"],
    positives: ["Pulse content", "Vegetable content", "Protein"],
    items: [
      ["MTR", "Ready to Eat Dal Makhani"], ["Haldiram's", "Minute Khana Rajma Raseela"],
      ["Tata Sampann", "Dal Tadka"], ["Kitchens of India", "Paneer Darbari"],
      ["MTR", "Upma Mix"], ["Gits", "Instant Poha"],
      ["Saffola", "Masala Oats Classic Masala"], ["MTR", "Bisibelebath Mix"],
      ["Aashirvaad", "Instant Veggie Upma"], ["Haldiram's", "Minute Khana Pav Bhaji"],
    ],
  },
  {
    name: "Frozen foods & snacks",
    short: "Frozen",
    color: "#537C84",
    baseScore: 2.5,
    concerns: ["Sodium", "Added fat", "Refined coating"],
    positives: ["Vegetable content", "Protein", "Minimal added ingredients"],
    items: [
      ["McCain", "French Fries"], ["McCain", "Smiles"],
      ["McCain", "Aloo Tikki"], ["ITC Master Chef", "Veggie Pizza Pocket"],
      ["Sumeru", "Mixed Vegetables"], ["Safal", "Green Peas"],
      ["Godrej Yummiez", "Chicken Nuggets"], ["Prasuma", "Chicken Momos"],
      ["Wow! Momo", "Darjeeling Momos"], ["Amul", "Frozen Paneer Paratha"],
    ],
  },
  {
    name: "Protein powders & bars",
    short: "Protein",
    color: "#62744D",
    baseScore: 3.2,
    concerns: ["Added sugar", "Sweeteners", "Saturated fat"],
    positives: ["Protein", "Fibre", "Nut and seed content"],
    items: [
      ["Naturaltein", "Yeast Protein"], ["Cutler Nutrition", "Total Iso Whey Isolate"],
      ["Nutrabay", "Pea Protein Isolate"], ["Only What's Needed", "Whey Protein Concentrate"],
      ["Taj Agro", "Whey Protein Concentrate 80%"], ["Yoga Bar", "20g Protein Bar"],
      ["The Whole Truth", "Protein Bar"], ["MuscleBlaze", "Protein Bar"],
      ["Nature Valley", "Crunchy Granola Bar"], ["Open Secret", "Nutty Bar"],
    ],
  },
  {
    name: "Ice cream & desserts",
    short: "Desserts",
    color: "#956C84",
    baseScore: 1.8,
    concerns: ["Added sugar", "Saturated fat", "Energy density"],
    positives: ["Protein", "Portion size", "Fruit or nut content"],
    items: [
      ["Kwality Wall's", "Cornetto"], ["Amul", "Vanilla Magic"],
      ["Amul", "Chocolate Brownie Ice Cream"], ["Havmor", "Zulu Bar"],
      ["Mother Dairy", "Classic Vanilla"], ["Magnum", "Almond"],
      ["NIC", "Madagascar Chocolate"], ["Baskin Robbins", "Cotton Candy"],
      ["Vadilal", "Cassata"], ["London Dairy", "Double Chocolate"],
    ],
  },
  {
    name: "Cooking oils & ghee",
    short: "Oils & ghee",
    color: "#A78E35",
    baseScore: 2.9,
    concerns: ["Energy density", "Saturated fat", "Portion dependence"],
    positives: ["Fat profile", "Minimal processing", "No added sugar"],
    items: [
      ["Fortune", "Sunlite Refined Sunflower Oil"], ["Saffola", "Gold Blended Oil"],
      ["Dhara", "Mustard Oil"], ["Tata Simply Better", "Cold Pressed Mustard Oil"],
      ["Figaro", "Olive Oil"], ["Borges", "Extra Virgin Olive Oil"],
      ["Amul", "Pure Ghee"], ["Gowardhan", "Ghee"],
      ["Patanjali", "Cow Ghee"], ["Gemini", "Refined Sunflower Oil"],
    ],
  },
  {
    name: "Staples & grains",
    short: "Staples",
    color: "#7E705D",
    baseScore: 4.2,
    concerns: ["Refining level", "Sodium where added", "Preparation context"],
    positives: ["Wholegrain content", "Protein", "Fibre"],
    items: [
      ["Aashirvaad", "Whole Wheat Atta"], ["Fortune", "Chakki Fresh Atta"],
      ["Tata Sampann", "Unpolished Toor Dal"], ["India Gate", "Classic Basmati Rice"],
      ["Daawat", "Rozana Basmati Rice"], ["Tata", "Salt"],
      ["24 Mantra Organic", "Brown Rice"], ["Organic Tattva", "Moong Dal"],
      ["Fortune", "Soya Chunks"], ["Manna", "Ragi Flour"],
    ],
  },
  {
    name: "Indian sweets & savouries",
    short: "Indian sweets",
    color: "#A45450",
    baseScore: 1.9,
    concerns: ["Added sugar", "Saturated fat", "Sodium"],
    positives: ["Nut or pulse content", "Portion size", "Protein"],
    items: [
      ["Haldiram's", "Soan Papdi"], ["Bikano", "Kaju Burfi"],
      ["Bikaji", "Rasgulla"], ["Haldiram's", "Gulab Jamun"],
      ["Karachi Bakery", "Fruit Biscuits"], ["Chitale", "Bakarwadi"],
      ["Haldiram's", "Khatta Meetha"], ["Bikaji", "Bikaneri Bhujia"],
      ["MTR", "Gulab Jamun Mix"], ["Gits", "Rasgulla Mix"],
    ],
  },
  {
    name: "Nuts, seeds & dried fruit",
    short: "Nuts & seeds",
    color: "#697849",
    baseScore: 4.1,
    concerns: ["Added salt", "Added sugar", "Portion density"],
    positives: ["Unsaturated fats", "Protein", "Fibre"],
    items: [
      ["Happilo", "Californian Almonds"], ["Nutraj", "California Almonds"],
      ["Farmley", "Roasted Cashews"], ["Tata Sampann", "Premium Cashews"],
      ["Happilo", "Trail Mix"], ["True Elements", "Roasted Pumpkin Seeds"],
      ["Rostaa", "Dried Cranberries"], ["Nutty Gritties", "Mixed Nuts"],
      ["Yoga Bar", "Super Seeds Mix"], ["Wonderland Foods", "Pistachios"],
    ],
  },
];

const PRODUCT_DATA = {
  "Nestlé|KitKat 4 Finger": {
    score: 1.3,
    scoreStatus: "fixed-sourced",
    sourceStatus: "label-sourced",
    barcode: null,
    nutrition: {
      basis: "Per 100 g",
      sourcePack: "38.5 g India pack",
      energyKcal: 504,
      fatG: 24.8,
      saturatedFatG: 24.5,
      carbsG: 47.4,
      sugarsG: 35.1,
      fibreG: 0,
      proteinG: 6.4,
      sodiumMg: null,
      saltG: 0.1,
      sourceName: "Retailer pack-label transcription (Nestlé India)",
      sourceUrl: "https://lowpricefoods.com/products/kitkat-4-finger-milk-chocolate-bar-38-5g",
      retrievedAt: "2026-08-18",
      note: "Values are tied to the cited 38.5 g India pack; recheck when the pack or recipe changes.",
    },
  },
  "Entisi|85% Plain Dark Bar": {
    score: 2.4,
    scoreStatus: "fixed-sourced",
    sourceStatus: "brand-sourced",
    nutrition: {
      basis: "Per 100 g",
      sourcePack: "65 g bar",
      energyKcal: 633,
      fatG: 50,
      saturatedFatG: 30,
      carbsG: 36.7,
      sugarsG: 13.3,
      fibreG: 13.3,
      proteinG: 10,
      sodiumMg: null,
      saltG: null,
      sourceName: "Entisi product page",
      sourceUrl: "https://entisi.com/products/85-plain-dark-bar",
      retrievedAt: "2026-08-18",
      note: "The source's sodium unit appears inconsistent, so sodium is intentionally excluded pending pack verification.",
    },
  },
  "Parle|Parle-G Original": {
    score: 1.4,
    scoreStatus: "fixed-sourced",
    sourceStatus: "community-sourced",
    barcode: "8901719117312",
    nutrition: {
      basis: "Per 100 g",
      sourcePack: "Barcode 8901719117312",
      energyKcal: 454,
      fatG: 13,
      saturatedFatG: 6,
      carbsG: 77.3,
      sugarsG: 25.5,
      fibreG: null,
      proteinG: 6.9,
      sodiumMg: null,
      saltG: 0.8,
      sourceName: "Open Food Facts record via NutriFoodIndex",
      sourceUrl: "https://nutrifoodindex.com/product/parle-g-original-gluco-biscuits-8901719117312",
      retrievedAt: "2026-08-18",
      note: "Community-sourced label transcription; barcode match shown so users can verify the pack.",
    },
  },
  "Maggi|2-Minute Masala Noodles": {
    score: 1.4,
    scoreStatus: "fixed-sourced",
    sourceStatus: "community-sourced",
    barcode: "8901058851328",
    nutrition: {
      basis: "Per 100 g",
      sourcePack: "Barcode 8901058851328",
      energyKcal: 437,
      fatG: 15.7,
      saturatedFatG: 7.1,
      carbsG: 63.6,
      sugarsG: 3.4,
      fibreG: null,
      proteinG: 10.4,
      sodiumMg: 1232.1,
      saltG: null,
      sourceName: "Open Food Facts record via MyFoodData",
      sourceUrl: "https://tools.myfooddata.com/nutrition-facts/102135619/wt1",
      retrievedAt: "2026-08-18",
      note: "Community-sourced label transcription; values should be rechecked against the current physical pack.",
    },
  },
  "Coca-Cola|Original Taste": {
    score: 1.1,
    scoreStatus: "fixed-sourced",
    sourceStatus: "brand-sourced",
    nutrition: {
      basis: "Per 100 ml",
      sourcePack: "Original Taste",
      energyKcal: 42,
      fatG: 0,
      saturatedFatG: 0,
      carbsG: 10.6,
      sugarsG: 10.6,
      fibreG: null,
      proteinG: 0,
      sodiumMg: 10,
      saltG: null,
      sourceName: "Coca-Cola product page",
      sourceUrl: "https://www.coca-cola.com/xf/en/brands/coca-cola",
      retrievedAt: "2026-08-18",
      note: "The source lists sodium as less than 10 mg; 10 mg is shown as an upper bound.",
    },
  },
  "Coca-Cola|Zero Sugar": {
    score: 2.4,
    scoreStatus: "fixed-sourced",
    sourceStatus: "brand-sourced",
    nutrition: {
      basis: "Per 100 ml",
      sourcePack: "Zero Sugar",
      energyKcal: 0,
      fatG: 0,
      saturatedFatG: 0,
      carbsG: 0,
      sugarsG: 0,
      fibreG: null,
      proteinG: 0,
      sodiumMg: 10,
      saltG: null,
      sourceName: "Coca-Cola product page",
      sourceUrl: "https://www.coca-cola.com/xf/en/brands/coca-cola",
      retrievedAt: "2026-08-18",
      note: "A zero-sugar nutrition panel does not make the drink a nutrient-dense choice; the score remains provisional.",
    },
  },
  "Taj Agro|Whey Protein Concentrate 80%": {
    score: 3.2,
    scoreStatus: "source-conflict",
    sourceStatus: "brand-source-conflict",
    nutrition: {
      basis: "Per 100 g",
      sourcePack: "Unflavoured whey protein concentrate",
      energyKcal: 580,
      fatG: 4.4,
      saturatedFatG: 0.8,
      carbsG: 5.2,
      sugarsG: 3.6,
      fibreG: null,
      proteinG: 79.1,
      sodiumMg: 192,
      saltG: null,
      sourceName: "Taj Agro product page",
      sourceUrl: "https://tajagro.com/our-products/protein-powders/whey-protein-powder/whey-protein-concentrate/",
      retrievedAt: "2026-08-18",
      note: "The same page gives conflicting protein-per-scoop claims, so the rating stays under review.",
    },
  },
  "Only What's Needed|Whey Protein Concentrate": {
    score: 4.0,
    scoreStatus: "stable-estimate",
    sourceStatus: "partial-brand-source",
    nutrition: {
      basis: "Per 34 g scoop",
      sourcePack: "Unflavoured 1 kg mix",
      energyKcal: null,
      fatG: null,
      saturatedFatG: null,
      carbsG: null,
      sugarsG: null,
      fibreG: null,
      proteinG: 26,
      sodiumMg: null,
      saltG: null,
      sourceName: "Only What's Needed product page",
      sourceUrl: "https://onlywhatsneeded.in/product/whey-unflavoured-1kg-mix",
      retrievedAt: "2026-08-18",
      note: "Only the disclosed protein-per-scoop value is stored; the full nutrition panel is still pending.",
    },
  },
};

const EXTERNAL_ASSESSMENTS = {
  "Naturaltein|Yeast Protein": [{
    provider: "Trustified",
    status: "Passed",
    batch: "NYPT260301",
    publishedAt: "2026-07-17",
    sourceUrl: "https://www.trustified.in/passandfail/naturalteinyesprotein",
    note: "Public lab report; no numeric KTF Score was inferred from this result.",
  }],
  "Cutler Nutrition|Total Iso Whey Isolate": [{
    provider: "Trustified",
    status: "Failed",
    batch: "CNTICC122",
    publishedAt: "2026-07-17",
    sourceUrl: "https://www.trustified.in/passandfail/cutlernutritionwhey",
    note: "Trustified reports glutamic acid and glycine spiking. This remains separate from the nutrition score.",
  }],
  "Nutrabay|Pea Protein Isolate": [{
    provider: "Trustified",
    status: "Passed",
    batch: "3SNBP1-003",
    publishedAt: "2026-06-16",
    sourceUrl: "https://www.trustified.in/passandfail/nutrabaypeaprotein",
    note: "Public lab report; no numeric KTF Score was inferred from this result.",
  }],
  "Only What's Needed|Whey Protein Concentrate": [{
    provider: "Trustified",
    status: "Passed",
    batch: "OWP25013",
    publishedAt: "2026-04-26",
    sourceUrl: "https://www.trustified.in/passandfail/ownwheyprotein",
    note: "Public lab report; the batch result is shown independently from the provisional KTF Score.",
  }],
};

function slugify(value) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function scoreLabel(score) {
  if (score >= 4.3) return "Excellent choice";
  if (score >= 3.5) return "Better choice";
  if (score >= 2.7) return "Consider the label";
  if (score >= 1.9) return "Occasional choice";
  return "Limit often";
}

const products = [];
categoryConfigs.forEach((category, categoryIndex) => {
  category.items.forEach((item, itemIndex) => {
    packFormats.forEach((pack, packIndex) => {
      const key = item[0] + "|" + item[1];
      const sourceRecord = PRODUCT_DATA[key] || null;
      const movement = (((itemIndex * 7 + categoryIndex * 5) % 11) - 5) * 0.08;
      const score = sourceRecord ? sourceRecord.score : Math.round(clamp(category.baseScore + movement, 1, 5) * 10) / 10;
      const seed = categoryIndex * 50 + itemIndex * 5 + packIndex;
      const componentBase = Math.round(score * 20);
      products.push({
        id: seed + 1,
        slug: slugify(item[0] + "-" + item[1] + "-" + pack[0]),
        brand: item[0],
        name: item[1],
        pack: pack[0],
        sizeClass: pack[1],
        category: category.name,
        categoryShort: category.short,
        categoryIndex,
        color: category.color,
        score,
        label: scoreLabel(score),
        scoreStatus: sourceRecord?.scoreStatus || "stable-estimate",
        sourceStatus: sourceRecord?.sourceStatus || "label-pending",
        barcode: sourceRecord?.barcode || null,
        nutrition: sourceRecord?.nutrition || null,
        externalAssessments: EXTERNAL_ASSESSMENTS[key] || [],
        concerns: category.concerns,
        positives: category.positives,
        components: {
          "Nutrients to limit": clamp(componentBase - 8 + (seed % 17), 8, 96),
          "Positive nutrients": clamp(componentBase - 12 + (seed % 13), 5, 96),
          "Ingredient quality": clamp(componentBase - 6 + (seed % 11), 7, 96),
          "Category context": clamp(componentBase + (seed % 9), 12, 98),
        },
      });
    });
  });
});

const catalogueJson = JSON.stringify(products).replace(/</g, "\\u003c");

const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#0b2821">
    <meta name="description" content="Know The Food makes packaged-food choices clearer with explainable KTF Scores, source-linked nutrition and better alternatives.">
    <meta name="codex-preview" content="development">
    <meta property="og:title" content="Know The Food — Know what is behind the label">
    <meta property="og:description" content="Search 1,000 packaged foods in India and understand their Know The Food Score.">
    <meta property="og:type" content="website">
    <title>Know The Food — KTF Scores for packaged food</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
    <style>
      :root {
        --paper: #f6f7f3;
        --surface: #fffefa;
        --ink: #0c1916;
        --muted: #5e6c67;
        --line: #d8e0da;
        --teal: #0c725f;
        --teal-dark: #064d41;
        --lime: #dceaa4;
        --red: #c74949;
        --amber: #cf9426;
        --green: #2d8063;
        --shadow: 0 28px 80px rgba(17, 35, 30, .12), 0 2px 8px rgba(17, 35, 30, .04);
        --radius: 24px;
      }
      * { box-sizing: border-box; }
      html { max-width: 100%; scroll-behavior: smooth; overflow-x: clip; }
      body {
        max-width: 100%;
        margin: 0;
        color: var(--ink);
        background: linear-gradient(180deg, #f8f9f5 0%, var(--paper) 42%, #f2f4ef 100%);
        font-family: "Manrope", "Avenir Next", Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        font-optical-sizing: auto;
        -webkit-font-smoothing: antialiased;
        overflow-x: clip;
      }
      button, input, select, textarea { font: inherit; }
      button, a { -webkit-tap-highlight-color: transparent; }
      button { color: inherit; }
      a { color: inherit; text-decoration: none; }
      :focus-visible { outline: 3px solid rgba(18, 107, 93, .28); outline-offset: 3px; }
      .shell { width: calc(100% - 48px); max-width: 1180px; min-width: 0; margin-left: auto; margin-right: auto; }
      .preview-bar {
        padding: 9px 20px;
        color: #f6fff9;
        background: #123a32;
        font-size: 12px;
        line-height: 1.4;
        text-align: center;
        letter-spacing: .01em;
      }
      .preview-bar strong { color: var(--lime); }
      header {
        position: sticky;
        top: 0;
        z-index: 30;
        border-bottom: 1px solid rgba(205, 216, 208, .76);
        background: rgba(248, 249, 245, .86);
        backdrop-filter: blur(20px) saturate(140%);
      }
      .nav { height: 74px; display: flex; align-items: center; justify-content: space-between; gap: 28px; }
      .brand { display: inline-flex; align-items: center; gap: 11px; font-weight: 800; letter-spacing: -.035em; font-size: 20px; }
      .mark { display: flex; align-items: end; gap: 2px; width: 24px; height: 24px; }
      .mark i { display: block; width: 4px; border-radius: 8px; background: var(--teal); }
      .mark i:nth-child(1) { height: 8px; opacity: .36; }
      .mark i:nth-child(2) { height: 11px; opacity: .52; }
      .mark i:nth-child(3) { height: 15px; opacity: .68; }
      .mark i:nth-child(4) { height: 19px; opacity: .84; }
      .mark i:nth-child(5) { height: 23px; }
      .nav-links { display: flex; align-items: center; gap: 26px; font-size: 14px; font-weight: 630; color: #3f4b47; }
      .nav-links a:hover { color: var(--teal); }
      .nav-search {
        border: 1px solid var(--line);
        background: rgba(255,255,255,.82);
        border-radius: 999px;
        padding: 9px 14px;
        cursor: pointer;
        font-size: 13px;
        color: var(--muted);
      }
      .nav-search span { margin-left: 10px; padding: 2px 7px; border: 1px solid var(--line); border-radius: 6px; color: #87918d; }
      .hero { position: relative; padding: 92px 0 84px; overflow: hidden; background: radial-gradient(circle at 78% 38%, rgba(189, 216, 196, .43), transparent 29%), linear-gradient(135deg, rgba(255,255,255,.34), transparent 56%); }
      .hero::after { content: ""; position: absolute; inset: auto 0 0; height: 1px; background: linear-gradient(90deg, transparent, #d6dfd8 22%, #d6dfd8 78%, transparent); }
      .hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(360px, .92fr); gap: 84px; align-items: center; }
      .hero-grid > *, .browse .section-head > * { min-width: 0; }
      .eyebrow { margin: 0 0 23px; color: var(--teal); font-size: 12px; font-weight: 800; letter-spacing: .17em; text-transform: uppercase; }
      h1 { margin: 0; max-width: 700px; font-size: clamp(56px, 5.5vw, 78px); line-height: 1.04; letter-spacing: -.032em; word-spacing: .065em; font-weight: 700; text-wrap: balance; }
      h1 .title-line { display: block; }
      h1 em { color: var(--teal); font-style: normal; }
      .hero-copy { margin: 28px 0 34px; max-width: 610px; color: #50605a; font-size: 17px; line-height: 1.7; }
      .search-wrap { position: relative; max-width: 690px; }
      .search-box {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 9px 9px 9px 20px;
        border: 1px solid #c9d5cd;
        border-radius: 18px;
        background: var(--surface);
        box-shadow: 0 18px 50px rgba(18, 62, 51, .095), 0 1px 2px rgba(18, 62, 51, .05);
      }
      .search-symbol { font-size: 25px; transform: rotate(-15deg); color: var(--teal); }
      .search-box input { min-width: 0; flex: 1; border: 0; outline: 0; padding: 13px 2px; background: transparent; font-size: 16px; color: var(--ink); }
      .search-box input::placeholder { color: #8c9692; }
      .search-submit { border: 0; border-radius: 12px; background: var(--teal); color: #fff; padding: 14px 20px; font-weight: 750; cursor: pointer; box-shadow: inset 0 1px 0 rgba(255,255,255,.18); }
      .search-submit:hover { background: var(--teal-dark); }
      .suggestions {
        position: absolute;
        z-index: 40;
        top: calc(100% + 10px);
        left: 0;
        right: 0;
        display: none;
        padding: 9px;
        border: 1px solid var(--line);
        border-radius: 18px;
        background: #fff;
        box-shadow: var(--shadow);
      }
      .suggestions.open { display: block; }
      .suggestion { width: 100%; display: grid; grid-template-columns: 42px 1fr auto; align-items: center; gap: 12px; border: 0; background: transparent; padding: 10px; border-radius: 12px; text-align: left; cursor: pointer; }
      .suggestion:hover, .suggestion.active { background: #f2f6f2; }
      .mini-pack { display: grid; place-items: center; height: 42px; border-radius: 10px; color: #fff; font-size: 11px; font-weight: 800; }
      .suggestion strong { display: block; font-size: 14px; }
      .suggestion small { display: block; margin-top: 3px; color: var(--muted); }
      .suggestion-score { min-width: 46px; font-weight: 800; color: var(--teal); }
      .quick-searches { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 17px; color: var(--muted); font-size: 13px; }
      .quick-searches button { border: 0; background: transparent; color: var(--teal); padding: 3px; font-weight: 720; cursor: pointer; }
      .hero-stats { display: flex; gap: 28px; margin-top: 35px; }
      .hero-stats div { padding-right: 28px; border-right: 1px solid var(--line); }
      .hero-stats div:last-child { border-right: 0; }
      .hero-stats strong { display: block; font-size: 21px; letter-spacing: -.04em; }
      .hero-stats span { color: var(--muted); font-size: 12px; }
      .spotlight-wrap { position: relative; }
      .spotlight-wrap::before { content: ""; position: absolute; width: 450px; height: 450px; left: 50%; top: 50%; transform: translate(-50%,-50%); border: 1px solid rgba(12,114,95,.08); border-radius: 50%; background: radial-gradient(circle at 38% 32%, #e7f1e3, #d8e8d6 68%, #cfe0ce); box-shadow: inset 0 0 80px rgba(255,255,255,.48); }
      .spotlight {
        position: relative;
        z-index: 1;
        width: min(100%, 420px);
        margin: auto;
        padding: 26px;
        border: 1px solid rgba(255,255,255,.96);
        border-radius: 30px;
        background: rgba(255,255,252,.94);
        box-shadow: var(--shadow);
        transform: rotate(2deg);
        cursor: pointer;
        transition: transform .25s ease;
      }
      .spotlight:hover { transform: rotate(0deg) translateY(-4px); }
      .spotlight-top { display: flex; justify-content: space-between; gap: 18px; align-items: flex-start; }
      .product-pack { width: 105px; height: 134px; display: flex; flex-direction: column; justify-content: space-between; padding: 15px; border-radius: 16px; color: #fff; box-shadow: inset 0 0 0 1px rgba(255,255,255,.25), 0 14px 28px rgba(58,37,25,.16); }
      .product-pack span { font-size: 10px; opacity: .78; text-transform: uppercase; letter-spacing: .08em; }
      .product-pack strong { font-size: 17px; line-height: 1; letter-spacing: -.04em; }
      .score-orb { width: 122px; height: 122px; display: grid; place-items: center; border: 9px solid #f0c766; border-radius: 50%; background: #fffdf7; }
      .score-orb strong { display: block; font-size: 42px; line-height: .8; letter-spacing: -.07em; text-align: center; }
      .score-orb small { color: var(--muted); font-size: 11px; }
      .spotlight h2 { margin: 24px 0 4px; font-size: 25px; letter-spacing: -.045em; }
      .spotlight .brandline { color: var(--muted); font-size: 13px; }
      .score-label { display: inline-flex; margin: 16px 0; padding: 7px 10px; border-radius: 999px; color: #7a5411; background: #fff1cf; font-size: 12px; font-weight: 760; }
      .driver-list { display: grid; gap: 9px; margin-top: 5px; }
      .driver { display: flex; justify-content: space-between; gap: 10px; padding-top: 9px; border-top: 1px solid #edf0ed; font-size: 12px; color: #59645f; }
      .driver b { color: #9b493e; font-weight: 700; }
      .spotlight-link { display: flex; justify-content: space-between; align-items: center; margin-top: 19px; color: var(--teal); font-weight: 760; font-size: 13px; }
      .shell.trust-strip { position: relative; z-index: 4; margin: -25px auto 58px; }
      .trust-card { display: grid; grid-template-columns: 1.1fr repeat(3, 1fr); align-items: center; gap: 12px; padding: 20px 25px; border: 1px solid rgba(205,216,208,.92); border-radius: 18px; background: rgba(255,255,252,.94); box-shadow: 0 18px 50px rgba(20,53,44,.075), 0 1px 2px rgba(20,53,44,.04); }
      .trust-card > strong { font-size: 13px; color: var(--teal); }
      .trust-point { display: flex; gap: 9px; align-items: center; font-size: 12px; color: #59645f; }
      .check { width: 19px; height: 19px; display: grid; place-items: center; border-radius: 50%; color: #fff; background: var(--teal); font-size: 11px; font-weight: 800; }
      section { scroll-margin-top: 100px; }
      .section-head { min-width: 0; display: flex; justify-content: space-between; gap: 48px; align-items: flex-start; margin-bottom: 32px; }
      .section-head h2 { margin: 0; font-size: clamp(34px, 4vw, 50px); line-height: 1.05; letter-spacing: -.045em; font-weight: 750; }
      .section-head p { margin: 0; max-width: 500px; color: var(--muted); line-height: 1.6; font-size: 14px; }
      .browse { width: 100%; max-width: 100%; padding: 76px 0 110px; border-top: 1px solid rgba(207,217,210,.78); border-bottom: 1px solid rgba(207,217,210,.78); background: linear-gradient(180deg, #eef2ec 0%, #f2f4ef 100%); overflow: hidden; }
      .browse .shell { min-width: 0; }
      .category-row { width: 100%; max-width: 100%; min-width: 0; display: flex; gap: 9px; overflow-x: auto; overscroll-behavior-inline: contain; padding: 3px 3px 14px; scrollbar-width: none; }
      .category-row::-webkit-scrollbar { display: none; }
      .category-chip { flex: 0 0 auto; border: 1px solid #d4ddd6; border-radius: 999px; background: rgba(255,255,252,.76); padding: 10px 14px; color: #4e5c57; font-size: 12px; font-weight: 700; cursor: pointer; }
      .category-chip:hover { border-color: #a9bab1; }
      .category-chip.active { border-color: var(--ink); color: #fff; background: var(--ink); }
      .results-meta { display: flex; justify-content: space-between; align-items: center; margin: 18px 0; font-size: 13px; color: var(--muted); }
      .clear-search { display: none; border: 0; background: transparent; color: var(--teal); font-weight: 750; cursor: pointer; }
      .clear-search.visible { display: inline; }
      .product-grid { width: 100%; max-width: 100%; min-width: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
      .product-card { position: relative; min-width: 0; display: flex; flex-direction: column; min-height: 330px; padding: 19px; border: 1px solid #d7dfd9; border-radius: 22px; background: rgba(255,255,252,.96); box-shadow: 0 10px 28px rgba(24,53,45,.045), 0 1px 2px rgba(24,53,45,.04); transition: transform .2s ease, box-shadow .2s ease, border-color .2s ease; }
      .product-card:hover { transform: translateY(-4px); border-color: #bfcfc5; box-shadow: 0 22px 50px rgba(19, 57, 47, .1), 0 2px 6px rgba(19,57,47,.04); }
      .card-top { display: flex; justify-content: space-between; gap: 13px; }
      .card-pack { width: 78px; height: 100px; display: flex; flex-direction: column; justify-content: space-between; padding: 11px; border-radius: 13px; color: #fff; box-shadow: inset 0 0 0 1px rgba(255,255,255,.24); }
      .card-pack span { font-size: 8px; letter-spacing: .08em; text-transform: uppercase; opacity: .8; }
      .card-pack strong { font-size: 13px; line-height: 1; letter-spacing: -.04em; overflow-wrap: anywhere; }
      .score-tile { width: 68px; height: 68px; display: grid; place-items: center; border: 1px solid #e5ebe6; border-radius: 18px; background: #f2f5f1; }
      .score-tile strong { display: block; text-align: center; font-size: 26px; line-height: .9; letter-spacing: -.06em; }
      .score-tile small { color: var(--muted); font-size: 9px; }
      .product-card h3 { margin: 18px 0 4px; min-height: 44px; font-size: 17px; line-height: 1.25; letter-spacing: -.025em; }
      .product-card .meta { color: var(--muted); font-size: 12px; }
      .card-rating { margin: 15px 0 12px; color: var(--teal); font-size: 12px; font-weight: 780; }
      .data-badge { display: inline-flex; align-items: center; width: fit-content; margin-top: 10px; padding: 5px 8px; border: 1px solid #bfd4ca; border-radius: 999px; color: var(--teal); background: #eff7f2; font-size: 10px; font-weight: 780; }
      .data-badge.pending { border-color: #dfd4bf; color: #80652b; background: #faf6ed; }
      .data-badge.review { border-color: #e8c5bd; color: #9b493e; background: #fff3f0; }
      .card-actions { display: flex; gap: 8px; margin-top: auto; }
      .view-btn, .compare-btn { border-radius: 11px; padding: 10px 12px; cursor: pointer; font-size: 12px; font-weight: 740; }
      .view-btn { flex: 1; border: 1px solid var(--ink); color: #fff; background: var(--ink); }
      .compare-btn { width: 42px; border: 1px solid var(--line); background: transparent; font-size: 17px; }
      .compare-btn.selected { border-color: var(--teal); color: #fff; background: var(--teal); }
      .load-more { display: block; margin: 32px auto 0; border: 1px solid var(--ink); border-radius: 999px; background: transparent; padding: 12px 21px; font-weight: 740; cursor: pointer; }
      .empty { display: none; padding: 70px 20px; border: 1px dashed #bbc7c0; border-radius: 22px; text-align: center; color: var(--muted); }
      .empty h3 { margin: 0 0 8px; color: var(--ink); font-size: 22px; }
      .method { padding: 104px 0; color: #f5fbf8; background: radial-gradient(circle at 85% 15%, rgba(89,134,117,.2), transparent 26%), #0d2b25; }
      .method .section-head p { color: #b7c9c2; }
      .method-grid { display: grid; grid-template-columns: 1.1fr repeat(2, 1fr); gap: 14px; }
      .method-card { min-height: 250px; padding: 29px; border: 1px solid rgba(255,255,255,.13); border-radius: 24px; background: rgba(255,255,255,.052); box-shadow: inset 0 1px 0 rgba(255,255,255,.025); }
      .method-card.primary { background: var(--lime); color: #17352e; }
      .method-card .number { font-size: 12px; letter-spacing: .12em; font-weight: 800; opacity: .72; }
      .method-card h3 { margin: 60px 0 13px; font-size: 24px; letter-spacing: -.04em; }
      .method-card p { margin: 0; color: #b8cac3; font-size: 14px; line-height: 1.65; }
      .method-card.primary p { color: #405e56; }
      .model-note { display: flex; align-items: flex-start; gap: 13px; margin-top: 20px; padding: 18px 20px; border: 1px solid rgba(255,255,255,.12); border-radius: 16px; color: #bad0c8; font-size: 13px; line-height: 1.55; }
      .model-note strong { color: var(--lime); }
      .independence { padding: 95px 0; }
      .independence-card { display: grid; grid-template-columns: .8fr 1.2fr; gap: 60px; align-items: center; padding: 54px; border: 1px solid #d0ddce; border-radius: 30px; background: linear-gradient(135deg, #e5efdf, #dce9da); box-shadow: 0 24px 70px rgba(20,53,44,.07); }
      .independence-seal { width: 210px; height: 210px; display: grid; place-items: center; margin: auto; border: 1px solid rgba(18,107,93,.25); border-radius: 50%; text-align: center; color: var(--teal); }
      .independence-seal strong { display: block; font-size: 54px; letter-spacing: -.08em; }
      .independence-seal span { display: block; max-width: 110px; margin: 4px auto 0; font-size: 11px; line-height: 1.4; text-transform: uppercase; letter-spacing: .08em; }
      .independence h2 { margin: 0 0 18px; font-size: clamp(35px, 5vw, 58px); line-height: 1; letter-spacing: -.06em; }
      .independence p { color: #4d5e57; line-height: 1.65; }
      .principles { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 25px; }
      .principle { padding: 14px; border-top: 1px solid rgba(18,107,93,.25); font-size: 13px; font-weight: 700; }
      footer { padding: 46px 0 30px; color: #c4d1cc; background: #0d221e; }
      .footer-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 50px; }
      .footer-brand { color: #fff; }
      .footer-copy { max-width: 450px; margin: 15px 0 0; color: #91a39d; font-size: 13px; line-height: 1.65; }
      .footer-col strong { display: block; margin-bottom: 15px; color: #fff; font-size: 12px; text-transform: uppercase; letter-spacing: .1em; }
      .footer-col a { display: block; margin: 9px 0; color: #a9bbb5; font-size: 13px; }
      .footer-base { display: flex; justify-content: space-between; gap: 20px; margin-top: 50px; padding-top: 20px; border-top: 1px solid rgba(255,255,255,.1); color: #83958f; font-size: 11px; }
      dialog { width: min(920px, calc(100% - 24px)); max-height: calc(100vh - 24px); padding: 0; border: 0; border-radius: 28px; color: var(--ink); background: #f8faf7; box-shadow: 0 40px 120px rgba(0,0,0,.28); overflow: hidden; }
      dialog::backdrop { background: rgba(7, 20, 17, .62); backdrop-filter: blur(5px); }
      .dialog-scroll { max-height: calc(100vh - 24px); overflow-y: auto; }
      .dialog-close { position: sticky; float: right; top: 18px; z-index: 3; margin: 18px 18px -54px 0; width: 38px; height: 38px; border: 1px solid rgba(0,0,0,.08); border-radius: 50%; background: rgba(255,255,255,.92); cursor: pointer; font-size: 21px; }
      .product-hero { display: grid; grid-template-columns: 260px 1fr; gap: 42px; padding: 48px; background: #e6eee2; }
      .large-pack { width: 190px; height: 250px; display: flex; flex-direction: column; justify-content: space-between; padding: 24px; border-radius: 25px; color: #fff; box-shadow: inset 0 0 0 1px rgba(255,255,255,.25), 0 25px 45px rgba(54,43,30,.18); }
      .large-pack span { font-size: 12px; text-transform: uppercase; letter-spacing: .1em; opacity: .78; }
      .large-pack strong { font-size: 28px; line-height: 1; letter-spacing: -.055em; overflow-wrap: anywhere; }
      .detail-kicker { color: var(--teal); font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .11em; }
      .product-hero h2 { margin: 11px 0 6px; font-size: 40px; line-height: 1; letter-spacing: -.055em; }
      .product-sub { color: var(--muted); font-size: 14px; }
      .detail-score { display: flex; gap: 18px; align-items: center; margin-top: 28px; }
      .detail-score-number { font-size: 64px; line-height: .8; font-weight: 780; letter-spacing: -.075em; }
      .detail-score-meta strong { display: block; font-size: 16px; }
      .detail-score-meta span { display: block; margin-top: 4px; color: var(--muted); font-size: 12px; }
      .segments { display: flex; gap: 4px; margin-top: 18px; max-width: 350px; }
      .segments i { height: 8px; flex: 1; border-radius: 999px; background: #cbd5ce; }
      .segments i.on:nth-child(1) { background: #c74848; }
      .segments i.on:nth-child(2) { background: #d87d38; }
      .segments i.on:nth-child(3) { background: #d5a52c; }
      .segments i.on:nth-child(4) { background: #7aa858; }
      .segments i.on:nth-child(5) { background: #2e8063; }
      .detail-actions { display: flex; gap: 10px; margin-top: 24px; }
      .primary-btn, .secondary-btn { border-radius: 13px; padding: 12px 16px; font-size: 13px; font-weight: 760; cursor: pointer; }
      .primary-btn { border: 1px solid var(--ink); color: #fff; background: var(--ink); }
      .secondary-btn { border: 1px solid #bdcbc3; background: rgba(255,255,255,.6); }
      .detail-body { padding: 40px 48px 50px; }
      .detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 34px; }
      .detail-block h3 { margin: 0 0 17px; font-size: 18px; letter-spacing: -.03em; }
      .factor { display: flex; gap: 10px; align-items: center; margin: 10px 0; padding: 11px 13px; border: 1px solid var(--line); border-radius: 12px; background: #fff; font-size: 13px; }
      .factor-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--red); }
      .factor.positive .factor-dot { background: var(--green); }
      .bar-row { margin: 13px 0; }
      .bar-label { display: flex; justify-content: space-between; margin-bottom: 7px; color: #55615c; font-size: 12px; }
      .bar { height: 7px; border-radius: 999px; background: #e4e9e5; overflow: hidden; }
      .bar i { display: block; height: 100%; border-radius: 999px; background: var(--teal); }
      .source-box { margin-top: 32px; padding: 18px; border: 1px solid var(--line); border-radius: 15px; background: #fff; }
      .source-box strong { display: block; margin-bottom: 7px; font-size: 13px; }
      .source-box p { margin: 0; color: var(--muted); font-size: 12px; line-height: 1.55; }
      .source-box a { color: var(--teal); font-weight: 760; text-decoration: underline; text-underline-offset: 2px; }
      .nutrition-panel { margin-top: 32px; padding: 22px; border: 1px solid var(--line); border-radius: 18px; background: #fff; }
      .nutrition-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 18px; margin-bottom: 17px; }
      .nutrition-head h3 { margin: 0; font-size: 18px; }
      .nutrition-head p { margin: 5px 0 0; color: var(--muted); font-size: 11px; }
      .nutrition-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; border: 1px solid var(--line); border-radius: 13px; overflow: hidden; background: var(--line); }
      .nutrition-cell { min-width: 0; padding: 13px; background: #f8faf7; }
      .nutrition-cell strong { display: block; font-size: 17px; letter-spacing: -.03em; }
      .nutrition-cell span { display: block; margin-top: 4px; color: var(--muted); font-size: 10px; }
      .external-checks { margin-top: 25px; }
      .external-checks h3 { margin: 0 0 12px; font-size: 17px; }
      .external-check { display: grid; grid-template-columns: 1fr auto; gap: 16px; align-items: center; margin-top: 9px; padding: 15px 17px; border: 1px solid var(--line); border-radius: 14px; background: #fff; }
      .external-check strong { display: block; font-size: 13px; }
      .external-check small { display: block; margin-top: 4px; color: var(--muted); line-height: 1.45; }
      .external-check a { color: var(--teal); font-size: 11px; font-weight: 760; text-decoration: underline; }
      .lab-status { display: inline-flex; padding: 6px 9px; border-radius: 999px; color: #1f654e; background: #e8f5ee; font-size: 10px; font-weight: 820; text-transform: uppercase; letter-spacing: .04em; }
      .lab-status.failed { color: #99463d; background: #fff0ed; }
      .alternatives { margin-top: 35px; }
      .alternatives h3 { margin: 0 0 15px; }
      .alt-row { display: grid; grid-template-columns: 44px 1fr auto; gap: 12px; align-items: center; padding: 12px 0; border-top: 1px solid var(--line); cursor: pointer; }
      .alt-row:first-of-type { border-top: 0; }
      .alt-row strong { font-size: 13px; }
      .alt-row small { display: block; margin-top: 3px; color: var(--muted); }
      .alt-score { color: var(--teal); font-weight: 800; }
      .report-link { display: inline-block; margin-top: 22px; border: 0; background: transparent; color: var(--teal); font-size: 12px; font-weight: 740; text-decoration: underline; cursor: pointer; }
      .compare-tray { position: fixed; z-index: 45; left: 50%; bottom: 18px; width: min(660px, calc(100% - 24px)); transform: translate(-50%, 140%); display: flex; align-items: center; justify-content: space-between; gap: 15px; padding: 13px 14px 13px 18px; border: 1px solid rgba(255,255,255,.18); border-radius: 18px; color: #fff; background: #102b25; box-shadow: 0 20px 55px rgba(0,0,0,.25); transition: transform .25s ease; }
      .compare-tray.open { transform: translate(-50%, 0); }
      .compare-copy strong { display: block; font-size: 13px; }
      .compare-copy span { color: #9db0aa; font-size: 11px; }
      .tray-actions { display: flex; gap: 8px; }
      .tray-actions button { border: 0; border-radius: 11px; padding: 10px 13px; cursor: pointer; font-size: 12px; font-weight: 760; }
      .tray-clear { color: #b8c8c3; background: transparent; }
      .tray-go { color: #18342d; background: var(--lime); }
      .compare-dialog { width: min(1040px, calc(100% - 24px)); }
      .compare-inner { padding: 45px; }
      .compare-inner h2 { margin: 0; font-size: 38px; letter-spacing: -.055em; }
      .compare-inner > p { margin: 9px 0 28px; color: var(--muted); font-size: 13px; }
      .compare-table { display: grid; gap: 1px; border: 1px solid var(--line); border-radius: 18px; overflow: hidden; background: var(--line); }
      .compare-row { display: grid; grid-template-columns: 160px repeat(3, 1fr); gap: 1px; background: var(--line); }
      .compare-cell { min-width: 0; padding: 17px; background: #fff; font-size: 12px; }
      .compare-label { color: var(--muted); background: #f0f4f0; font-weight: 700; }
      .compare-product strong { display: block; margin-bottom: 4px; font-size: 14px; }
      .compare-product small { color: var(--muted); }
      .big-comparison-score { font-size: 35px; font-weight: 800; letter-spacing: -.06em; color: var(--teal); }
      .form-dialog { width: min(520px, calc(100% - 24px)); }
      .form-inner { padding: 42px; }
      .form-inner h2 { margin: 0 0 8px; font-size: 30px; letter-spacing: -.05em; }
      .form-inner > p { margin: 0 0 25px; color: var(--muted); font-size: 13px; line-height: 1.6; }
      .field { margin: 17px 0; }
      .field label { display: block; margin-bottom: 7px; font-size: 12px; font-weight: 740; }
      .field select, .field textarea { width: 100%; border: 1px solid #cbd5ce; border-radius: 12px; background: #fff; padding: 12px; outline: 0; }
      .field textarea { min-height: 110px; resize: vertical; }
      .form-note { color: #7a8681; font-size: 11px; line-height: 1.5; }
      .form-submit { width: 100%; margin-top: 15px; border: 0; border-radius: 13px; padding: 13px; color: #fff; background: var(--teal); font-weight: 780; cursor: pointer; }
      .toast { position: fixed; z-index: 80; left: 50%; top: 100px; transform: translate(-50%,-30px); opacity: 0; pointer-events: none; padding: 12px 17px; border-radius: 999px; color: #fff; background: #102b25; box-shadow: 0 14px 40px rgba(0,0,0,.2); font-size: 12px; font-weight: 680; transition: .22s ease; }
      .toast.show { opacity: 1; transform: translate(-50%,0); }
      @media (max-width: 980px) {
        .hero-grid { grid-template-columns: 1fr; gap: 68px; }
        h1 { max-width: 760px; }
        .spotlight-wrap { max-width: 560px; }
        .trust-card { grid-template-columns: 1fr 1fr; }
        .product-grid { grid-template-columns: repeat(3, minmax(0,1fr)); }
        .method-grid { grid-template-columns: 1fr 1fr; }
        .method-card.primary { grid-column: 1 / -1; }
      }
      @media (max-width: 760px) {
        .shell { width: calc(100% - 28px); }
        .nav { height: 64px; }
        .nav-links a { display: none; }
        .hero { padding: 64px 0 70px; }
        h1 { max-width: 100%; font-size: clamp(47px, 13vw, 66px); line-height: 1.02; letter-spacing: -.04em; }
        h1 .title-line { display: inline; }
        .hero-copy { font-size: 16px; }
        .search-box { padding-left: 14px; }
        .search-submit { padding: 13px 15px; }
        .hero-stats { gap: 15px; }
        .hero-stats div { padding-right: 15px; }
        .spotlight-wrap::before { width: 330px; height: 330px; }
        .spotlight { max-width: 390px; padding: 21px; }
        .product-pack { width: 94px; height: 122px; }
        .score-orb { width: 105px; height: 105px; }
        .score-orb strong { font-size: 36px; }
        .shell.trust-strip { margin-top: -20px; margin-bottom: 42px; }
        .trust-card { grid-template-columns: 1fr; padding: 20px; }
        .section-head { display: block; }
        .section-head p { margin-top: 15px; }
        .product-grid { grid-template-columns: repeat(2, minmax(0,1fr)); gap: 10px; }
        .product-card { min-height: 310px; padding: 14px; }
        .card-pack { width: 68px; height: 88px; }
        .method-grid { grid-template-columns: 1fr; }
        .method-card.primary { grid-column: auto; }
        .method-card { min-height: 215px; }
        .independence-card { grid-template-columns: 1fr; padding: 32px 22px; gap: 35px; }
        .footer-grid { grid-template-columns: 1fr 1fr; }
        .footer-grid > div:first-child { grid-column: 1 / -1; }
        .product-hero { grid-template-columns: 120px 1fr; gap: 22px; padding: 45px 22px 28px; }
        .large-pack { width: 112px; height: 150px; padding: 15px; border-radius: 18px; }
        .large-pack strong { font-size: 18px; }
        .product-hero h2 { font-size: 29px; }
        .detail-score-number { font-size: 50px; }
        .detail-body { padding: 30px 22px 40px; }
        .detail-grid { grid-template-columns: 1fr; gap: 28px; }
        .nutrition-grid { grid-template-columns: repeat(2, 1fr); }
        .compare-inner { padding: 38px 18px 28px; }
        .compare-table { overflow-x: auto; }
        .compare-row { min-width: 770px; }
      }
      @media (max-width: 460px) {
        .preview-bar { padding-inline: 12px; font-size: 10px; }
        .brand { font-size: 18px; }
        .nav-search { padding-inline: 10px; }
        .nav-search span { display: none; }
        h1 { font-size: clamp(43px, 13vw, 52px); }
        .search-symbol { display: none; }
        .search-box input { font-size: 14px; }
        .hero-stats span { font-size: 10px; }
        .spotlight { transform: none; }
        .product-grid { grid-template-columns: 1fr; }
        .product-card { min-height: 260px; }
        .principles { grid-template-columns: 1fr; }
        .footer-base { display: block; }
        .footer-base span { display: block; margin-top: 8px; }
        .product-hero { grid-template-columns: 90px 1fr; gap: 17px; }
        .large-pack { width: 88px; height: 128px; padding: 12px; }
        .large-pack strong { font-size: 14px; }
        .detail-actions { flex-wrap: wrap; }
        .form-inner { padding: 36px 22px; }
      }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { scroll-behavior: auto !important; transition: none !important; }
      }

      /* Know The Food visual system */
      :root {
        --paper: #f4f2ec;
        --surface: #fffefa;
        --ink: #10231d;
        --muted: #66736d;
        --line: #d9ddd7;
        --teal: #0b7055;
        --teal-dark: #084d3c;
        --lime: #cfe8bc;
        --red: #be514a;
        --amber: #c9912e;
        --green: #24765a;
        --shadow: 0 24px 70px rgba(10, 35, 29, .13), 0 2px 8px rgba(10, 35, 29, .05);
      }
      body {
        background: var(--paper);
        font-family: "DM Sans", "Avenir Next", Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      .shell { width: calc(100% - 56px); max-width: 1240px; }
      .preview-bar {
        padding: 8px 18px;
        color: #d6e5df;
        background: #081c17;
        font-size: 11px;
      }
      .preview-bar strong { color: #fff; }
      header {
        border-bottom-color: rgba(20, 49, 40, .1);
        background: rgba(247, 245, 239, .91);
      }
      .nav { height: 76px; }
      .brand {
        gap: 13px;
        color: #10231d;
        font-size: 18px;
        font-weight: 700;
        letter-spacing: -.035em;
      }
      .brand-word { white-space: nowrap; }
      .brand-word span { color: var(--teal); }
      .mark {
        position: relative;
        display: inline-grid;
        place-items: center;
        flex: 0 0 auto;
        width: 30px;
        height: 30px;
        border: 2px solid currentColor;
        border-radius: 50%;
        color: var(--teal);
      }
      .mark::after {
        content: "";
        position: absolute;
        right: -5px;
        bottom: -4px;
        width: 10px;
        height: 2px;
        border-radius: 999px;
        background: currentColor;
        transform: rotate(47deg);
        transform-origin: center;
      }
      .mark i,
      .mark i:nth-child(n) {
        position: absolute;
        display: block;
        width: 11px;
        height: 7px;
        border-radius: 10px 2px 10px 2px;
        background: currentColor;
        opacity: 1;
        transform: rotate(-24deg);
      }
      .nav-links { gap: 30px; color: #45534e; font-size: 13px; }
      .nav-search {
        border-color: #cbd2cc;
        color: var(--ink);
        background: #fff;
        padding: 10px 15px;
        font-weight: 600;
      }
      .hero {
        padding: 86px 0 122px;
        color: #f8fbf9;
        background:
          radial-gradient(circle at 87% 12%, rgba(139, 187, 162, .20), transparent 30%),
          radial-gradient(circle at 12% 92%, rgba(177, 205, 155, .12), transparent 32%),
          #0b2821;
      }
      .hero::after {
        background: linear-gradient(90deg, transparent, rgba(255,255,255,.16) 25%, rgba(255,255,255,.16) 75%, transparent);
      }
      .hero-grid {
        grid-template-columns: minmax(0, 1.12fr) minmax(360px, .88fr);
        gap: 76px;
      }
      .eyebrow {
        margin-bottom: 21px;
        color: #b8d6c6;
        font-size: 11px;
        letter-spacing: .18em;
      }
      h1 {
        max-width: 760px;
        font-family: "DM Sans", "Avenir Next", Inter, ui-sans-serif, sans-serif;
        font-size: clamp(50px, 5vw, 70px);
        font-weight: 600;
        line-height: 1.02;
        letter-spacing: -.055em;
        word-spacing: normal;
      }
      h1 .title-line { display: inline; }
      h1 em {
        display: block;
        color: #d8edc9;
        font-style: normal;
        font-weight: 600;
      }
      .hero-copy {
        max-width: 660px;
        margin: 27px 0 33px;
        color: #c1d0ca;
        font-size: 17px;
        line-height: 1.65;
      }
      .search-wrap { max-width: 720px; }
      .search-box {
        min-height: 70px;
        padding: 8px 8px 8px 21px;
        border-color: rgba(255,255,255,.7);
        border-radius: 16px;
        background: #fff;
        box-shadow: 0 25px 60px rgba(0,0,0,.24);
      }
      .search-symbol {
        color: var(--teal);
        font-size: 23px;
      }
      .search-box input { padding: 13px 4px; font-size: 16px; }
      .search-submit {
        border-radius: 11px;
        padding: 16px 20px;
        background: #0b7055;
        box-shadow: none;
      }
      .quick-searches { color: #9fb4ac; }
      .quick-searches button { color: #d6eadf; font-weight: 600; }
      .hero-stats { margin-top: 36px; gap: 0; }
      .hero-stats div {
        min-width: 135px;
        padding: 0 24px;
        border-right-color: rgba(255,255,255,.16);
      }
      .hero-stats div:first-child { padding-left: 0; }
      .hero-stats strong { color: #fff; font-size: 22px; }
      .hero-stats span { color: #a9bbb4; }
      .spotlight-wrap::before {
        width: 430px;
        height: 430px;
        border-color: rgba(255,255,255,.1);
        background: radial-gradient(circle, rgba(255,255,255,.08), transparent 68%);
        box-shadow: none;
      }
      .spotlight-wrap::after {
        content: "KNOW YOUR FOOD";
        position: absolute;
        right: 3%;
        top: -28px;
        color: rgba(255,255,255,.24);
        font-size: 10px;
        font-weight: 700;
        letter-spacing: .22em;
      }
      .spotlight {
        width: min(100%, 410px);
        padding: 27px;
        border-color: rgba(255,255,255,.8);
        border-radius: 22px;
        color: var(--ink);
        background: #fffefa;
        box-shadow: 0 34px 80px rgba(0,0,0,.28);
        transform: none;
      }
      .spotlight:hover { transform: translateY(-5px); }
      .product-pack {
        width: 104px;
        height: 130px;
        border-radius: 13px;
        box-shadow: inset 0 0 0 1px rgba(255,255,255,.22), 0 14px 28px rgba(58,37,25,.14);
      }
      .score-orb {
        width: 124px;
        height: 124px;
        border: 0;
        border-radius: 18px;
        background: #edf3ee;
      }
      .score-orb strong { color: #13352c; font-size: 45px; }
      .score-orb small {
        display: block;
        margin-top: 7px;
        color: #65736d;
        font-size: 9px;
        font-weight: 700;
        letter-spacing: .12em;
        text-transform: uppercase;
      }
      .spotlight h2 { margin-top: 22px; }
      .score-label { color: #6f4b0d; background: #fbefd3; }
      .driver { border-top-color: #e7ebe7; }
      .shell.trust-strip { margin: -45px auto 58px; }
      .trust-card {
        grid-template-columns: 1.15fr repeat(3, 1fr);
        padding: 22px 28px;
        border-radius: 16px;
        background: #fffefa;
        box-shadow: 0 20px 55px rgba(13, 43, 34, .10);
      }
      .trust-card > strong { color: var(--ink); font-size: 14px; }
      .trust-point { align-items: flex-start; color: #51605a; }
      .trust-point b { display: block; color: var(--ink); font-size: 12px; }
      .trust-point small { display: block; margin-top: 2px; color: #7a8681; font-size: 10px; }
      .check { background: #0b7055; }
      .browse {
        padding: 84px 0 110px;
        border: 0;
        background: var(--paper);
      }
      .section-head { align-items: flex-end; margin-bottom: 34px; }
      .section-head h2 {
        max-width: 620px;
        font-family: "DM Sans", "Avenir Next", Inter, ui-sans-serif, sans-serif;
        font-size: clamp(40px, 4.2vw, 58px);
        font-weight: 600;
        letter-spacing: -.045em;
      }
      .section-head p { max-width: 460px; font-size: 14px; }
      .category-row { padding-bottom: 15px; }
      .category-chip {
        padding: 10px 15px;
        border-color: #d2d8d2;
        color: #4c5b55;
        background: rgba(255,255,255,.64);
        font-size: 11px;
        font-weight: 600;
      }
      .category-chip.active { border-color: #0e2a22; background: #0e2a22; }
      .results-meta { margin: 18px 0 20px; }
      .product-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
      .product-card {
        min-height: 320px;
        padding: 21px;
        border-color: #d8ddd8;
        border-radius: 18px;
        background: #fffefa;
        box-shadow: 0 5px 18px rgba(20, 48, 39, .035);
      }
      .product-card:hover {
        transform: translateY(-4px);
        border-color: #b9c8bf;
        box-shadow: 0 18px 45px rgba(19, 57, 47, .09);
      }
      .card-pack { width: 74px; height: 94px; border-radius: 11px; }
      .score-tile {
        width: 78px;
        height: 70px;
        border: 0;
        border-radius: 13px;
        background: #edf2ee;
      }
      .score-tile strong { color: #12362c; font-size: 28px; }
      .score-tile small {
        display: block;
        margin-top: 5px;
        font-size: 8px;
        font-weight: 700;
        letter-spacing: .1em;
        text-transform: uppercase;
      }
      .product-card h3 { margin-top: 20px; min-height: auto; font-size: 19px; }
      .card-rating { color: #315e50; }
      .view-btn { border-color: #14382e; background: #14382e; }
      .compare-btn { background: #fff; }
      .load-more { background: #fff; }
      .method {
        padding: 106px 0;
        background:
          radial-gradient(circle at 88% 8%, rgba(134, 178, 154, .16), transparent 26%),
          #0c2821;
      }
      .method .section-head h2 { color: #fff; }
      .method-grid { grid-template-columns: 1.15fr 1fr 1fr; gap: 14px; }
      .method-card {
        min-height: 270px;
        padding: 30px;
        border-color: rgba(255,255,255,.12);
        border-radius: 18px;
        background: rgba(255,255,255,.045);
      }
      .method-card.primary { color: #17352e; background: #d5e9c9; }
      .method-card h3 { margin-top: 72px; }
      .model-note { border-radius: 13px; }
      .independence { padding: 96px 0; background: #ebece6; }
      .independence-card {
        grid-template-columns: .72fr 1.28fr;
        padding: 58px;
        border-color: #d7ddd6;
        border-radius: 22px;
        background: #fffefa;
        box-shadow: 0 20px 65px rgba(17, 46, 37, .07);
      }
      .independence-seal {
        width: 205px;
        height: 205px;
        border: 1px solid #bdd2c5;
        background: #eef5ef;
      }
      .independence h2 {
        font-family: "DM Sans", "Avenir Next", Inter, ui-sans-serif, sans-serif;
        font-weight: 600;
      }
      footer { background: #081d18; }
      .footer-brand .mark { color: #cfe8bc; }
      dialog { border-radius: 22px; background: #f8f8f4; }
      .product-hero { background: #eaf0e9; }
      .detail-kicker { letter-spacing: .14em; }
      .big-comparison-score, .alt-score { color: var(--teal); }
      .toast { background: #0c2821; }

      @media (max-width: 980px) {
        .hero-grid { grid-template-columns: 1fr; gap: 70px; }
        .hero > .shell { max-width: 800px; }
        .spotlight-wrap { max-width: 520px; }
        .product-grid { grid-template-columns: repeat(2, minmax(0,1fr)); }
        .method-grid { grid-template-columns: 1fr 1fr; }
        .method-card.primary { grid-column: 1 / -1; }
      }
      @media (max-width: 760px) {
        .shell { width: calc(100% - 30px); }
        .nav { height: 66px; }
        .hero { padding: 64px 0 105px; }
        h1 { font-size: clamp(48px, 14vw, 64px); }
        h1 em { display: block; }
        .hero-copy { font-size: 16px; }
        .hero-stats div { min-width: 0; padding: 0 14px; }
        .trust-card { grid-template-columns: 1fr; }
        .section-head { display: block; }
        .product-grid { grid-template-columns: repeat(2, minmax(0,1fr)); }
        .method-grid { grid-template-columns: 1fr; }
        .method-card.primary { grid-column: auto; }
        .independence-card { grid-template-columns: 1fr; padding: 36px 24px; }
      }
      @media (max-width: 520px) {
        .preview-bar { font-size: 10px; }
        .brand { font-size: 16px; }
        .mark { width: 27px; height: 27px; }
        .nav-search { font-size: 0; width: 40px; height: 40px; padding: 0; }
        .nav-search::before { content: "⌕"; font-size: 19px; }
        .hero { padding-top: 54px; }
        h1 { font-size: clamp(44px, 13.5vw, 58px); }
        .search-box { min-height: 62px; padding-left: 14px; }
        .search-submit { padding: 14px 13px; font-size: 12px; }
        .hero-stats { justify-content: space-between; }
        .hero-stats div { padding-inline: 10px; }
        .hero-stats strong { font-size: 18px; }
        .spotlight { padding: 19px; }
        .product-pack { width: 88px; height: 112px; }
        .score-orb { width: 108px; height: 108px; }
        .product-grid { grid-template-columns: 1fr; }
        .product-card { min-height: 280px; }
      }
    </style>
  </head>
  <body>
    <div class="preview-bar"><strong>Independent prototype</strong> — source status is always visible and every KTF Score remains provisional.</div>
    <header>
      <div class="shell nav">
        <a class="brand" href="/" aria-label="Know The Food home">
          <span class="mark" aria-hidden="true"><i></i></span>
          <span class="brand-word"><span>Know</span> The Food</span>
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
          <a href="#browse">Explore</a>
          <a href="#methodology">The KTF Score</a>
          <a href="#independence">Our promise</a>
          <button class="nav-search" id="navSearch" type="button">Search products <span>/</span></button>
        </nav>
      </div>
    </header>

    <main>
      <section class="hero">
        <div class="shell hero-grid">
          <div>
            <p class="eyebrow">Independent food intelligence for India</p>
            <h1><span class="title-line">Know the food</span> <em class="title-line">behind the label.</em></h1>
            <p class="hero-copy">Search a packaged food, see its 1–5 Know The Food Score, inspect the evidence, and find a better alternative before it reaches your plate.</p>
            <div class="search-wrap">
              <form class="search-box" id="searchForm" role="search">
                <span class="search-symbol" aria-hidden="true">⌕</span>
                <input id="searchInput" type="search" autocomplete="off" placeholder="Search KitKat, Maggi, oats…" aria-label="Search 1,000 packaged food products" aria-controls="suggestions">
                <button class="search-submit" type="submit">Know this food</button>
              </form>
              <div class="suggestions" id="suggestions" role="listbox" aria-label="Product suggestions"></div>
            </div>
            <div class="quick-searches"><span>Popular:</span><button data-search="KitKat">KitKat</button><button data-search="Maggi">Maggi</button><button data-search="Parle-G">Parle-G</button><button data-search="Oats">Oats</button></div>
            <div class="hero-stats">
              <div><strong>1,000</strong><span>products</span></div>
              <div><strong>20</strong><span>food categories</span></div>
              <div><strong>1–5</strong><span>KTF Score</span></div>
            </div>
          </div>
          <div class="spotlight-wrap">
            <article class="spotlight" id="spotlight" tabindex="0" role="button" aria-label="Open KitKat KTF Score"></article>
          </div>
        </div>
      </section>

      <div class="shell trust-strip">
        <div class="trust-card">
          <strong>Read the KTF Score at a glance</strong>
          <div class="trust-point"><span class="check">1</span><span><b>Limit often</b><small>Score 1.0–1.9</small></span></div>
          <div class="trust-point"><span class="check">3</span><span><b>Compare carefully</b><small>Score 2.0–3.4</small></span></div>
          <div class="trust-point"><span class="check">5</span><span><b>Better choice</b><small>Score 3.5–5.0</small></span></div>
        </div>
      </div>

      <section class="browse" id="browse">
        <div class="shell">
          <div class="section-head">
            <h2>Find out what’s really inside.</h2>
            <p>Browse 1,000 representative products across everyday Indian aisles. Exact nutrition appears only when the source can be inspected.</p>
          </div>
          <div class="category-row" id="categoryRow" aria-label="Product categories"></div>
          <div class="results-meta"><span id="resultsCount">Showing popular products</span><button class="clear-search" id="clearSearch" type="button">Clear search</button></div>
          <div class="product-grid" id="productGrid"></div>
          <div class="empty" id="emptyState"><h3>No exact match yet.</h3><p>Try a brand, product family, or category such as “oats” or “biscuits”.</p></div>
          <button class="load-more" id="loadMore" type="button">Show more products</button>
        </div>
      </section>

      <section class="method" id="methodology">
        <div class="shell">
          <div class="section-head">
            <h2>One KTF Score.<br>Nothing hidden.</h2>
            <p>KTF means Know The Food. The score is designed to compress nutrition, ingredient quality and category context into one explainable 1–5 signal.</p>
          </div>
          <div class="method-grid">
            <article class="method-card primary"><span class="number">01 · STANDARDISE</span><h3>Read the same serving basis.</h3><p>Compare label data on a consistent per-100 g or per-100 ml basis, while keeping real serving context visible.</p></article>
            <article class="method-card"><span class="number">02 · WEIGH</span><h3>Balance risk and positive nutrients.</h3><p>Consider sugar, sodium and saturated fat alongside protein, fibre, whole-food content and category context.</p></article>
            <article class="method-card"><span class="number">03 · EXPLAIN</span><h3>Show exactly what moved the score.</h3><p>Every KTF Score exposes its strongest positives, concerns, data source, model version and last verification date.</p></article>
          </div>
          <div class="model-note"><span class="check">i</span><div><strong>Prototype methodology v0.3.</strong> Sourced records use fixed, versioned KTF Scores. Unsourced records use stable category estimates and are labelled as such. This is not medical advice.</div></div>
        </div>
      </section>

      <section class="independence" id="independence">
        <div class="shell independence-card">
          <div class="independence-seal"><div><strong>0</strong><span>brands can buy a better KTF Score</span></div></div>
          <div>
            <p class="eyebrow">Our independence promise</p>
            <h2>Trust needs a firewall.</h2>
            <p>Know The Food keeps scoring separate from commercial activity. Brands may correct source data, but they cannot negotiate a KTF Score or pay to appear healthier.</p>
            <div class="principles">
              <div class="principle">Public methodology</div>
              <div class="principle">Visible data provenance</div>
              <div class="principle">Versioned score changes</div>
              <div class="principle">Open correction process</div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <div class="shell">
        <div class="footer-grid">
          <div><div class="brand footer-brand"><span class="mark" aria-hidden="true"><i></i></span><span class="brand-word"><span>Know</span> The Food</span></div><p class="footer-copy">A consumer-first guide for clearer packaged-food decisions in India. Sources, uncertainty and independent lab checks stay visible.</p></div>
          <div class="footer-col"><strong>Product</strong><a href="#browse">Explore</a><a href="#methodology">Methodology</a><a href="#independence">Independence</a></div>
          <div class="footer-col"><strong>Prototype</strong><a href="#" id="footerSearch">Search catalogue</a><a href="#" id="footerCompare">Compare selected</a><a href="#" id="footerReport">Report an issue</a></div>
        </div>
        <div class="footer-base"><span>© 2026 Know The Food · Prototype v0.3</span><span>Not medical advice · Label verification pending</span></div>
      </div>
    </footer>

    <dialog id="productDialog" aria-label="Product KTF Score details">
      <div class="dialog-scroll">
        <button class="dialog-close" data-close="productDialog" type="button" aria-label="Close product details">×</button>
        <div id="productDetail"></div>
      </div>
    </dialog>

    <div class="compare-tray" id="compareTray">
      <div class="compare-copy"><strong id="compareCount">0 products selected</strong><span>Choose up to 3 products</span></div>
      <div class="tray-actions"><button class="tray-clear" id="trayClear" type="button">Clear</button><button class="tray-go" id="trayGo" type="button">Compare →</button></div>
    </div>

    <dialog class="compare-dialog" id="compareDialog" aria-label="Product comparison">
      <div class="dialog-scroll">
        <button class="dialog-close" data-close="compareDialog" type="button" aria-label="Close comparison">×</button>
        <div class="compare-inner" id="compareInner"></div>
      </div>
    </dialog>

    <dialog class="form-dialog" id="reportDialog" aria-label="Report product data issue">
      <button class="dialog-close" data-close="reportDialog" type="button" aria-label="Close report form">×</button>
      <form class="form-inner" id="reportForm">
        <h2>Report a label issue.</h2>
        <p id="reportProduct">Help us identify what needs review.</p>
        <div class="field"><label for="issueType">What is incorrect?</label><select id="issueType" required><option value="">Choose an issue</option><option>Product or pack identity</option><option>Nutrition information</option><option>Ingredients</option><option>Product discontinued</option><option>Other</option></select></div>
        <div class="field"><label for="issueNote">What should we know?</label><textarea id="issueNote" placeholder="Describe the correction or where you found it…"></textarea></div>
        <p class="form-note">On the hosted preview, this report is stored in the review database. The downloadable preview keeps a local fallback.</p>
        <button class="form-submit" type="submit">Submit for review</button>
      </form>
    </dialog>

    <div class="toast" id="toast" role="status" aria-live="polite"></div>

    <script>
      const PRODUCTS = ${catalogueJson};
      const CATEGORIES = ${JSON.stringify(categoryConfigs.map((c) => ({ name: c.name, short: c.short })))};
      const state = { query: "", category: "All", limit: 12, compare: [], currentProduct: null, suggestionIndex: -1 };

      const searchInput = document.getElementById("searchInput");
      const suggestions = document.getElementById("suggestions");
      const productGrid = document.getElementById("productGrid");
      const categoryRow = document.getElementById("categoryRow");
      const resultsCount = document.getElementById("resultsCount");
      const loadMore = document.getElementById("loadMore");
      const clearSearch = document.getElementById("clearSearch");
      const emptyState = document.getElementById("emptyState");
      const productDialog = document.getElementById("productDialog");
      const productDetail = document.getElementById("productDetail");
      const compareTray = document.getElementById("compareTray");
      const compareDialog = document.getElementById("compareDialog");
      const reportDialog = document.getElementById("reportDialog");

      function escapeHtml(value) {
        return String(value).replace(/[&<>'"]/g, function(char) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char];
        });
      }

      function scoreColor(score) {
        if (score >= 4) return "#2d8063";
        if (score >= 3) return "#7c9f52";
        if (score >= 2) return "#cf9426";
        return "#c74949";
      }

      function initials(product) {
        return product.name.split(/\\s+/).slice(0, 2).map(function(word) { return word.charAt(0); }).join("").toUpperCase();
      }

      function dataBadge(product) {
        if (product.scoreStatus === "source-conflict") return '<span class="data-badge review">Source conflict</span>';
        if (product.nutrition && product.scoreStatus === "fixed-sourced") return '<span class="data-badge">Label sourced</span>';
        if (product.nutrition) return '<span class="data-badge">Partial source</span>';
        return '<span class="data-badge pending">Stable estimate</span>';
      }

      function spotlightMarkup(product) {
        return '<div class="spotlight-top">' +
          '<div class="product-pack" style="background:' + product.color + '"><span>' + escapeHtml(product.brand) + '</span><strong>' + escapeHtml(product.name) + '</strong></div>' +
          '<div class="score-orb"><div><strong>' + product.score.toFixed(1) + '</strong><small>KTF Score · /5</small></div></div></div>' +
          '<h2>' + escapeHtml(product.name) + '</h2>' +
          '<div class="brandline">' + escapeHtml(product.brand + ' · ' + product.pack) + '</div>' + dataBadge(product) +
          '<div class="driver-list"><div class="driver"><span>' + escapeHtml(product.concerns[0]) + '</span><b>Watch</b></div>' +
          '<div class="driver"><span>' + escapeHtml(product.concerns[1]) + '</span><b>Watch</b></div>' +
          '<div class="driver"><span>Data</span><span>' + (product.nutrition ? 'Source linked' : 'Estimate') + '</span></div></div>' +
          '<div class="spotlight-link"><span>See evidence and alternatives</span><span>→</span></div>';
      }

      function findMatches(query) {
        const value = query.trim().toLowerCase();
        if (!value) return [];
        return PRODUCTS.filter(function(product) {
          return (product.brand + " " + product.name + " " + product.category + " " + product.pack).toLowerCase().includes(value);
        }).sort(function(a, b) {
          const aStart = (a.brand + " " + a.name).toLowerCase().startsWith(value) ? 0 : 1;
          const bStart = (b.brand + " " + b.name).toLowerCase().startsWith(value) ? 0 : 1;
          return aStart - bStart || b.score - a.score;
        });
      }

      function suggestionMarkup(product, index) {
        return '<button class="suggestion' + (index === state.suggestionIndex ? ' active' : '') + '" type="button" role="option" data-open="' + product.slug + '">' +
          '<span class="mini-pack" style="background:' + product.color + '">' + escapeHtml(initials(product)) + '</span>' +
          '<span><strong>' + escapeHtml(product.name) + '</strong><small>' + escapeHtml(product.brand + ' · ' + product.pack) + '</small></span>' +
          '<span class="suggestion-score">' + product.score.toFixed(1) + ' KTF</span></button>';
      }

      function renderSuggestions() {
        const matches = findMatches(searchInput.value).slice(0, 7);
        state.suggestionIndex = Math.min(state.suggestionIndex, matches.length - 1);
        if (!matches.length) { suggestions.classList.remove("open"); suggestions.innerHTML = ""; return; }
        suggestions.innerHTML = matches.map(suggestionMarkup).join("");
        suggestions.classList.add("open");
      }

      function cardMarkup(product) {
        const selected = state.compare.indexOf(product.slug) >= 0;
        return '<article class="product-card">' +
          '<div class="card-top"><div class="card-pack" style="background:' + product.color + '"><span>' + escapeHtml(product.brand) + '</span><strong>' + escapeHtml(initials(product)) + '</strong></div>' +
          '<div class="score-tile" style="box-shadow:inset 0 -4px 0 ' + scoreColor(product.score) + '"><div><strong>' + product.score.toFixed(1) + '</strong><small>KTF · /5</small></div></div></div>' +
          '<h3>' + escapeHtml(product.name) + '</h3><div class="meta">' + escapeHtml(product.brand + ' · ' + product.pack) + '</div>' +
          dataBadge(product) + '<div class="card-rating">' + escapeHtml(product.label) + '</div>' +
          '<div class="card-actions"><button class="view-btn" type="button" data-open="' + product.slug + '">See KTF Score</button>' +
          '<button class="compare-btn' + (selected ? ' selected' : '') + '" type="button" data-compare="' + product.slug + '" aria-label="' + (selected ? 'Remove from comparison' : 'Add to comparison') + '">' + (selected ? '✓' : '+') + '</button></div></article>';
      }

      function filteredProducts() {
        let list = PRODUCTS;
        if (state.category !== "All") list = list.filter(function(product) { return product.category === state.category; });
        if (state.query) list = list.filter(function(product) {
          return (product.brand + " " + product.name + " " + product.category + " " + product.pack).toLowerCase().includes(state.query.toLowerCase());
        });
        if (!state.query && state.category === "All") {
          const featuredNames = ["KitKat 4 Finger", "2-Minute Masala Noodles", "Parle-G Original", "Oats", "Masti Dahi", "Original Taste", "All Natural Peanut Butter", "Whole Wheat Atta", "Californian Almonds", "Corn Flakes Original", "Classic", "French Fries"];
          list = list.filter(function(product) { return product.pack === "Regular pack" && featuredNames.indexOf(product.name) >= 0; });
        }
        return list;
      }

      function renderProducts() {
        const list = filteredProducts();
        const shown = list.slice(0, state.limit);
        productGrid.innerHTML = shown.map(cardMarkup).join("");
        productGrid.style.display = shown.length ? "grid" : "none";
        emptyState.style.display = shown.length ? "none" : "block";
        loadMore.style.display = list.length > state.limit ? "block" : "none";
        if (state.query) resultsCount.textContent = list.length + ' result' + (list.length === 1 ? '' : 's') + ' for “' + state.query + '”';
        else if (state.category !== "All") resultsCount.textContent = list.length + ' products in ' + state.category;
        else resultsCount.textContent = "Popular products across 20 categories";
        clearSearch.classList.toggle("visible", Boolean(state.query || state.category !== "All"));
      }

      function renderCategories() {
        const items = [{name:"All", short:"All categories"}].concat(CATEGORIES);
        categoryRow.innerHTML = items.map(function(category) {
          return '<button class="category-chip' + (state.category === category.name ? ' active' : '') + '" type="button" data-category="' + escapeHtml(category.name) + '">' + escapeHtml(category.short) + '</button>';
        }).join("");
      }

      function segmentsMarkup(score) {
        let html = '<div class="segments" aria-label="KTF Score ' + score.toFixed(1) + ' out of 5">';
        for (let index = 1; index <= 5; index += 1) html += '<i class="' + (score >= index - .35 ? 'on' : '') + '"></i>';
        return html + '</div>';
      }

      function alternativesFor(product) {
        const candidates = PRODUCTS.filter(function(candidate) {
          return candidate.category === product.category && candidate.pack === "Regular pack" && candidate.slug !== product.slug && candidate.score >= product.score + 0.3;
        });
        candidates.sort(function(a,b) {
          const aSourced = a.nutrition && a.scoreStatus === "fixed-sourced" ? 1 : 0;
          const bSourced = b.nutrition && b.scoreStatus === "fixed-sourced" ? 1 : 0;
          return bSourced - aSourced || b.score - a.score;
        });
        return candidates.slice(0, 3);
      }

      function nutritionMarkup(product) {
        if (!product.nutrition) {
          return '<div class="nutrition-panel"><div class="nutrition-head"><div><h3>Nutrition data</h3><p>Exact pack values have not been sourced yet.</p></div><span class="data-badge pending">Label pending</span></div></div>';
        }
        const nutrition = product.nutrition;
        const metrics = [
          ["Energy", nutrition.energyKcal, "kcal"], ["Protein", nutrition.proteinG, "g"],
          ["Sugar", nutrition.sugarsG, "g"], ["Saturated fat", nutrition.saturatedFatG, "g"],
          ["Total fat", nutrition.fatG, "g"], ["Carbohydrate", nutrition.carbsG, "g"],
          ["Fibre", nutrition.fibreG, "g"], ["Sodium", nutrition.sodiumMg, "mg"], ["Salt", nutrition.saltG, "g"],
        ].filter(function(metric) { return metric[1] !== null && metric[1] !== undefined; });
        return '<div class="nutrition-panel"><div class="nutrition-head"><div><h3>Nutrition facts</h3><p>' + escapeHtml(nutrition.basis + ' · source pack: ' + nutrition.sourcePack) + '</p></div>' + dataBadge(product) + '</div>' +
          '<div class="nutrition-grid">' + metrics.map(function(metric) { return '<div class="nutrition-cell"><strong>' + escapeHtml(metric[1] + ' ' + metric[2]) + '</strong><span>' + escapeHtml(metric[0]) + '</span></div>'; }).join('') + '</div></div>';
      }

      function sourceMarkup(product) {
        if (!product.nutrition) {
          return '<div class="source-box"><strong>Source and verification</strong><p>No exact nutrition label is attached yet. This is a stable category estimate, not a verified product assessment.</p></div>';
        }
        const nutrition = product.nutrition;
        return '<div class="source-box"><strong>Source and verification</strong><p>' +
          '<a href="' + escapeHtml(nutrition.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(nutrition.sourceName) + '</a>' +
          ' · retrieved ' + escapeHtml(nutrition.retrievedAt) + '. ' + escapeHtml(nutrition.note) + '</p></div>';
      }

      function externalMarkup(product) {
        if (!product.externalAssessments || !product.externalAssessments.length) return '';
        return '<div class="external-checks"><h3>Independent lab checks</h3>' + product.externalAssessments.map(function(check) {
          return '<div class="external-check"><div><strong>' + escapeHtml(check.provider + ' · batch ' + check.batch) + '</strong><small>' + escapeHtml('Published ' + check.publishedAt + '. ' + check.note) + '</small><a href="' + escapeHtml(check.sourceUrl) + '" target="_blank" rel="noopener noreferrer">Inspect public report ↗</a></div>' +
            '<span class="lab-status' + (check.status === 'Failed' ? ' failed' : '') + '">' + escapeHtml(check.status) + '</span></div>';
        }).join('') + '</div>';
      }

      function detailMarkup(product) {
        const alternatives = alternativesFor(product);
        const isSelected = state.compare.indexOf(product.slug) >= 0;
        const factors = product.concerns.map(function(item) { return '<div class="factor"><span class="factor-dot"></span><span>' + escapeHtml(item) + '</span></div>'; }).join("") +
          product.positives.map(function(item) { return '<div class="factor positive"><span class="factor-dot"></span><span>' + escapeHtml(item) + '</span></div>'; }).join("");
        const bars = Object.keys(product.components).map(function(key) {
          return '<div class="bar-row"><div class="bar-label"><span>' + escapeHtml(key) + '</span><span>' + product.components[key] + '/100</span></div><div class="bar"><i style="width:' + product.components[key] + '%"></i></div></div>';
        }).join("");
        const altMarkup = alternatives.length ? alternatives.map(function(alt) {
          const status = alt.nutrition && alt.scoreStatus === 'fixed-sourced' ? 'label sourced' : 'stable estimate';
          return '<div class="alt-row" data-open="' + alt.slug + '"><span class="mini-pack" style="background:' + alt.color + '">' + escapeHtml(initials(alt)) + '</span><span><strong>' + escapeHtml(alt.name) + '</strong><small>' + escapeHtml(alt.brand + ' · ' + status) + '</small></span><span class="alt-score">' + alt.score.toFixed(1) + ' KTF</span></div>';
        }).join("") : '<p style="color:#64706b;font-size:13px">No sufficiently higher-rated product is available in this category yet.</p>';
        const scoreStatus = product.scoreStatus === 'fixed-sourced' ? 'fixed v0.3' : product.scoreStatus === 'source-conflict' ? 'source conflict' : 'stable estimate';
        const alternativesHeading = product.score < 2.5 ? 'Better options in ' : 'Higher-rated in ';
        return '<div class="product-hero"><div class="large-pack" style="background:' + product.color + '"><span>' + escapeHtml(product.brand) + '</span><strong>' + escapeHtml(product.name) + '</strong></div>' +
          '<div><div class="detail-kicker">KTF Score · Know The Food</div><h2>' + escapeHtml(product.name) + '</h2><div class="product-sub">' + escapeHtml(product.brand + ' · ' + product.pack + ' · ' + product.category) + '</div>' +
          '<div class="detail-score"><div class="detail-score-number">' + product.score.toFixed(1) + '</div><div class="detail-score-meta"><strong>' + escapeHtml(product.label) + '</strong><span>' + escapeHtml('KTF Score out of 5 · ' + scoreStatus) + '</span></div></div>' + segmentsMarkup(product.score) +
          '<div class="detail-actions"><button class="primary-btn" type="button" data-compare="' + product.slug + '">' + (isSelected ? 'Remove from compare' : 'Add to compare') + '</button><button class="secondary-btn" id="shareProduct" type="button">Copy product link</button></div></div></div>' +
          '<div class="detail-body"><div class="detail-grid"><div class="detail-block"><h3>What drives this score</h3>' + factors + '</div><div class="detail-block"><h3>Prototype breakdown</h3>' + bars + '</div></div>' +
          nutritionMarkup(product) + sourceMarkup(product) + externalMarkup(product) +
          '<div class="alternatives"><h3>' + alternativesHeading + escapeHtml(product.categoryShort) + '</h3>' + altMarkup + '</div>' +
          '<button class="report-link" id="reportIssue" type="button">Something looks wrong? Report a label issue</button></div>';
      }

      function openProduct(slug, updateHistory) {
        const product = PRODUCTS.find(function(item) { return item.slug === slug; });
        if (!product) return;
        state.currentProduct = product;
        productDetail.innerHTML = detailMarkup(product);
        if (!productDialog.open) productDialog.showModal();
        if (updateHistory !== false) history.pushState({product:slug}, "", "/product/" + slug);
        suggestions.classList.remove("open");
        document.title = product.name + " KTF Score · Know The Food";
      }

      function closeProduct(updateHistory) {
        if (productDialog.open) productDialog.close();
        state.currentProduct = null;
        document.title = "Know The Food — KTF Scores for packaged food";
        if (updateHistory !== false && location.pathname.indexOf("/product/") === 0) history.pushState({}, "", "/");
      }

      function toggleCompare(slug) {
        const index = state.compare.indexOf(slug);
        if (index >= 0) state.compare.splice(index, 1);
        else if (state.compare.length < 3) state.compare.push(slug);
        else { showToast("You can compare up to 3 products"); return; }
        renderProducts();
        if (state.currentProduct) productDetail.innerHTML = detailMarkup(state.currentProduct);
        updateCompareTray();
      }

      function updateCompareTray() {
        const count = state.compare.length;
        compareTray.classList.toggle("open", count > 0);
        document.getElementById("compareCount").textContent = count + ' product' + (count === 1 ? '' : 's') + ' selected';
        try { localStorage.setItem("know-the-food-compare", JSON.stringify(state.compare)); } catch (error) { void error; }
      }

      function comparisonMarkup() {
        const selected = state.compare.map(function(slug) { return PRODUCTS.find(function(p) { return p.slug === slug; }); }).filter(Boolean);
        if (!selected.length) return '<h2>Compare products.</h2><p>Add products from the catalogue to compare their provisional KTF Scores.</p>';
        while (selected.length < 3) selected.push(null);
        function row(label, renderer) {
          return '<div class="compare-row"><div class="compare-cell compare-label">' + label + '</div>' + selected.map(function(product) { return '<div class="compare-cell">' + (product ? renderer(product) : '<span style="color:#9aa49f">Add another product</span>') + '</div>'; }).join("") + '</div>';
        }
        return '<h2>Compare your shortlist.</h2><p>Use the score as a starting point, then inspect the reasons and source status.</p><div class="compare-table">' +
          row("Product", function(p) { return '<div class="compare-product"><strong>' + escapeHtml(p.name) + '</strong><small>' + escapeHtml(p.brand + ' · ' + p.pack) + '</small></div>'; }) +
          row("KTF Score", function(p) { return '<span class="big-comparison-score">' + p.score.toFixed(1) + '</span><span style="color:#64706b"> / 5</span>'; }) +
          row("Guidance", function(p) { return '<strong>' + escapeHtml(p.label) + '</strong>'; }) +
          row("Category", function(p) { return escapeHtml(p.categoryShort); }) +
          row("Main concern", function(p) { return escapeHtml(p.concerns[0]); }) +
          row("Positive signal", function(p) { return escapeHtml(p.positives[0]); }) +
          row("Data status", function(p) { return p.nutrition ? escapeHtml(p.sourceStatus.replaceAll('-', ' ')) : '<span style="color:#a06918">label pending</span>'; }) + '</div>';
      }

      function openComparison() {
        document.getElementById("compareInner").innerHTML = comparisonMarkup();
        if (!compareDialog.open) compareDialog.showModal();
      }

      function openReport(product) {
        state.currentProduct = product || state.currentProduct;
        document.getElementById("reportProduct").textContent = state.currentProduct ? 'Report an issue for ' + state.currentProduct.brand + ' ' + state.currentProduct.name + '.' : 'Tell us what needs review.';
        document.getElementById("issueType").value = "";
        document.getElementById("issueNote").value = "";
        if (!reportDialog.open) reportDialog.showModal();
      }

      function showToast(message) {
        const toast = document.getElementById("toast");
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(showToast.timer);
        showToast.timer = setTimeout(function() { toast.classList.remove("show"); }, 2300);
      }

      document.getElementById("searchForm").addEventListener("submit", function(event) {
        event.preventDefault();
        const matches = findMatches(searchInput.value);
        if (matches.length === 1) { openProduct(matches[0].slug); return; }
        if (matches.length > 0) {
          state.query = searchInput.value.trim(); state.category = "All"; state.limit = 20;
          renderCategories(); renderProducts(); suggestions.classList.remove("open");
          document.getElementById("browse").scrollIntoView({behavior:"smooth"});
        } else showToast("No match in the prototype catalogue");
      });

      searchInput.addEventListener("input", function() { state.suggestionIndex = -1; renderSuggestions(); });
      searchInput.addEventListener("keydown", function(event) {
        const matches = findMatches(searchInput.value).slice(0, 7);
        if (event.key === "ArrowDown") { event.preventDefault(); state.suggestionIndex = Math.min(state.suggestionIndex + 1, matches.length - 1); renderSuggestions(); }
        if (event.key === "ArrowUp") { event.preventDefault(); state.suggestionIndex = Math.max(state.suggestionIndex - 1, 0); renderSuggestions(); }
        if (event.key === "Enter" && state.suggestionIndex >= 0 && matches[state.suggestionIndex]) { event.preventDefault(); openProduct(matches[state.suggestionIndex].slug); }
        if (event.key === "Escape") suggestions.classList.remove("open");
      });

      document.addEventListener("click", function(event) {
        const openButton = event.target.closest("[data-open]");
        if (openButton) { openProduct(openButton.getAttribute("data-open")); return; }
        const compareButton = event.target.closest("[data-compare]");
        if (compareButton) { toggleCompare(compareButton.getAttribute("data-compare")); return; }
        const categoryButton = event.target.closest("[data-category]");
        if (categoryButton) { state.category = categoryButton.getAttribute("data-category"); state.query = ""; searchInput.value = ""; state.limit = 20; renderCategories(); renderProducts(); return; }
        const searchButton = event.target.closest("[data-search]");
        if (searchButton) { searchInput.value = searchButton.getAttribute("data-search"); searchInput.focus(); renderSuggestions(); return; }
        const closeButton = event.target.closest("[data-close]");
        if (closeButton) { const target = document.getElementById(closeButton.getAttribute("data-close")); if (target === productDialog) closeProduct(); else target.close(); return; }
        if (!event.target.closest(".search-wrap")) suggestions.classList.remove("open");
        if (event.target.id === "shareProduct" && state.currentProduct) {
          const link = location.origin + "/product/" + state.currentProduct.slug;
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(function(){ showToast("Product link copied"); });
          else showToast("Product link: " + link);
        }
        if (event.target.id === "reportIssue") openReport(state.currentProduct);
      });

      document.addEventListener("keydown", function(event) {
        if (event.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") { event.preventDefault(); searchInput.focus(); window.scrollTo({top:110,behavior:"smooth"}); }
      });

      document.getElementById("navSearch").addEventListener("click", function() { searchInput.focus(); window.scrollTo({top:100,behavior:"smooth"}); });
      document.getElementById("footerSearch").addEventListener("click", function(event) { event.preventDefault(); searchInput.focus(); window.scrollTo({top:100,behavior:"smooth"}); });
      document.getElementById("footerCompare").addEventListener("click", function(event) { event.preventDefault(); openComparison(); });
      document.getElementById("footerReport").addEventListener("click", function(event) { event.preventDefault(); openReport(null); });
      document.getElementById("spotlight").addEventListener("click", function() { const p = PRODUCTS.find(function(item) { return item.name === "KitKat 4 Finger" && item.pack === "Regular pack"; }); if (p) openProduct(p.slug); });
      document.getElementById("spotlight").addEventListener("keydown", function(event) { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.currentTarget.click(); } });
      loadMore.addEventListener("click", function() { state.limit += 20; renderProducts(); });
      clearSearch.addEventListener("click", function() { state.query = ""; state.category = "All"; state.limit = 12; searchInput.value = ""; renderCategories(); renderProducts(); });
      document.getElementById("trayClear").addEventListener("click", function() { state.compare = []; renderProducts(); updateCompareTray(); });
      document.getElementById("trayGo").addEventListener("click", openComparison);
      document.getElementById("reportForm").addEventListener("submit", async function(event) {
        event.preventDefault();
        const report = { product: state.currentProduct ? state.currentProduct.slug : null, type: document.getElementById("issueType").value, note: document.getElementById("issueNote").value, date: new Date().toISOString() };
        let storedOnline = false;
        try {
          const response = await fetch('/api/reports', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(report) });
          storedOnline = response.ok;
        } catch (error) { void error; }
        if (!storedOnline) {
          try { const reports = JSON.parse(localStorage.getItem("know-the-food-reports") || "[]"); reports.push(report); localStorage.setItem("know-the-food-reports", JSON.stringify(reports)); } catch (error) { void error; }
        }
        reportDialog.close(); showToast(storedOnline ? "Report added to the review queue" : "Preview report saved on this device");
      });
      productDialog.addEventListener("close", function() { if (state.currentProduct) closeProduct(); });
      window.addEventListener("popstate", routeFromLocation);

      function routeFromLocation() {
        const match = location.pathname.match(/^\\/product\\/([^/]+)/);
        if (match) openProduct(match[1], false);
        else if (productDialog.open) closeProduct(false);
      }

      try { const saved = JSON.parse(localStorage.getItem("know-the-food-compare") || "[]"); state.compare = saved.filter(function(slug) { return PRODUCTS.some(function(p) { return p.slug === slug; }); }).slice(0,3); } catch (error) { void error; }
      const spotlightProduct = PRODUCTS.find(function(item) { return item.name === "KitKat 4 Finger" && item.pack === "Regular pack"; });
      if (spotlightProduct) document.getElementById("spotlight").innerHTML = spotlightMarkup(spotlightProduct);
      renderCategories();
      renderProducts();
      updateCompareTray();
      routeFromLocation();
      if (location.protocol === 'http:' || location.protocol === 'https:') fetch('/api/catalogue-meta').catch(function() {});
    </script>
  </body>
</html>`;

const DATABASE_SEED_VERSION = "know-the-food-v0.3-2026-08-18";
const DATABASE_SEED_PRODUCTS = products.filter((product) => (
  product.pack === "Regular pack" && (product.nutrition || product.externalAssessments.length)
));

async function runBatches(database, statements, size = 60) {
  for (let index = 0; index < statements.length; index += size) {
    await database.batch(statements.slice(index, index + size));
  }
}

async function seedDatabase(database) {
  if (!database || typeof database.prepare !== "function") return false;
  const current = await database.prepare("SELECT value FROM app_meta WHERE key = ?")
    .bind("seed_version").first();
  if (current?.value === DATABASE_SEED_VERSION) return true;

  const productStatements = DATABASE_SEED_PRODUCTS.map((product) => database.prepare(
    `INSERT INTO products (
      slug, brand, name, pack, category, barcode, score, score_status, source_status, methodology_version, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(slug) DO UPDATE SET
      brand = excluded.brand, name = excluded.name, pack = excluded.pack, category = excluded.category,
      barcode = excluded.barcode, score = excluded.score, score_status = excluded.score_status,
      source_status = excluded.source_status, methodology_version = excluded.methodology_version,
      updated_at = excluded.updated_at`
  ).bind(
    product.slug, product.brand, product.name, product.pack, product.category, product.barcode,
    product.score, product.scoreStatus, product.sourceStatus, "prototype-v0.3", "2026-08-18T00:00:00.000Z",
  ));
  await runBatches(database, productStatements);

  const nutritionStatements = DATABASE_SEED_PRODUCTS.filter((product) => product.nutrition).map((product) => {
    const nutrition = product.nutrition;
    return database.prepare(
      `INSERT INTO nutrition_facts (
        product_slug, basis, source_pack, energy_kcal, fat_g, saturated_fat_g, carbs_g, sugars_g,
        fibre_g, protein_g, sodium_mg, salt_g, source_name, source_url, retrieved_at, note
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(product_slug) DO UPDATE SET
        basis = excluded.basis, source_pack = excluded.source_pack, energy_kcal = excluded.energy_kcal,
        fat_g = excluded.fat_g, saturated_fat_g = excluded.saturated_fat_g, carbs_g = excluded.carbs_g,
        sugars_g = excluded.sugars_g, fibre_g = excluded.fibre_g, protein_g = excluded.protein_g,
        sodium_mg = excluded.sodium_mg, salt_g = excluded.salt_g, source_name = excluded.source_name,
        source_url = excluded.source_url, retrieved_at = excluded.retrieved_at, note = excluded.note`
    ).bind(
      product.slug, nutrition.basis, nutrition.sourcePack, nutrition.energyKcal, nutrition.fatG,
      nutrition.saturatedFatG, nutrition.carbsG, nutrition.sugarsG, nutrition.fibreG, nutrition.proteinG,
      nutrition.sodiumMg, nutrition.saltG, nutrition.sourceName, nutrition.sourceUrl,
      nutrition.retrievedAt, nutrition.note,
    );
  });
  await runBatches(database, nutritionStatements);

  const assessmentStatements = DATABASE_SEED_PRODUCTS.flatMap((product) => product.externalAssessments.map((assessment) => (
    database.prepare(
      `INSERT INTO external_assessments (product_slug, provider, status, batch, published_at, source_url, note)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(product_slug, provider, batch) DO UPDATE SET
         status = excluded.status, published_at = excluded.published_at,
         source_url = excluded.source_url, note = excluded.note`
    ).bind(
      product.slug, assessment.provider, assessment.status, assessment.batch,
      assessment.publishedAt, assessment.sourceUrl, assessment.note,
    )
  )));
  await runBatches(database, assessmentStatements);

  await database.prepare(
    "INSERT INTO app_meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value"
  ).bind("seed_version", DATABASE_SEED_VERSION).run();
  return true;
}

async function readDatabaseProduct(database, slug) {
  const row = await database.prepare(
    `SELECT p.*, n.basis, n.source_pack, n.energy_kcal, n.fat_g, n.saturated_fat_g,
      n.carbs_g, n.sugars_g, n.fibre_g, n.protein_g, n.sodium_mg, n.salt_g,
      n.source_name, n.source_url, n.retrieved_at, n.note AS nutrition_note
     FROM products p LEFT JOIN nutrition_facts n ON n.product_slug = p.slug WHERE p.slug = ?`
  ).bind(slug).first();
  if (!row) return null;
  const assessmentsResult = await database.prepare(
    "SELECT provider, status, batch, published_at, source_url, note FROM external_assessments WHERE product_slug = ? ORDER BY published_at DESC"
  ).bind(slug).all();
  return {
    score: row.score,
    scoreStatus: row.score_status,
    sourceStatus: row.source_status,
    nutrition: row.basis ? {
      basis: row.basis,
      sourcePack: row.source_pack,
      energyKcal: row.energy_kcal,
      fatG: row.fat_g,
      saturatedFatG: row.saturated_fat_g,
      carbsG: row.carbs_g,
      sugarsG: row.sugars_g,
      fibreG: row.fibre_g,
      proteinG: row.protein_g,
      sodiumMg: row.sodium_mg,
      saltG: row.salt_g,
      sourceName: row.source_name,
      sourceUrl: row.source_url,
      retrievedAt: row.retrieved_at,
      note: row.nutrition_note,
    } : null,
    externalAssessments: (assessmentsResult.results || []).map((assessment) => ({
      provider: assessment.provider,
      status: assessment.status,
      batch: assessment.batch,
      publishedAt: assessment.published_at,
      sourceUrl: assessment.source_url,
      note: assessment.note,
    })),
    updatedAt: row.updated_at,
  };
}

function jsonResponse(value, init = {}) {
  return Response.json(value, {
    ...init,
    headers: { "cache-control": "no-store", ...(init.headers || {}) },
  });
}

export default {
  async fetch(request, env, ctx) {
    void ctx;
    const url = new URL(request.url);
    if (url.pathname === "/api/catalogue-meta") {
      let database = "embedded";
      try { if (await seedDatabase(env?.DB)) database = "d1"; } catch (error) { void error; }
      return jsonResponse({
        products: products.length,
        categories: categoryConfigs.length,
        sourcedNutrition: DATABASE_SEED_PRODUCTS.filter((product) => product.nutrition).length,
        externalLabReports: DATABASE_SEED_PRODUCTS.reduce((total, product) => total + product.externalAssessments.length, 0),
        methodology: "prototype-v0.3",
        database,
      });
    }
    if (request.method === "GET" && url.pathname.startsWith("/api/products/")) {
      const slug = decodeURIComponent(url.pathname.slice("/api/products/".length));
      const product = products.find((candidate) => candidate.slug === slug);
      if (!product) return jsonResponse({ error: "Product not found" }, { status: 404 });
      let stored = null;
      try {
        if (await seedDatabase(env?.DB)) stored = await readDatabaseProduct(env.DB, slug);
      } catch (error) { void error; }
      return jsonResponse({ ...product, ...(stored || {}), storage: stored ? "d1" : "embedded" });
    }
    if (url.pathname === "/api/reports" && request.method === "POST") {
      if (!env?.DB) return jsonResponse({ error: "Review database is unavailable" }, { status: 503 });
      const contentLength = Number(request.headers.get("content-length") || 0);
      if (contentLength > 8192) return jsonResponse({ error: "Report is too large" }, { status: 413 });
      let report;
      try { report = await request.json(); } catch (error) { return jsonResponse({ error: "Invalid JSON" }, { status: 400 }); }
      const allowedTypes = ["Product or pack identity", "Nutrition information", "Ingredients", "Product discontinued", "Other"];
      if (!allowedTypes.includes(report.type) || typeof report.note !== "string" || report.note.length > 2000) {
        return jsonResponse({ error: "Invalid report" }, { status: 400 });
      }
      const productSlug = typeof report.product === "string" && products.some((product) => product.slug === report.product) ? report.product : null;
      try {
        await seedDatabase(env.DB);
        await env.DB.prepare(
          "INSERT INTO correction_reports (product_slug, issue_type, note, submitted_at, status) VALUES (?, ?, ?, ?, 'new')"
        ).bind(productSlug, report.type, report.note.trim(), new Date().toISOString()).run();
        return jsonResponse({ ok: true }, { status: 201 });
      } catch (error) {
        return jsonResponse({ error: "Could not save report" }, { status: 500 });
      }
    }
    if (url.pathname.startsWith("/api/")) return new Response("Not found", { status: 404 });
    return new Response(page, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=300",
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin",
      },
    });
  },
};
