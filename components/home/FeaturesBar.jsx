'use client';

import React from 'react';
import { Coffee, Truck, Award, Heart } from 'lucide-react';

export function FeaturesBar() {
  const features = [
    {
      icon: Coffee,
      label: 'Fresh Daily',
      description: 'Roasted fresh every day',
    },
    {
      icon: Truck,
      label: 'Fast Delivery',
      description: '30-45 minutes',
    },
    {
      icon: Award,
      label: 'Premium Beans',
      description: 'Sourced globally',
    },
    {
      icon: Heart,
      label: 'Pakistani Flavors',
      description: 'Authentic desi taste',
    },
  ];

  return (
    <section className="bg-brown-dark py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className={`flex flex-col items-center text-center text-cream py-4 ${
                  idx !== features.length - 1 ? 'lg:border-r border-brown-mid' : ''
                }`}
              >
                <Icon size={32} className="mb-4 text-amber-warm" />
                <h3 className="font-playfair text-xl font-semibold mb-1">
                  {feature.label}
                </h3>
                <p className="text-sm text-cream text-opacity-80">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FeaturesBar;
