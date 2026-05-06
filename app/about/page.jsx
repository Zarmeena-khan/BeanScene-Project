'use client';

import React from 'react';
import Image from 'next/image';
import { Coffee, Heart, Users, Award, TrendingUp, Package } from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Award,
      title: 'Quality',
      description: 'We source the finest coffee beans from around the world and roast them to perfection for the best flavor.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building connections through coffee. We believe in creating a warm, welcoming space for everyone.',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Every cup is crafted with love and dedication. Coffee is not just our business, it\'s our passion.',
    },
  ];

  const team = [
    {
      name: 'Ahmed Khan',
      role: 'Founder & Head Barista',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    },
    {
      name: 'Sara Ali',
      role: 'Coffee Roaster',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    },
    {
      name: 'Hassan Raza',
      role: 'Operations Manager',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    },
  ];

  const stats = [
    { icon: Users, value: '10K+', label: 'Happy Customers' },
    { icon: Coffee, value: '150+', label: 'Menu Items' },
    { icon: TrendingUp, value: '3 Years', label: 'Experience' },
    { icon: Package, value: '500+', label: 'Daily Orders' },
  ];

  return (
    <div className="min-h-screen bg-bg-cream">
      {/* Hero Section */}
      <section className="relative bg-brown-dark py-16 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80"
            alt="Coffee background"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-cream mb-4 md:mb-6">
              About BeanScene
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-cream/90 leading-relaxed">
              Bringing premium coffee culture to Pakistan, one cup at a time.
              We're passionate about delivering exceptional coffee experiences right to your doorstep.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-10 md:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-4 md:space-y-6">
              <h2 className="font-playfair text-3xl md:text-4xl text-brown-dark">
                Our Story
              </h2>
              <p className="text-sm md:text-base lg:text-lg text-text-warm leading-relaxed">
                BeanScene started in 2023 with a simple mission: to make premium coffee accessible to everyone in Pakistan.
                What began as a small café in Karachi has grown into a beloved online coffee destination.
              </p>
              <p className="text-sm md:text-base lg:text-lg text-text-warm leading-relaxed">
                We believe that great coffee should be convenient. That's why we've built a seamless online ordering
                experience that brings café-quality drinks, fresh beans, and brewing equipment straight to your door.
              </p>
              <p className="text-sm md:text-base lg:text-lg text-text-warm leading-relaxed">
                From traditional Pakistani chai lattes to modern specialty drinks, we blend local flavors with
                international coffee culture to create something truly unique.
              </p>
            </div>

            <div className="relative h-64 md:h-80 lg:h-96 rounded-xl md:rounded-2xl overflow-hidden shadow-warm">
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
                alt="BeanScene Cafe"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-10 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12 lg:mb-16">
            <h2 className="font-playfair text-3xl md:text-4xl text-brown-dark mb-3 md:mb-4">
              Our Values
            </h2>
            <p className="text-sm md:text-base lg:text-lg text-text-warm max-w-2xl mx-auto">
              The principles that guide everything we do at BeanScene
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="bg-surface2 rounded-xl md:rounded-2xl p-6 md:p-8 text-center hover:shadow-warm transition-shadow duration-300"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 bg-brown-dark rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <value.icon size={28} className="text-cream md:hidden" />
                  <value.icon size={32} className="text-cream hidden md:block" />
                </div>
                <h3 className="font-playfair text-xl md:text-2xl text-brown-dark mb-3 md:mb-4">
                  {value.title}
                </h3>
                <p className="text-sm md:text-base text-text-warm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-10 md:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12 lg:mb-16">
            <h2 className="font-playfair text-3xl md:text-4xl text-brown-dark mb-3 md:mb-4">
              Meet Our Team
            </h2>
            <p className="text-sm md:text-base lg:text-lg text-text-warm max-w-2xl mx-auto">
              The passionate people behind your perfect cup
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-warm hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-64 md:h-72 lg:h-80">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'
                    }}
                  />
                </div>
                <div className="p-4 md:p-6 text-center">
                  <h3 className="font-playfair text-lg md:text-xl text-brown-dark mb-1 md:mb-2">
                    {member.name}
                  </h3>
                  <p className="text-sm md:text-base text-text-warm">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-10 md:py-16 lg:py-20 bg-brown-dark">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-amber-warm rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                  <stat.icon size={24} className="text-brown-dark md:hidden" />
                  <stat.icon size={32} className="text-brown-dark hidden md:block" />
                </div>
                <div className="font-playfair text-3xl md:text-4xl text-cream mb-1 md:mb-2">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm lg:text-base text-cream/80">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
