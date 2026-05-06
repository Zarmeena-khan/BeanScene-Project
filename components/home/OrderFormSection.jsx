'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { User, Phone, MapPin, MessageSquare, Check } from 'lucide-react';
import { menuItems } from '@/data/menuItems';
import Button from '@/components/ui/Button';

export function OrderFormSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    coffee: '',
    size: 'Medium',
    quantity: 1,
    address: '',
    instructions: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate order placement
    setTimeout(() => {
      const orderNum = `BS${Math.floor(1000 + Math.random() * 9000)}`;
      setOrderNumber(orderNum);
      setOrderPlaced(true);
      setIsSubmitting(false);

      // Reset form after 3 seconds
      setTimeout(() => {
        setOrderPlaced(false);
        setFormData({
          fullName: '',
          phone: '',
          coffee: '',
          size: 'Medium',
          quantity: 1,
          address: '',
          instructions: ''
        });
      }, 3000);
    }, 1500);
  };

  return (
    <section className="bg-gradient-to-b from-surface2 to-bg-cream py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl text-brown-dark mb-2 md:mb-3">
            Order Your Brew
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-text-warm">
            Fresh coffee delivered to your door
          </p>
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center max-w-6xl mx-auto">
          {/* Left: Coffee Pouring Image - Hidden on Mobile */}
          <div className="hidden lg:block relative h-[600px] rounded-2xl overflow-hidden shadow-2xl group">
            <Image
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80"
              alt="Coffee pouring"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/50 to-transparent" />
          </div>

          {/* Right: Order Form */}
          <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-2xl">
            {orderPlaced ? (
              <div className="text-center py-8 md:py-12">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-brown-dark rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Check size={32} className="text-cream md:hidden" />
                  <Check size={40} className="text-cream hidden md:block" />
                </div>
                <h3 className="font-playfair text-xl md:text-2xl text-brown-dark mb-2">
                  Order Placed!
                </h3>
                <p className="text-base md:text-lg text-text-warm mb-4">
                  Your brew is on the way! ☕
                </p>
                <div className="bg-surface2 rounded-xl p-4 inline-block">
                  <p className="text-xs md:text-sm text-text-warm mb-1">Order Number</p>
                  <p className="text-lg md:text-xl font-playfair font-bold text-brown-dark">
                    #{orderNumber}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                {/* Full Name */}
                <div>
                  <label className="flex items-center gap-2 text-xs md:text-sm font-semibold text-brown-dark mb-2">
                    <User size={14} className="text-amber-warm md:hidden" />
                    <User size={16} className="text-amber-warm hidden md:block" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full px-3 md:px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all text-sm md:text-base min-h-[44px]"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="flex items-center gap-2 text-xs md:text-sm font-semibold text-brown-dark mb-2">
                    <Phone size={14} className="text-amber-warm md:hidden" />
                    <Phone size={16} className="text-amber-warm hidden md:block" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="03XX-XXXXXXX"
                    required
                    className="w-full px-3 md:px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all text-sm md:text-base min-h-[44px]"
                  />
                </div>

                {/* Select Coffee */}
                <div>
                  <label className="text-xs md:text-sm font-semibold text-brown-dark mb-2 block">
                    Select Coffee
                  </label>
                  <select
                    name="coffee"
                    value={formData.coffee}
                    onChange={handleChange}
                    required
                    className="w-full px-3 md:px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all text-sm md:text-base min-h-[44px]"
                  >
                    <option value="">Choose your drink...</option>
                    {menuItems.map((item) => (
                      <option key={item.id} value={item.name}>
                        {item.name} - from PKR {item.price.small}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Size & Quantity */}
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div>
                    <label className="text-xs md:text-sm font-semibold text-brown-dark mb-2 block">
                      Size
                    </label>
                    <select
                      name="size"
                      value={formData.size}
                      onChange={handleChange}
                      className="w-full px-3 md:px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all text-sm md:text-base min-h-[44px]"
                    >
                      <option value="Small">Small</option>
                      <option value="Medium">Medium</option>
                      <option value="Large">Large</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs md:text-sm font-semibold text-brown-dark mb-2 block">
                      Quantity
                    </label>
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      min="1"
                      max="10"
                      required
                      className="w-full px-3 md:px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all text-sm md:text-base min-h-[44px]"
                    />
                  </div>
                </div>

                {/* Delivery Address */}
                <div>
                  <label className="flex items-center gap-2 text-xs md:text-sm font-semibold text-brown-dark mb-2">
                    <MapPin size={14} className="text-amber-warm md:hidden" />
                    <MapPin size={16} className="text-amber-warm hidden md:block" />
                    Delivery Address
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House # 123, Street Name, Area, City"
                    required
                    rows={3}
                    className="w-full px-3 md:px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all resize-none text-sm md:text-base"
                  />
                </div>

                {/* Special Instructions */}
                <div>
                  <label className="flex items-center gap-2 text-xs md:text-sm font-semibold text-brown-dark mb-2">
                    <MessageSquare size={14} className="text-amber-warm md:hidden" />
                    <MessageSquare size={16} className="text-amber-warm hidden md:block" />
                    Special Instructions (Optional)
                  </label>
                  <textarea
                    name="instructions"
                    value={formData.instructions}
                    onChange={handleChange}
                    placeholder="Extra hot, less sugar, etc..."
                    rows={2}
                    className="w-full px-3 md:px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all resize-none text-sm md:text-base"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="full"
                  disabled={isSubmitting}
                  className="bg-brown-dark hover:bg-brown-mid text-cream min-h-[44px]"
                >
                  {isSubmitting ? 'Placing Order...' : 'Place Order Now'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrderFormSection;
