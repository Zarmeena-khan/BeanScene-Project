'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ShoppingBag, Check, MapPin, Phone, Mail, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import Button from '@/components/ui/Button';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    instructions: '',
    paymentMethod: 'cod'
  });

  const deliveryFee = cartTotal >= 1500 ? 0 : 99;
  const total = cartTotal + deliveryFee;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate order placement
    setTimeout(() => {
      const orderNum = `BS${Date.now().toString().slice(-8)}`;
      setOrderNumber(orderNum);
      setOrderPlaced(true);
      clearCart();
      setIsSubmitting(false);
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-bg-cream flex items-center justify-center py-20">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-green-600" />
            </div>

            <h1 className="font-playfair text-4xl text-brown-dark mb-4">
              Order Confirmed!
            </h1>

            <p className="text-xl text-text-warm mb-2">
              Your brew is on the way! ☕
            </p>

            <div className="bg-surface2 rounded-xl p-6 my-8">
              <p className="text-sm text-text-warm mb-2">Order Number</p>
              <p className="text-2xl font-playfair font-bold text-brown-dark">
                {orderNumber}
              </p>
            </div>

            <p className="text-text-warm mb-8">
              We've sent a confirmation to {formData.email}. Your order will be delivered to {formData.address} within 30-45 minutes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
                onClick={() => router.push('/')}
              >
                Back to Home
              </Button>
              <Button
                variant="secondary"
                onClick={() => router.push('/menu')}
              >
                Order Again
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-bg-cream flex items-center justify-center py-20">
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <ShoppingBag size={64} className="text-gray-300 mx-auto mb-4" />
          <h1 className="font-playfair text-3xl text-brown-dark mb-4">
            Your cart is empty
          </h1>
          <p className="text-text-warm mb-8">
            Add some delicious coffee to get started!
          </p>
          <Button variant="primary" onClick={() => router.push('/menu')}>
            View Menu
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-cream py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <h1 className="font-playfair text-4xl md:text-5xl text-brown-dark mb-8 text-center">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-8 shadow-warm space-y-6">
              <h2 className="font-playfair text-2xl text-brown-dark mb-4">
                Delivery Information
              </h2>

              {/* Full Name */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-brown-dark mb-2">
                  <User size={16} className="text-amber-warm" />
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all"
                />
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-brown-dark mb-2">
                    <Phone size={16} className="text-amber-warm" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="03XX-XXXXXXX"
                    required
                    className="w-full px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-brown-dark mb-2">
                    <Mail size={16} className="text-amber-warm" />
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-brown-dark mb-2">
                  <MapPin size={16} className="text-amber-warm" />
                  Delivery Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="House # 123, Street Name, Area"
                  required
                  className="w-full px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all"
                />
              </div>

              {/* City */}
              <div>
                <label className="text-sm font-semibold text-brown-dark mb-2 block">
                  City
                </label>
                <select
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all"
                >
                  <option value="">Select City</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                </select>
              </div>

              {/* Special Instructions */}
              <div>
                <label className="text-sm font-semibold text-brown-dark mb-2 block">
                  Special Instructions (Optional)
                </label>
                <textarea
                  name="instructions"
                  value={formData.instructions}
                  onChange={handleChange}
                  placeholder="Any special requests for your order..."
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent transition-all resize-none"
                />
              </div>

              {/* Payment Method */}
              <div>
                <h3 className="font-playfair text-xl text-brown-dark mb-4">
                  Payment Method
                </h3>

                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border-2 border-brown-dark/20 rounded-xl cursor-pointer hover:bg-surface2 transition-all">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleChange}
                      className="w-5 h-5 text-amber-warm"
                    />
                    <div>
                      <p className="font-semibold text-brown-dark">Cash on Delivery</p>
                      <p className="text-sm text-text-warm">Pay when you receive your order</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl cursor-not-allowed opacity-50">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      disabled
                      className="w-5 h-5"
                    />
                    <div>
                      <p className="font-semibold text-gray-500">Card Payment</p>
                      <p className="text-sm text-gray-400">Coming soon</p>
                    </div>
                  </label>
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-warm sticky top-24">
              <h2 className="font-playfair text-2xl text-brown-dark mb-4">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.cartItemId} className="flex gap-3">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400'
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-brown-dark text-sm truncate">
                        {item.name}
                      </p>
                      {item.selectedSize && (
                        <p className="text-xs text-text-warm">Size: {item.selectedSize}</p>
                      )}
                      <p className="text-sm text-brown-dark">
                        {item.quantity} × PKR {item.itemPrice}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-text-warm">
                  <span>Subtotal</span>
                  <span>PKR {cartTotal}</span>
                </div>
                <div className="flex justify-between text-text-warm">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? 'FREE' : `PKR ${deliveryFee}`}</span>
                </div>
                {cartTotal >= 1500 && (
                  <p className="text-xs text-green-600">
                    🎉 You got free delivery!
                  </p>
                )}
                <div className="flex justify-between text-xl font-playfair font-bold text-brown-dark pt-3 border-t border-gray-200">
                  <span>Total</span>
                  <span>PKR {total}</span>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="full"
                className="mt-6"
                disabled={isSubmitting}
                onClick={handleSubmit}
              >
                {isSubmitting ? 'Placing Order...' : 'Place Order'}
              </Button>

              <p className="text-xs text-text-warm text-center mt-4">
                Delivery time: 30-45 minutes
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
