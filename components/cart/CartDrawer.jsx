'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import Button from '@/components/ui/Button';

export function CartDrawer({ isOpen, onClose }) {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed bottom-0 md:right-0 md:top-0 left-0 md:left-auto h-[85vh] md:h-full w-full md:max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slideInRight md:animate-slideInRight rounded-t-2xl md:rounded-none">
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-200">
          <div className="flex items-center gap-2 md:gap-3">
            <ShoppingBag size={20} className="text-brown-dark md:hidden" />
            <ShoppingBag size={24} className="text-brown-dark hidden md:block" />
            <h2 className="font-playfair text-xl md:text-2xl text-brown-dark">
              Your Cart
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X size={24} className="text-brown-dark" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={48} className="text-gray-300 mb-4 md:hidden" />
              <ShoppingBag size={64} className="text-gray-300 mb-4 hidden md:block" />
              <p className="text-base md:text-lg text-text-warm mb-2">Your cart is empty</p>
              <p className="text-sm text-text-warm/70">Add some delicious coffee to get started!</p>
            </div>
          ) : (
            <div className="space-y-3 md:space-y-4">
              {cart.map((item) => (
                <div
                  key={item.cartItemId}
                  className="flex gap-3 md:gap-4 p-3 md:p-4 bg-surface2 rounded-xl"
                >
                  {/* Image */}
                  <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden flex-shrink-0">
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

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-playfair font-semibold text-brown-dark text-sm md:text-base mb-1 truncate">
                      {item.name}
                    </h3>
                    {item.selectedSize && (
                      <p className="text-xs text-text-warm mb-2">
                        Size: {item.selectedSize}
                      </p>
                    )}

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 md:gap-3">
                      <div className="flex items-center gap-1 md:gap-2 bg-white rounded-lg border border-brown-dark/20">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="p-2 hover:bg-gray-100 rounded-l-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                        >
                          <Minus size={14} className="text-brown-dark" />
                        </button>
                        <span className="text-sm font-medium text-brown-dark w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="p-2 hover:bg-gray-100 rounded-r-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                        >
                          <Plus size={14} className="text-brown-dark" />
                        </button>
                      </div>

                      <span className="text-sm md:text-base font-semibold text-brown-dark">
                        PKR {item.itemPrice * item.quantity}
                      </span>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.cartItemId)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors self-start min-h-[44px] min-w-[44px] flex items-center justify-center"
                  >
                    <Trash2 size={18} className="text-red-500" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-gray-200 p-4 md:p-6 space-y-3 md:space-y-4">
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="text-base md:text-lg font-medium text-text-warm">Subtotal</span>
              <span className="text-xl md:text-2xl font-playfair font-bold text-brown-dark">
                PKR {cartTotal}
              </span>
            </div>

            {/* Delivery Info */}
            <p className="text-xs text-text-warm text-center">
              Delivery charges apply. Free delivery above PKR 1,500
            </p>

            {/* Checkout Button */}
            <Link href="/checkout" onClick={onClose}>
              <Button variant="primary" size="full" className="min-h-[44px]">
                Proceed to Order ({cartCount} items)
              </Button>
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

export default CartDrawer;
