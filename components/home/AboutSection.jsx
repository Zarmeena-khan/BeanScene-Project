'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';

export function AboutSection() {
  return (
    <section className="bg-gradient-to-b from-bg-cream to-surface2 py-20 md:py-28 relative">
      {/* Subtle coffee bean pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 20c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10zm0 2c4.4 0 8 3.6 8 8s-3.6 8-8 8-8-3.6-8-8 3.6-8 8-8z' fill='%236B3A2A' fill-opacity='1'/%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px'
      }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-6 animate-fadeUp">
            <div className="inline-block">
              <h2 className="font-playfair text-4xl md:text-5xl text-brown-dark mb-2">
                About the Vibe
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-amber-warm to-brown-mid rounded-full" />
            </div>

            <div className="space-y-4 text-text-warm text-lg leading-relaxed">
              <p>
                BeanScene was born from a simple passion: coffee. We believe every cup tells a unique story—of the beans, the craftsmanship, and the moment you pause to enjoy it.
              </p>
              <p>
                Our mission is to make specialty coffee accessible to everyone. Whether you're a seasoned barista or just discovering espresso, we have recipes, guides, and a community ready to support your coffee journey.
              </p>
              <p>
                From traditional Turkish coffee to innovative cold brews, from Pakistani cardamom chai lattes to Italian affogatos, we celebrate the global language of coffee culture.
              </p>
            </div>

            <Link href="#story" className="inline-block pt-4">
              <Button variant="primary" size="md">
                Our Story
                <ArrowRight size={18} />
              </Button>
            </Link>
          </div>

          {/* Right Image - Cafe Interior */}
          <div className="relative h-96 lg:h-full min-h-[500px] rounded-2xl overflow-hidden shadow-2xl animate-slideInRight group">
            <Image
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&q=80"
              alt="Coffee cafe interior"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/40 to-transparent" />

            {/* Floating Stat Card */}
            <div className="absolute bottom-6 right-6 bg-brown-dark/90 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border-2 border-amber-warm">
              <div className="text-center">
                <p className="text-3xl font-playfair font-bold text-cream">
                  10K+
                </p>
                <p className="text-sm text-cream/80 mt-1">Active Brewers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
