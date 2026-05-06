'use client';

import React from 'react';
import { BookOpen, Users, Star, Award } from 'lucide-react';

export function CommunityStats() {
  const stats = [
    { icon: BookOpen, label: 'Recipes', value: '150+' },
    { icon: Users, label: 'Members', value: '50K+' },
    { icon: Star, label: 'Reviews', value: '200+' },
    { icon: Award, label: 'Experts', value: '30+' },
  ];

  return (
    <section className="bg-brown-dark py-20 md:py-28 relative">
      {/* Subtle coffee bean pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 20c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10zm0 2c4.4 0 8 3.6 8 8s-3.6 8-8 8-8-3.6-8-8 3.6-8 8-8z' fill='%23FDF6EC' fill-opacity='1'/%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px'
      }} />

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="font-playfair text-4xl md:text-5xl text-cream text-center mb-12">
          The Community
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-cream rounded-xl p-6 text-center animate-fadeUp border-2 border-cream/20 hover:border-amber-warm transition-all duration-300 shadow-lg hover:shadow-xl group cursor-pointer"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Input/Search field styling */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b-2 border-brown-dark/10">
                  <Icon size={24} className="text-amber-warm group-hover:scale-110 transition-transform" />
                  <div className="w-2 h-2 rounded-full bg-amber-warm animate-pulse" />
                </div>

                <p className="text-4xl font-playfair font-bold text-brown-dark mb-2">
                  {stat.value}
                </p>
                <p className="text-text-warm text-sm font-medium uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CommunityStats;
