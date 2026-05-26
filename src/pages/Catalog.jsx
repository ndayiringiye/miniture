import { useState } from 'react';
import ProductCard from '../components/ProductCard';

const Catalog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products = [
    {
      id: 1,
      name: 'Ana Grey Dining Chair',
      price: 299.99,
      image: '/p1.jpg',
      rating: 5,
      reviews: 12,
      category: 'kitchen'
    },
    {
      id: 2,
      name: 'Natural Wood Dining Chair',
      price: 349.99,
      originalPrice: 449.99,
      image: '/p2.jpg',
      rating: 4,
      reviews: 8,
      badge: 'Sale',
      category: 'kitchen'
    },
    {
      id: 3,
      name: 'Modern Velvet Sofa',
      price: 1299.99,
      image: '/p3.jpg',
      rating: 5,
      reviews: 24,
      category: 'living-room'
    },
    {
      id: 4,
      name: 'Minimalist Coffee Table',
      price: 499.99,
      image: '/p4.jpg',
      rating: 4,
      reviews: 15,
      category: 'living-room'
    },
    {
      id: 5,
      name: 'King Size Bed Frame',
      price: 899.99,
      image: '/p5.jpg',
      rating: 5,
      reviews: 18,
      category: 'bedroom'
    },
    {
      id: 6,
      name: 'Kids Study Desk',
      price: 249.99,
      image: '/p6.jpg',
      rating: 4,
      reviews: 9,
      category: 'kids'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'living-room', name: 'Living Room' },
    { id: 'bedroom', name: 'Bedroom' },
    { id: 'kitchen', name: 'Kitchen' },
    { id: 'kids', name: 'Kids Room' }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">Our Catalog</h1>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-4 mb-8">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-6 py-2 rounded-full font-medium transition ${
              selectedCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Catalog;
