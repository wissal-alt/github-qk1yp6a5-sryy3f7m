import { Package, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Product } from '../../types/product';
import { parseProductsCSV } from '../../utils/csvParser';
import ProductCard from '../ProductCard';
import ProductModal from '../ProductModal';

const PRODUCTS_PER_PAGE = 9;

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      const data = await parseProductsCSV('/products.csv');
      setProducts(data);
      setLoading(false);
    }
    loadProducts();
  }, []);

  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const endIndex = startIndex + PRODUCTS_PER_PAGE;
  const currentProducts = products.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product) => {
    alert(`Added "${product.name}" to cart!`);
  };

  const renderPagination = () => {
    const pages = [];
    const maxVisiblePages = 5;

    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    if (currentPage > 1) {
      pages.push(
        <button
          key="prev"
          onClick={() => handlePageChange(currentPage - 1)}
          className="px-4 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          aria-label="Previous page"
        >
          <ChevronLeft size={20} />
        </button>
      );
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-4 py-2 rounded-lg font-bold transition-colors ${
            currentPage === i
              ? 'bg-gray-900 text-white'
              : 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50'
          }`}
          style={{ fontFamily: 'Tinos, serif' }}
        >
          {i}
        </button>
      );
    }

    if (currentPage < totalPages) {
      pages.push(
        <button
          key="next"
          onClick={() => handlePageChange(currentPage + 1)}
          className="px-4 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          aria-label="Next page"
        >
          <ChevronRight size={20} />
        </button>
      );
    }

    return pages;
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-stone-50 py-20 pt-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center mb-4">
            <Package size={48} className="text-gray-900" />
          </div>

          <h2
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Volkhov, serif' }}
          >
            Our Products
          </h2>

          <p
            className="text-2xl sm:text-3xl text-gray-700 max-w-3xl mx-auto"
            style={{ fontFamily: 'Tinos, serif' }}
          >
            Handcrafted furniture pieces that transform your space
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            <p className="mt-4 text-xl text-gray-600" style={{ fontFamily: 'Tinos, serif' }}>
              Loading products...
            </p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600" style={{ fontFamily: 'Tinos, serif' }}>
              No products found
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {currentProducts.map((product, index) => (
                <ProductCard
                  key={`${product.name}-${index}`}
                  product={product}
                  onViewDetails={() => setSelectedProduct(product)}
                  onAddToCart={() => handleAddToCart(product)}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12">
                {renderPagination()}
              </div>
            )}

            <div className="text-center mt-8 text-gray-600" style={{ fontFamily: 'Tinos, serif' }}>
              Showing {startIndex + 1} - {Math.min(endIndex, products.length)} of {products.length} products
            </div>
          </>
        )}
      </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
