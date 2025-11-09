import { X } from 'lucide-react';
import { Product } from '../types/product';
import { useEffect } from 'react';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
          aria-label="Close modal"
        >
          <X size={24} className="text-gray-900" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 overflow-y-auto max-h-[90vh]">
          <div className="relative bg-gray-100">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover min-h-[300px] md:min-h-[500px]"
              loading="lazy"
            />
          </div>

          <div className="p-8 md:p-12 flex flex-col justify-center">
            <h2
              className="text-4xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: 'Volkhov, serif' }}
            >
              {product.name}
            </h2>

            <div className="inline-block mb-6">
              <span
                className="px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-bold"
                style={{ fontFamily: 'Tinos, serif' }}
              >
                {product.category}
              </span>
            </div>

            <p
              className="text-xl text-gray-700 leading-relaxed"
              style={{ fontFamily: 'Tinos, serif' }}
            >
              {product.description}
            </p>

            <div className="mt-8 flex gap-4">
              <button
                className="flex-1 bg-gray-900 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-800 transition-colors shadow-lg"
                style={{ fontFamily: 'Volkhov, serif' }}
              >
                Add to Cart
              </button>
              <button
                onClick={onClose}
                className="px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-xl text-lg font-bold hover:bg-gray-50 transition-colors"
                style={{ fontFamily: 'Volkhov, serif' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
