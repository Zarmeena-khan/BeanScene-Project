'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { products, productCategories } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/hooks/useFavorites';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(product.id);

  const handleAddToCart = () => {
    addToCart(product, null, 1);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-warm hover:shadow-xl transition-all duration-300 animate-fadeUp relative">
      {/* Out of Stock Overlay */}
      {!product.inStock && (
        <div className="absolute inset-0 bg-black/60 z-10 flex items-center justify-center rounded-2xl">
          <span className="bg-red-500 text-white px-6 py-3 rounded-lg font-bold text-lg">
            Out of Stock
          </span>
        </div>
      )}

      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-surface2">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'
          }}
        />

        {/* Category Badge */}
        <Badge variant="brown" size="sm" className="absolute top-3 left-3 bg-brown-dark text-cream">
          {product.category}
        </Badge>

        {/* Favorite Button */}
        <button
          onClick={() => toggleFavorite(product.id)}
          className="absolute top-3 right-3 p-2 bg-cream rounded-full hover:bg-amber-warm transition-colors"
        >
          <Heart
            size={18}
            className={favorite ? 'fill-red-500 text-red-500' : 'text-brown-dark'}
          />
        </button>

        {/* Discount Badge */}
        {product.originalPrice && (
          <Badge variant="brown" size="sm" className="absolute bottom-3 left-3 bg-red-500 text-white">
            Save PKR {product.originalPrice - product.price}
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        <div>
          <h3 className="font-playfair text-xl font-semibold text-brown-dark mb-2">
            {product.name}
          </h3>
          <p className="text-sm text-text-warm line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <Star size={16} className="text-amber-warm fill-amber-warm" />
          <span className="text-sm font-medium text-brown-dark">{product.rating}</span>
          <span className="text-xs text-text-warm">({product.reviews} reviews)</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-2xl font-playfair font-bold text-brown-dark">
            PKR {product.price}
          </span>
          {product.originalPrice && (
            <span className="text-lg text-text-warm line-through">
              PKR {product.originalPrice}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          variant="primary"
          size="full"
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          <ShoppingBag size={18} />
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-bg-cream">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brown-dark to-brown-mid py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 20c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10zm0 2c4.4 0 8 3.6 8 8s-3.6 8-8 8-8-3.6-8-8 3.6-8 8-8z' fill='%23FDF6EC' fill-opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />

        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-playfair text-5xl md:text-6xl text-cream mb-4">
            Coffee Shop
          </h1>
          <p className="text-lg text-cream/80 max-w-2xl mx-auto">
            Premium coffee beans, brewing equipment, and merchandise. Everything you need for the perfect cup.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto py-4 scrollbar-hide">
            {productCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-brown-dark text-cream'
                    : 'bg-surface2 text-brown-dark hover:bg-brown-dark/10'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map((product, idx) => (
              <div key={product.id} style={{ animationDelay: `${idx * 50}ms` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-lg text-text-warm">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
