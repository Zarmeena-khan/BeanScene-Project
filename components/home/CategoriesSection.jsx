'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export function CategoriesSection() {
  const categories = [
    {
      name: 'Hot Coffee',
      count: '8 drinks',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80',
      href: '/menu?category=Hot Coffee'
    },
    {
      name: 'Cold Coffee',
      count: '4 drinks',
      image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&q=80',
      href: '/menu?category=Cold Coffee'
    },
    {
      name: 'Specialty',
      count: '5 drinks',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80',
      href: '/menu?category=Specialty'
    },
    {
      name: 'Pakistani Special',
      count: '2 drinks',
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&q=80',
      href: '/menu?category=Pakistani Special'
    }
  ];

  return (
    <section className="bg-bg-cream py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-brown-dark mb-3 md:mb-4">
            What Are You Craving?
          </h2>
          <div className="h-1 w-20 md:w-24 bg-gradient-to-r from-amber-warm to-brown-mid rounded-full mx-auto" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {categories.map((category, idx) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative h-36 md:h-56 lg:h-64 rounded-xl md:rounded-2xl overflow-hidden shadow-warm hover:shadow-xl transition-all duration-300 animate-fadeUp"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Background Image */}
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'
                }}
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-3 md:p-6">
                <h3 className="font-playfair text-lg md:text-2xl lg:text-3xl font-bold text-cream mb-1 md:mb-2">
                  {category.name}
                </h3>
                <p className="text-cream/80 text-xs md:text-sm mb-2 md:mb-4">{category.count}</p>
                <div className="hidden md:flex items-center gap-2 text-amber-warm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoriesSection;
