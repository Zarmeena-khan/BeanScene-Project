'use client';

import React from 'react';
import Image from 'next/image';
import { Star, Users, Award, BookOpen } from 'lucide-react';
import Badge from '@/components/ui/Badge';

export default function CommunityPage() {
  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Coffee Enthusiast',
      rating: 5,
      quote:
        'BeanScene completely transformed how I brew coffee at home. The community is so welcoming!',
      avatar: 'SC',
    },
    {
      name: 'Ahmed Hassan',
      role: 'Professional Barista',
      rating: 5,
      quote:
        'Amazing Pakistani coffee section. My customers love the Cardamom Chai Latte now!',
      avatar: 'AH',
    },
    {
      name: 'Maya Patel',
      role: 'Home Brewer',
      rating: 5,
      quote:
        'The saving feature and community reviews are game-changers. Highly recommended!',
      avatar: 'MP',
    },
    {
      name: 'James Wilson',
      role: 'Coffee Roaster',
      rating: 5,
      quote:
        'Great platform for sharing brewing techniques and learning from other coffee lovers.',
      avatar: 'JW',
    },
  ];

  const topBrewers = [
    { name: 'Alex Kim', badges: ['Expert', 'Contributor'], recipes: 24 },
    { name: 'Nina Sharma', badges: ['Expert', 'Mentor'], recipes: 18 },
    { name: 'Marcus Brown', badges: ['Contributor'], recipes: 15 },
    { name: 'Sofia Mendez', badges: ['Expert'], recipes: 22 },
  ];

  return (
    <div className="min-h-screen bg-bg-cream">
      {/* Hero */}
      <section className="bg-brown-dark text-cream py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-playfair text-5xl md:text-6xl mb-4">The Community</h1>
          <p className="text-xl text-cream text-opacity-90 max-w-2xl mx-auto">
            Connect with coffee lovers worldwide, share your brewing journey, and discover new flavors together.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-bg-cream py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: BookOpen, label: 'Recipes Shared', value: '1,250+' },
              { icon: Users, label: 'Active Members', value: '50K+' },
              { icon: Star, label: 'Reviews', value: '25K+' },
              { icon: Award, label: 'Expert Brewers', value: '500+' },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="bg-surface rounded-2xl p-6 shadow-warm text-center">
                  <Icon size={32} className="text-amber-warm mx-auto mb-3" />
                  <p className="text-3xl font-bold text-brown-dark">{stat.value}</p>
                  <p className="text-sm text-text-warm mt-2">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Reviews */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-playfair text-4xl text-brown-dark mb-12 text-center">
            Latest Reviews
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-surface rounded-2xl p-8 shadow-warm border-2 border-brown-dark"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-brown-mid rounded-full flex items-center justify-center text-cream font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-text-dark">{testimonial.name}</p>
                    <p className="text-xs text-text-warm">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-amber-warm text-amber-warm"
                    />
                  ))}
                </div>

                <p className="text-text-warm italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Brewers */}
      <section className="bg-surface2 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-playfair text-4xl text-brown-dark mb-12 text-center">
            Top Brewers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topBrewers.map((brewer, idx) => (
              <div key={idx} className="bg-surface rounded-2xl p-6 shadow-warm text-center">
                <div className="w-16 h-16 bg-brown-mid text-cream text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-4">
                  {brewer.name[0]}
                </div>
                <h3 className="font-semibold text-brown-dark mb-2">{brewer.name}</h3>
                <div className="flex flex-wrap justify-center gap-2 mb-3">
                  {brewer.badges.map((badge, bidx) => (
                    <Badge key={bidx} variant="amber" size="sm">
                      {badge}
                    </Badge>
                  ))}
                </div>
                <p className="text-sm text-text-warm">
                  <span className="font-bold text-brown-dark">{brewer.recipes}</span> recipes
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-brown-dark text-cream py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-playfair text-4xl md:text-5xl mb-4">
            Share Your Brew
          </h2>
          <p className="text-lg text-cream text-opacity-90 max-w-2xl mx-auto mb-8">
            Have a favorite recipe? Share it with the BeanScene community and inspire other coffee lovers!
          </p>
          <button className="px-8 py-3 bg-amber-warm text-brown-dark rounded-lg hover:bg-opacity-90 transition-all font-semibold inline-flex items-center gap-2">
            Submit a Recipe
            <Star size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
