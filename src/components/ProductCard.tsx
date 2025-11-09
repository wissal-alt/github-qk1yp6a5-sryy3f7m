import { ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onViewDetails: () => void;
  onAddToCart: () => void;
}

export default function ProductCard({ product, onViewDetails, onAddToCart }: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full">
      <div className="relative h-56 bg-gray-100 overflow-hidden flex-shrink-0">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3
          className="text-xl font-bold text-gray-900 mb-4 line-clamp-2 min-h-[3.5rem]"
          style={{ fontFamily: 'Volkhov, serif' }}
        >
          {product.name}
        </h3>

        <div className="flex gap-2 mt-auto">
          <button
            onClick={onAddToCart}
            className="flex-1 bg-gray-900 text-white px-3 py-2.5 rounded-lg text-xs font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-1.5"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            <ShoppingCart size={16} />
            Add to Cart
          </button>

          <button
            onClick={onViewDetails}
            className="flex-1 border-2 border-gray-900 text-gray-900 px-3 py-2.5 rounded-lg text-xs font-bold hover:bg-gray-50 transition-colors flex items-center justify-center gap-1.5"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            <Eye size={16} />
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
