import React from 'react';
import { Product } from '../types';
import { ImageOff } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [imgError, setImgError] = React.useState(false);

  return (
    <div className="group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full">
      {/* Image Section */}
      <div className="h-64 w-full overflow-hidden bg-gray-100 relative flex items-center justify-center">
        {!imgError ? (
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400 p-4 text-center">
            <ImageOff size={48} className="mb-2 opacity-50" />
            <span className="text-xs">Image not available</span>
          </div>
        )}
        
        {/* Gradient Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent h-20"></div>
        
        {/* Price Tag */}
        <div className="absolute bottom-3 left-4 text-white font-bold text-xl drop-shadow-md">
           ₹{product.price.toLocaleString('en-IN')}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 leading-relaxed flex-1">
          {product.description}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;