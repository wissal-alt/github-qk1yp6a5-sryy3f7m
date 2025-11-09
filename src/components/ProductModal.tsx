import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types/product';
import { useEffect, useState, useRef } from 'react';
import { ImageAutoSlider } from './ui/image-auto-slider';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  allProducts?: Product[];
  currentIndex?: number;
  onNavigate?: (index: number) => void;
}

export default function ProductModal({
  product,
  onClose,
  allProducts = [],
  currentIndex = 0,
  onNavigate
}: ProductModalProps) {
  const [selectedImage, setSelectedImage] = useState(product.imageUrl);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [relatedVisible, setRelatedVisible] = useState(false);
  const modalContentRef = useRef<HTMLDivElement>(null);
  const relatedSectionRef = useRef<HTMLDivElement>(null);

  const thumbnails = [
    product.imageUrl,
    product.imageUrl,
    product.imageUrl,
    product.imageUrl,
  ];

  const relatedProducts = allProducts
    .filter((p, idx) => idx !== currentIndex && p.category === product.category)
    .slice(0, 6);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    setTimeout(() => setIsVisible(true), 10);

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    setSelectedImage(product.imageUrl);
    setRelatedVisible(false);
    if (modalContentRef.current) {
      modalContentRef.current.scrollTop = 0;
    }
    setTimeout(() => setRelatedVisible(false), 50);
  }, [product.imageUrl]);

  useEffect(() => {
    const handleScroll = () => {
      if (modalContentRef.current && relatedSectionRef.current) {
        const modalRect = modalContentRef.current.getBoundingClientRect();
        const relatedRect = relatedSectionRef.current.getBoundingClientRect();
        const relatedTop = relatedRect.top - modalRect.top + modalContentRef.current.scrollTop;
        const scrollPosition = modalContentRef.current.scrollTop;
        const triggerPoint = relatedTop - modalRect.height + 200;

        if (scrollPosition >= triggerPoint && !relatedVisible) {
          setRelatedVisible(true);
        }
      }
    };

    const modalElement = modalContentRef.current;
    if (modalElement) {
      modalElement.addEventListener('scroll', handleScroll);
      handleScroll();
    }

    return () => {
      if (modalElement) {
        modalElement.removeEventListener('scroll', handleScroll);
      }
    };
  }, [relatedVisible]);

  const handlePrevious = () => {
    if (onNavigate && currentIndex > 0 && !isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        onNavigate(currentIndex - 1);
        setIsAnimating(false);
      }, 300);
    }
  };

  const handleNext = () => {
    if (onNavigate && currentIndex < allProducts.length - 1 && !isAnimating) {
      setIsAnimating(true);
      setTimeout(() => {
        onNavigate(currentIndex + 1);
        setIsAnimating(false);
      }, 300);
    }
  };

  const handleAddToCart = () => {
    alert(`Added "${product.name}" to cart!`);
  };

  const handleRelatedProductClick = (relatedProduct: Product) => {
    const relatedIndex = allProducts.findIndex(p => p.name === relatedProduct.name);
    if (relatedIndex !== -1 && onNavigate) {
      setRelatedVisible(false);
      if (modalContentRef.current) {
        modalContentRef.current.scrollTo({ top: 0, behavior: 'instant' });
      }
      setTimeout(() => {
        onNavigate(relatedIndex);
      }, 50);
    }
  };

  const getFirstWords = (text: string, wordCount: number = 6) => {
    const words = text.split(' ');
    return words.slice(0, wordCount).join(' ') + (words.length > wordCount ? '...' : '');
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-500 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      <div
        ref={modalContentRef}
        className={`relative bg-white rounded-2xl shadow-2xl transform transition-all duration-500 overflow-y-auto ${
          isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '1100px',
          maxHeight: '90vh',
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
          aria-label="Close modal"
        >
          <X size={22} className="text-gray-900" />
        </button>

        {allProducts.length > 1 && onNavigate && (
          <>
            {currentIndex > 0 && (
              <button
                onClick={handlePrevious}
                disabled={isAnimating}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-2.5 shadow-lg hover:bg-gray-100 transition-all disabled:opacity-50"
                aria-label="Previous product"
              >
                <ChevronLeft size={24} className="text-gray-900" />
              </button>
            )}
            {currentIndex < allProducts.length - 1 && (
              <button
                onClick={handleNext}
                disabled={isAnimating}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-white rounded-full p-2.5 shadow-lg hover:bg-gray-100 transition-all disabled:opacity-50"
                aria-label="Next product"
              >
                <ChevronRight size={24} className="text-gray-900" />
              </button>
            )}
          </>
        )}

        <div className="flex flex-col">
          <div className="flex gap-0" style={{ minHeight: '500px' }}>
            <div className="w-1/2 p-6 flex flex-col gap-3 bg-white overflow-hidden">
              <div className="relative bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center" style={{ aspectRatio: '1', flex: 1 }}>
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-contain p-4"
                  loading="lazy"
                />
              </div>

              <div className="grid grid-cols-4 gap-2" style={{ height: '85px' }}>
                {thumbnails.map((thumb, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(thumb)}
                    className={`relative bg-gray-50 rounded-md overflow-hidden hover:ring-2 hover:ring-gray-900 transition-all ${
                      selectedImage === thumb ? 'ring-2 ring-gray-900' : ''
                    }`}
                  >
                    <img
                      src={thumb}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="w-full h-full object-contain p-1"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="w-1/2 p-6 flex flex-col bg-gray-50 overflow-hidden" style={{ gap: '16px' }}>
              <div className="inline-block" style={{ marginTop: '4px' }}>
                <span
                  className="px-3 py-1 bg-gray-900 text-white rounded-full font-bold"
                  style={{ fontFamily: 'Tinos, serif', fontSize: '13px' }}
                >
                  {product.category}
                </span>
              </div>

              <h2
                className="font-bold text-gray-900"
                style={{ fontFamily: 'Volkhov, serif', fontSize: '22px', lineHeight: '1.3', marginTop: '4px' }}
              >
                {product.name}
              </h2>

              <div
                className="text-gray-700 whitespace-pre-line flex-1 overflow-hidden"
                style={{
                  fontFamily: 'Tinos, serif',
                  fontSize: '15px',
                  lineHeight: '1.6',
                  display: '-webkit-box',
                  WebkitLineClamp: 8,
                  WebkitBoxOrient: 'vertical',
                  marginTop: '4px'
                }}
              >
                {product.description}
              </div>

              <div className="flex gap-3" style={{ paddingTop: '8px' }}>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-gray-900 text-white px-4 py-3 rounded-lg font-bold hover:bg-gray-800 transition-all shadow-md hover:shadow-lg"
                  style={{ fontFamily: 'Volkhov, serif', fontSize: '14px' }}
                >
                  Add to Cart
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-3 border-2 border-gray-900 text-gray-900 rounded-lg font-bold hover:bg-gray-100 transition-colors"
                  style={{ fontFamily: 'Volkhov, serif', fontSize: '14px' }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <div
              ref={relatedSectionRef}
              className="px-6 py-8 border-t border-gray-200"
              style={{
                background: 'linear-gradient(180deg, rgba(249, 250, 251, 0.9) 0%, rgba(243, 244, 246, 1) 100%)'
              }}
            >
              <h3
                className="text-xl font-bold text-gray-900 mb-6"
                style={{ fontFamily: 'Volkhov, serif' }}
              >
                You Might Also Love
              </h3>

              <div
                style={{
                  opacity: relatedVisible ? 1 : 0,
                  transform: relatedVisible ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'opacity 0.8s ease-out, transform 0.8s ease-out'
                }}
              >
                <ImageAutoSlider
                  images={relatedProducts.map((relatedProduct) => ({
                    url: relatedProduct.imageUrl,
                    alt: relatedProduct.name,
                    title: relatedProduct.name,
                    description: getFirstWords(relatedProduct.description, 8),
                    onClick: () => handleRelatedProductClick(relatedProduct),
                  }))}
                  duration={35}
                  pauseOnHover={true}
                  className="py-2"
                  showOverlay={true}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
