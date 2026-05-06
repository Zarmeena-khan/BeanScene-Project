'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';
import { menuItems } from '@/data/menuItems';
import { products } from '@/data/products';
import Button from '@/components/ui/Button';

export default function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites();

  // Get all items (menu items + products)
  const allItems = [...menuItems, ...products];

  // Filter to get only favorited items
  const favoriteItems = allItems.filter(item => favorites.includes(item.id));

  return (
    <div className="min-h-screen bg-bg-cream py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-playfair text-4xl md:text-5xl text-brown-dark mb-4">
            My Favorites
          </h1>
          <p className="text-lg text-text-warm">
            Your saved coffee drinks and products
          </p>
        </div>

        {/* Favorites Grid */}
        {favoriteItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden shadow-warm hover:shadow-xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-surface2">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'
                    }}
                  />

                  {/* Remove Favorite Button */}
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className="absolute top-3 right-3 p-2 bg-cream rounded-full hover:bg-red-100 transition-colors"
                  >
                    <Heart
                      size={18}
                      className="fill-red-500 text-red-500"
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <h3 className="font-playfair text-lg font-semibold text-brown-dark line-clamp-1">
                    {item.name}
                  </h3>

                  <p className="text-sm text-text-warm line-clamp-2">
                    {item.description}
                  </p>

                  {/* Price */}
                  <div className="text-xl font-playfair font-bold text-brown-dark">
                    {item.price?.small ? (
                      `from PKR ${item.price.small}`
                    ) : (
                      `PKR ${item.price}`
                    )}
                  </div>

                  {/* View Button */}
                  <Link
                    href={item.price?.small ? `/menu` : `/products`}
                    className="inline-flex items-center gap-2 text-amber-warm hover:text-brown-mid font-medium text-sm transition-colors"
                  >
                    View Details
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Empty State
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-surface2 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={48} className="text-text-warm/30" />
            </div>
            <h2 className="font-playfair text-2xl text-brown-dark mb-4">
              No favorites yet!
            </h2>
            <p className="text-text-warm mb-8">
              Browse menu and start adding your favorite coffee drinks
            </p>
            <Link href="/menu">
              <Button variant="primary" size="lg">
                <ShoppingBag size={20} />
                Browse Menu
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
