import React from 'react';
import { HeartPulse } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-brand-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Section */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="bg-white p-1.5 rounded-full">
              <HeartPulse className="h-6 w-6 text-brand-600" />
            </div>
            <span className="font-bold text-xl tracking-wide">MedKit Mart</span>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;