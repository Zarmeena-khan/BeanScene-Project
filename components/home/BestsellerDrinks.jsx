'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Star, ArrowRight } from 'lucide-react';
import { menuItems } from '@/data/menuItems';
import { useCart } from '@/context/CartContext';
import { useFavorites } from '@/hooks/useFavorites';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

function BestsellerCard({ drink }) {
  const [selectedSize, setSelectedSize] = useState('Medium');
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(drink.id);

  // Map display size to price key
  const getSizeKey = (size) => {
    switch (size) {
      case 'Small': return 'small';
      case 'Medium': return 'medium';
      case 'Large': return 'large';
      default: return 'medium';
    }
  };

  const currentPrice = drink.price[getSizeKey(selectedSize)];

  const handleAddToCart = () => {
    addToCart(drink, selectedSize, 1);
  };

  return (
    <div className="group bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-warm hover:shadow-xl transition-all duration-300 animate-fadeUp">
      {/* Image */}
      <div className="relative h-48 md:h-56 overflow-hidden bg-surface2">
        <Image
          src={drink.image}
          alt={drink.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'
          }}
        />

        {/* Bestseller Badge */}
        <Badge variant="brown" size="sm" className="absolute top-2 md:top-3 left-2 md:left-3 bg-amber-warm text-brown-dark font-bold">
          Bestseller
        </Badge>

        {/* Favorite Button */}
        <button
          onClick={() => toggleFavorite(drink.id)}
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
            {drink.name}
          </h3>
          <p className="text-xs md:text-sm text-text-warm line-clamp-2">
            {drink.description}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <Star size={14} className="text-amber-warm fill-amber-warm md:hidden" />
          <Star size={16} className="text-amber-warm fill-amber-warm hidden md:block" />
          <span className="text-xs md:text-sm font-medium text-brown-dark">{drink.rating}</span>
          <span className="text-xs text-text-warm">({drink.reviews})</span>
        </div>

        {/* Price */}
        <div>
          <p className="text-xs md:text-sm text-text-warm mb-1 md:mb-2">from</p>
          <span className="text-xl md:text-2xl font-playfair font-bold text-brown-dark">
            PKR {currentPrice}
          </span>
        </div>

        {/* Size Selector */}
        <div>
          <p className="text-xs font-medium text-text-warm mb-2">Select Size</p>
          <div className="flex gap-2">
            {['Small', 'Medium', 'Large'].map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-3 py-1 rounded border transition-all duration-200 ${
                  selectedSize === size
                    ? 'bg-brown-dark text-cream border-brown-dark'
                    : 'bg-transparent text-brown-dark border-brown-dark'
                }`}
              >
                {size[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Add to Cart Button */}
        <Button
          variant="primary"
          size="full"
          onClick={handleAddToCart}
          className="bg-brown-dark hover:bg-brown-mid text-cream min-h-[44px]"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
}

export function BestsellerDrinks() {
  const bestsellers = menuItems.filter(item => item.isBestseller).slice(0, 4);

  return (
    <section className="bg-white py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-brown-dark mb-2 md:mb-3">
            Our Bestsellers
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-text-warm">
            Most loved by our customers
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
          {bestsellers.map((drink, idx) => (
            <div key={drink.id} style={{ animationDelay: `${idx * 100}ms` }}>
              <BestsellerCard drink={drink} />
            </div>
          ))}
        </div>

        {/* View Full Menu Button */}
        <div className="text-center">
          <Link href="/menu">
            <Button variant="secondary" size="lg" className="inline-flex items-center gap-2 min-h-[44px] w-full md:w-auto">
              View Full Menu
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default BestsellerDrinks;
