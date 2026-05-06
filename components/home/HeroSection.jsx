'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Users, ShoppingBag } from 'lucide-react';
import Button from '@/components/ui/Button';

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] md:min-h-screen pt-16 md:pt-20 pb-10 md:pb-12 flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1600&q=80"
          alt="Coffee background"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl animate-fadeUp">
          {/* Left Content */}
          <div className="space-y-4 md:space-y-6">
            <div className="text-xs md:text-sm font-lato font-semibold text-amber-warm tracking-widest uppercase">
              Premium Coffee Delivered
            </div>

            <h1 className="font-playfair text-4xl md:text-5xl lg:text-7xl leading-tight text-cream">
              Your Perfect Cup, Delivered
            </h1>

            <p className="font-dancing text-xl md:text-2xl lg:text-3xl text-cream/90">
              Order Premium Coffee Online
            </p>

            <p className="text-sm md:text-base lg:text-lg text-cream/80 leading-relaxed max-w-lg">
              Fresh daily, fast delivery, and authentic Pakistani flavors. Order handcrafted coffee drinks, premium beans, and brewing equipment from BeanScene.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4">
              <Link href="/menu" className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto min-h-[44px]">
                  View Menu
                  <ArrowRight size={20} />
                </Button>
              </Link>
            </div>

            {/* Trust Row */}
            <div className="grid grid-cols-2 md:flex md:flex-wrap gap-4 md:gap-6 pt-6 md:pt-8 border-t border-cream/20">
              <div className="flex items-center gap-2">
                <Star size={18} className="text-amber-warm fill-amber-warm" />
                <span className="text-xs md:text-sm font-medium text-cream">4.9 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={18} className="text-amber-warm" />
                <span className="text-xs md:text-sm font-medium text-cream">10K+ Orders</span>
              </div>
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} className="text-amber-warm" />
                <span className="text-xs md:text-sm font-medium text-cream">Fast Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
