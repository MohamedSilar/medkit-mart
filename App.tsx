import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Team from './components/Team';
import { PRODUCTS } from './constants';
import { Category } from './types';
import { Leaf, Dumbbell } from 'lucide-react';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.NUTRIENT);

  // Filter products based on active category
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      
      <Hero />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        
        {/* Category Toggles */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
          <button
            onClick={() => setActiveCategory(Category.NUTRIENT)}
            className={`
              relative group px-8 py-5 rounded-2xl flex items-center gap-4 transition-all duration-300 w-full sm:w-auto justify-center border
              ${activeCategory === Category.NUTRIENT 
                ? 'bg-brand-600 text-white shadow-xl shadow-brand-200 border-transparent scale-105' 
                : 'bg-white text-gray-600 hover:bg-gray-50 border-gray-200'}
            `}
          >
            <div className={`p-2 rounded-full ${activeCategory === Category.NUTRIENT ? 'bg-white/20' : 'bg-brand-50'}`}>
              <Leaf className={`${activeCategory === Category.NUTRIENT ? 'text-white' : 'text-brand-600'}`} size={24} />
            </div>
            <div className="text-left">
              <div className="font-bold text-lg">Nutrient Food</div>
              <div className={`text-xs font-medium ${activeCategory === Category.NUTRIENT ? 'text-brand-100' : 'text-gray-400'}`}>4 Organic Products</div>
            </div>
          </button>

          <button
            onClick={() => setActiveCategory(Category.FITNESS)}
            className={`
              relative group px-8 py-5 rounded-2xl flex items-center gap-4 transition-all duration-300 w-full sm:w-auto justify-center border
              ${activeCategory === Category.FITNESS 
                ? 'bg-blue-600 text-white shadow-xl shadow-blue-200 border-transparent scale-105' 
                : 'bg-white text-gray-600 hover:bg-gray-50 border-gray-200'}
            `}
          >
            <div className={`p-2 rounded-full ${activeCategory === Category.FITNESS ? 'bg-white/20' : 'bg-blue-50'}`}>
              <Dumbbell className={`${activeCategory === Category.FITNESS ? 'text-white' : 'text-blue-600'}`} size={24} />
            </div>
            <div className="text-left">
              <div className="font-bold text-lg">Fitness Gadgets</div>
              <div className={`text-xs font-medium ${activeCategory === Category.FITNESS ? 'text-blue-100' : 'text-gray-400'}`}>4 Smart Devices</div>
            </div>
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No products found in this category.
          </div>
        )}

      </main>

      {/* Team Section */}
      <Team />

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 flex justify-center items-center">
          <p className="text-gray-500 text-sm font-medium">
            © 2025 MedKit Mart. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;