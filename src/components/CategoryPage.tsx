import React, { useState, useMemo } from 'react';
import { ArrowLeft, Search, Filter, Grid, List, Star, ShoppingCart } from 'lucide-react';
import ProductDetails from './ProductDetails';

interface Product {
  id: number;
  name: string;
  image: string;
  category: string;
  subcategory: string;
  ageTag: string;
  price: string;
  rating: number;
  reviews: number;
  weights: string[];
  description: string;
  inStock: boolean;
}

interface CategoryPageProps {
  categoryId: string;
  categoryName: string;
  products: Product[];
  onBack: () => void;
}

const CategoryPage: React.FC<CategoryPageProps> = ({ categoryId, categoryName, products, onBack }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [priceFilter, setPriceFilter] = useState('all');
  const [weightFilter, setWeightFilter] = useState('all');

  // Filter products by category
  const categoryProducts = products.filter(product => 
    categoryId === 'all' || product.subcategory === categoryId
  );

  // Apply filters and search
  const filteredProducts = useMemo(() => {
    let filtered = categoryProducts;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Weight filter
    if (weightFilter !== 'all') {
      filtered = filtered.filter(product =>
        product.weights.some(weight => weight.includes(weightFilter))
      );
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'rating':
          return b.rating - a.rating;
        case 'reviews':
          return b.reviews - a.reviews;
        default:
          return 0;
      }
    });

    return filtered;
  }, [categoryProducts, searchTerm, sortBy, weightFilter]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsDetailsOpen(true);
  };

  const handleCloseDetails = () => {
    setIsDetailsOpen(false);
    setSelectedProduct(null);
  };

  const renderProductCard = (product: Product) => {
    if (viewMode === 'list') {
      return (
        <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
          <div className="flex">
            <div className="w-48 h-48 flex-shrink-0">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain bg-gray-50 cursor-pointer"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = '<div class="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400 cursor-pointer"><span>Image not available</span></div>';
                  }
                }}
                onClick={() => handleProductClick(product)}
              />
            </div>
            <div className="flex-1 p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 
                  className="text-xl font-bold text-gray-900 cursor-pointer hover:text-orange-500 transition-colors"
                  onClick={() => handleProductClick(product)}
                >
                  {product.name}
                </h3>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">{product.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                </div>
              </div>
              
              <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex flex-wrap gap-1">
                    {product.weights.map((weight, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                        {weight}
                      </span>
                    ))}
                  </div>
                  <span className="text-lg font-bold text-orange-500">{product.price}</span>
                </div>
                
                <button 
                  onClick={() => handleProductClick(product)}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full transition-colors duration-200 font-semibold"
                  disabled={!product.inStock}
                >
                  {product.inStock ? 'View Details' : 'Out of Stock'}
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div key={product.id} className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105">
        <div className="relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-contain bg-gray-50 group-hover:scale-110 transition-transform duration-300 cursor-pointer"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const parent = target.parentElement;
              if (parent) {
                const fallback = document.createElement('div');
                fallback.className = 'w-full h-64 bg-gray-100 flex items-center justify-center text-gray-400 cursor-pointer';
                fallback.innerHTML = '<span>Image not available</span>';
                fallback.onclick = () => handleProductClick(product);
                parent.appendChild(fallback);
              }
            }}
            onClick={() => handleProductClick(product)}
          />
          <div className="absolute top-4 right-4 bg-gray-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {product.ageTag}
          </div>
          <div className={`absolute top-4 left-4 text-white px-3 py-1 rounded-full text-sm font-semibold ${
            product.category === 'Premium Series' || product.category === 'Premium Adult' 
              ? 'bg-gradient-to-r from-orange-500 to-red-500' 
              : 'bg-green-500'
          }`}>
            {product.category}
          </div>
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold">Out of Stock</span>
            </div>
          )}
        </div>
        
        <div className="p-6">
          <h3 
            className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 cursor-pointer hover:text-orange-500 transition-colors"
            onClick={() => handleProductClick(product)}
          >
            {product.name}
          </h3>
          
          <div className="flex items-center mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                />
              ))}
            </div>
            <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
          </div>
          
          <p className="text-gray-600 mb-4 text-sm line-clamp-2">{product.description}</p>
          
          <div className="flex flex-wrap gap-1 mb-4">
            {product.weights.map((weight, index) => (
              <span key={index} className="bg-orange-100 text-orange-700 px-2 py-1 rounded text-xs font-medium">
                {weight}
              </span>
            ))}
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-orange-500">{product.price}</span>
            <button 
              onClick={() => handleProductClick(product)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full transition-colors duration-200 font-semibold text-sm"
              disabled={!product.inStock}
            >
              {product.inStock ? 'View Details' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-orange-500 transition-colors duration-200 mr-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to All Products</span>
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{categoryName}</h1>
            <p className="text-gray-600 mt-1">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} available
            </p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="name">Sort by Name</option>
              <option value="rating">Sort by Rating</option>
              <option value="reviews">Sort by Reviews</option>
            </select>

            {/* Weight Filter */}
            <select
              value={weightFilter}
              onChange={(e) => setWeightFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="all">All Sizes</option>
              <option value="1KG">1KG</option>
              <option value="2KG">2KG</option>
              <option value="4KG">4KG</option>
              <option value="10KG">10KG</option>
              <option value="20KG">20KG</option>
            </select>

            {/* View Mode */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex-1 p-2 rounded text-center ${viewMode === 'grid' ? 'bg-white shadow' : ''}`}
              >
                <Grid className="w-4 h-4 mx-auto" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`flex-1 p-2 rounded text-center ${viewMode === 'list' ? 'bg-white shadow' : ''}`}
              >
                <List className="w-4 h-4 mx-auto" />
              </button>
            </div>
          </div>
        </div>

        {/* Products */}
        {filteredProducts.length > 0 ? (
          <div className={
            viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : "space-y-6"
          }>
            {filteredProducts.map(renderProductCard)}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      <ProductDetails 
        product={selectedProduct}
        isOpen={isDetailsOpen}
        onClose={handleCloseDetails}
      />
    </div>
  );
};

export default CategoryPage;