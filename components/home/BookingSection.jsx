'use client';

import React, { useState } from 'react';
import { User, Calendar, Clock, Users } from 'lucide-react';
import Button from '@/components/ui/Button';
import Image from 'next/image';

export function BookingSection() {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    partySize: '2',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', date: '', time: '', partySize: '2' });
    }, 3000);
  };

  return (
    <section className="bg-gradient-to-b from-surface2 to-bg-cream py-20 md:py-28 relative">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brown-mid to-transparent" />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden shadow-2xl group">
            <Image
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80"
              alt="Cafe interior"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/50 to-transparent" />
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl border-t-4 border-amber-warm">
            <div className="mb-8">
              <h2 className="font-playfair text-3xl md:text-4xl text-brown-dark mb-2">
                Reserve Your Scene
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-amber-warm to-brown-mid rounded-full" />
            </div>

            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-4xl text-green-600">✓</div>
                </div>
                <p className="text-xl font-playfair font-semibold text-green-600 mb-2">
                  Booking confirmed!
                </p>
                <p className="text-text-warm">
                  We look forward to serving you.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-brown-dark mb-2">
                    <User size={16} className="text-amber-warm" />
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all"
                  />
                </div>

                {/* Date */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-brown-dark mb-2">
                    <Calendar size={16} className="text-amber-warm" />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all"
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-brown-dark mb-2">
                    <Clock size={16} className="text-amber-warm" />
                    Time
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all"
                  />
                </div>

                {/* Party Size */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-brown-dark mb-2">
                    <Users size={16} className="text-amber-warm" />
                    Party Size
                  </label>
                  <select
                    name="partySize"
                    value={formData.partySize}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all"
                  >
                    {[1, 2, 3, 4, 5, 6].map(size => (
                      <option key={size} value={size}>
                        {size} {size === 1 ? 'Person' : 'People'}
                      </option>
                    ))}
                  </select>
                </div>

                <Button type="submit" variant="primary" size="full" className="mt-6">
                  Book Now
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default BookingSection;
