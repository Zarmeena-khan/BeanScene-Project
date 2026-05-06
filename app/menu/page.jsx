'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Heart, Star } from 'lucide-react';
import { menuItems, categories } from '@/data/menuItems';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/hooks/useFavorites';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

function MenuCard({ item }) {
  const [selectedSize, setSelectedSize] = useState('Medium');
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(item.id);

  const handleAddToCart = () => {
    addToCart(item, selectedSize, 1);
  };

  const currentPrice = item.price[selectedSize.toLowerCase()];

  return (
    <div className="group bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-warm hover:shadow-xl transition-all duration-300 animate-fadeUp">
      {/* Image */}
      <div className="relative h-48 md:h-56 overflow-hidden bg-surface2">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'
          }}
        />

        {/* Bestseller Badge */}
        {item.isBestseller && (
          <Badge variant="brown" size="sm" className="absolute top-2 md:top-3 left-2 md:left-3 bg-amber-warm text-brown-dark">
            Bestseller
          </Badge>
        )}

        {/* Favorite Button */}
        <button
          onClick={() => toggleFavorite(item.id)}
          className="absolute top-2 md:top-3 right-2 md:right-3 p-2 bg-cream rounded-full hover:bg-amber-warm transition-colors"
        >
          <Heart
            size={18}
            className={favorite ? 'fill-red-500 text-red-500' : 'text-brown-dark'}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 md:p-5 space-y-3 md:space-y-4">
        <div>
          <h3 className="font-playfair text-lg md:text-xl font-semibold text-brown-dark mb-1 md:mb-2">
            {item.name}
          </h3>
          <p className="text-xs md:text-sm text-text-warm line-clamp-2">
            {item.description}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <Star size={16} className="text-amber-warm fill-amber-warm" />
          <span className="text-xs md:text-sm font-medium text-brown-dark">{item.rating}</span>
          <span className="text-xs text-text-warm">({item.reviews} reviews)</span>
        </div>

        {/* Size Selector */}
        <div>
          <p className="text-xs font-medium text-text-warm mb-2">Select Size</p>
          <div className="flex gap-2">
            {item.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`flex-1 py-2 px-2 md:px-3 rounded-lg text-sm font-medium transition-all min-h-[44px] ${
                  selectedSize === size
                    ? 'bg-brown-dark text-cream'
                    : 'border border-brown-dark text-brown-dark hover:bg-brown-dark/10'
                }`}
              >
                {size[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-xl md:text-2xl font-playfair font-bold text-brown-dark">
            PKR {currentPrice}
          </span>
        </div>

        {/* Add to Cart Button */}
        <Button
          variant="primary"
          size="full"
          onClick={handleAddToCart}
          className="min-h-[44px]"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-bg-cream">
      {/* Hero Section */}
      <section className="bg-brown-dark py-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 20c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10zm0 2c4.4 0 8 3.6 8 8s-3.6 8-8 8-8-3.6-8-8 3.6-8 8-8z' fill='%23FDF6EC' fill-opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />

        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="font-playfair text-4xl md:text-5xl text-cream mb-2">
            Our Menu
          </h1>
          <p className="text-base text-cream/80 max-w-2xl mx-auto">
            Handcrafted coffee drinks made with premium beans. Order online for delivery or pickup.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 md:gap-4 overflow-x-auto py-3 md:py-4 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 md:px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all text-sm md:text-base min-h-[44px] ${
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

      {/* Menu Grid */}
      <section className="py-10 md:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            {filteredItems.map((item, idx) => (
              <div key={item.id} style={{ animationDelay: `${idx * 50}ms` }}>
                <MenuCard item={item} />
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-base md:text-lg text-text-warm">No items found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
