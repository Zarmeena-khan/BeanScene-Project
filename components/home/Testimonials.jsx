'use client';

import React from 'react';
import { Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Verified Customer',
      rating: 5,
      quote:
        'Best coffee delivery in Karachi! The Cardamom Chai Latte is absolutely perfect. Fast delivery and always fresh. Highly recommend!',
      initials: 'SC',
    },
    {
      name: 'Ahmed Hassan',
      role: 'Verified Customer',
      rating: 5,
      quote:
        'I order from BeanScene every morning. The Cold Brew is amazing and the delivery is super quick. Love the Pakistani special drinks!',
      initials: 'AH',
    },
    {
      name: 'Maya Patel',
      role: 'Verified Customer',
      rating: 5,
      quote:
        'Great quality coffee at reasonable prices. The Caramel Latte is my favorite. Customer service is excellent and packaging is always perfect.',
      initials: 'MP',
    },
  ];

  return (
    <section className="bg-bg-cream py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-brown-dark text-center mb-8 md:mb-12">
          Voices from the Grind
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-warm border-2 border-brown-dark/20 hover:border-amber-warm transition-all duration-300 animate-fadeUp"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Avatar */}
              <div className="flex items-center gap-3 mb-4 md:mb-6">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-brown-dark to-brown-mid rounded-full flex items-center justify-center text-cream font-bold text-base md:text-lg shadow-md">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-semibold text-brown-dark font-playfair text-base md:text-lg">{testimonial.name}</p>
                  <p className="text-xs md:text-sm text-amber-warm font-medium">{testimonial.role}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-3 md:mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-amber-warm text-amber-warm md:hidden"
                  />
                ))}
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-amber-warm text-amber-warm hidden md:block"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm md:text-base text-text-warm font-lato leading-relaxed">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
