import { Product, Category, Developer } from './types';

export const PRODUCTS: Product[] = [
  // Nutrient Food
  {
    id: 'nutri-1',
    name: 'NutriNet Nutrient Food Pack',
    category: Category.NUTRIENT,
    price: 149,
    description: 'Made with Whole Grain Oats, Milk Solids, Wheat Flour, Almond Powder, Date Powder, Natural Cane Sugar, Finger Millet (Ragi), Cornflakes Powder, Flax Seeds, Chia Seeds, a Vitamin & Mineral Premix, and Natural Flavors, providing a wholesome and balanced nutrient profile.',
    image: 'https://enthusiastic-silver-vq9qiwjw3t.edgeone.app/NUTRINET.png'
  },
  {
    id: 'nutri-2',
    name: 'NutriBoost Nutrient Mix',
    category: Category.NUTRIENT,
    price: 199,
    description: 'Contains Soy Protein Isolate, Whey Protein Concentrate, Rolled Oats, Peanut Powder, Pumpkin Seeds, Sunflower Seeds, Natural Cocoa Powder, Jaggery Powder, Himalayan Pink Salt, an Electrolyte Mineral Blend, and Natural Vanilla/Chocolate Flavor, offering a powerful blend for energy and performance.',
    image: 'https://disappointed-olive-xhhlvxpevn.edgeone.app/NUTRIBOOST.png'
  },
  {
    id: 'nutri-3',
    name: 'NutriDaily Food Pack',
    category: Category.NUTRIENT,
    price: 129,
    description: 'Crafted from a Multi-grain Mix (Wheat, Oats, Barley), Rice Flour, Chickpea (Besan) Flour, Skimmed Milk Powder, Banana Powder, Jaggery/Brown Sugar, Dietary Fiber, Vegetable Extracts, Essential Vitamins & Minerals, and Natural Cardamom Flavor, making it ideal for everyday family nutrition.',
    image: 'https://local-green-vopfvrljj7.edgeone.app/NUTRIDAILY.png'
  },
  {
    id: 'nutri-4',
    name: 'NutriPlus Health Pack',
    category: Category.NUTRIENT,
    price: 179,
    description: 'Includes Malted Barley, Milk Solids, Ragi Flour, Groundnut (Peanut) Extract, a Dry Fruit Blend (Cashew, Almond, Raisins), Wheat Germ, Honey Powder, Spirulina, a Vitamin A, C, D & B12 Blend, and an Iron, Calcium, Zinc Mix, delivering a complete health and immunity-boosting formula.',
    image: 'https://gleaming-rose-f5xyflngmp.edgeone.app/NUTRIPLUS.png'
  },
  // Fitness Gadgets
  {
    id: 'fit-1',
    name: 'FitTrack Smart Band',
    category: Category.FITNESS,
    price: 199,
    description: 'An all-in-one fitness tracker that monitors steps, distance, calories burned, heart rate, and sleep, with a lightweight, waterproof design that syncs seamlessly with iOS and Android devices.',
    image: 'https://hidden-amber-fuzxfmcwwm.edgeone.app/FIT%20TRACK.png'
  },
  {
    id: 'fit-2',
    name: 'PowerPulse Resistance Kit',
    category: Category.FITNESS,
    price: 149,
    description: 'A portable strength training set, including five resistance bands of varying tension, ergonomic handles, a door anchor, and ankle straps, perfect for full-body workouts at home, the gym, or on the go.',
    image: 'https://occupational-fuchsia-nv5xpyxci1.edgeone.app/POWERPULSE%20KIT.png'
  },
  {
    id: 'fit-3',
    name: 'FlexiBalance Yoga Kit',
    category: Category.FITNESS,
    price: 189,
    description: 'Offers a complete flexibility and yoga solution, featuring a non-slip yoga mat, yoga block, strap, and a convenient carrying bag, suitable for beginners and advanced practitioners alike.',
    image: 'https://unfortunate-emerald-q1zrzd7y7v.edgeone.app/YOGA%20MATE.png'
  },
  {
    id: 'fit-4',
    name: 'CoreBoost Smart Jump Rope',
    category: Category.FITNESS,
    price: 119,
    description: 'Enhances cardio and endurance training with adjustable length, lightweight ergonomic handles, and a smart counter for jumps and calories, ideal for indoor and outdoor workouts.',
    image: 'https://main-moccasin-fazaf4v3yy.edgeone.app/JUMP%20ROPE.png'
  }
];

export const DEVELOPERS: Developer[] = [
  {
    name: "Mohamed Silar M",
    role: "Co-Founder & Developer",
    initials: "MS",
    email: "mohamedsilar26@gmail.com",
    linkedin: "https://www.linkedin.com/in/mohamed-silar-374a09284/"
  },
  {
    name: "Shanmuga Priya AR",
    role: "Co-Founder & Developer",
    initials: "SP",
    email: "shanmugapriyaar0@gmail.com",
    linkedin: "https://www.linkedin.com/in/shanmugapriya-ar/"
  }
];