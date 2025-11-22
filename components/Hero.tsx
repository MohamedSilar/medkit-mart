import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-brand-50 overflow-hidden">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-10"
          src="https://picsum.photos/id/1058/1200/400"
          alt="Background pattern"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-50 to-transparent"></div>
      </div>
      <div className="relative max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-brand-900 sm:text-5xl md:text-6xl">
            <span className="block xl:inline">Your Health,</span>{' '}
            <span className="block text-brand-600 xl:inline">Our Priority</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            Explore our premium collection of Nutrient Food Packs and state-of-the-art Fitness Gadgets. Curated for a healthier, stronger you.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;