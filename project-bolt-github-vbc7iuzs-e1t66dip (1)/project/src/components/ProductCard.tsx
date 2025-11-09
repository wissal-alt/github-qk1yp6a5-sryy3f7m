import { ShoppingCart, Eye } from 'lucide-react';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onViewDetails: () => void;
  onAddToCart: () => void;
}

export default function ProductCard({ product, onViewDetails, onAddToCart }: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative h-64 bg-gray-100 overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="p-6">
        <h3
          className="text-2xl font-bold text-gray-900 mb-4"
          style={{ fontFamily: 'Volkhov, serif' }}
        >
          {product.name}
        </h3>

        <div className="flex gap-3">
          <button
            onClick={onAddToCart}
            className="flex-1 bg-gray-900 text-white px-4 py-3 rounded-lg text-sm font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>

          <button
            onClick={onViewDetails}
            className="flex-1 border-2 border-gray-900 text-gray-900 px-4 py-3 rounded-lg text-sm font-bold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            <Eye size={18} />
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
