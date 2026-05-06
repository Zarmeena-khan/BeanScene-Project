'use client';

import React from 'react';
import Link from 'next/link';
import { Coffee, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brown-dark text-cream py-10 md:py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8 mb-6 md:mb-8">
          {/* Brand */}
          <div className="lg:col-span-1 text-center md:text-left">
            <div className="flex items-center gap-2 mb-3 md:mb-4 justify-center md:justify-start">
              <Coffee className="text-amber-warm" size={24} />
              <span className="text-xl md:text-2xl font-dancing font-bold">BeanScene</span>
            </div>
            <p className="text-cream text-opacity-80 text-sm">
              Your Perfect Cup, Delivered. Premium coffee at your doorstep.
            </p>
          </div>

          {/* Menu */}
          <div className="text-center md:text-left">
            <h3 className="font-playfair text-base md:text-lg mb-3 md:mb-4">Menu</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/menu" className="hover:text-amber-warm transition-colors">
                  All Drinks
                </Link>
              </li>
              <li>
                <Link href="/menu?category=Hot Coffee" className="hover:text-amber-warm transition-colors">
                  Hot Coffee
                </Link>
              </li>
              <li>
                <Link href="/menu?category=Cold Coffee" className="hover:text-amber-warm transition-colors">
                  Cold Coffee
                </Link>
              </li>
              <li>
                <Link href="/menu?category=Specialty" className="hover:text-amber-warm transition-colors">
                  Specialty
                </Link>
              </li>
              <li>
                <Link href="/menu?category=Pakistani Special" className="hover:text-amber-warm transition-colors">
                  Pakistani Special
                </Link>
              </li>
            </ul>
          </div>

          {/* Shop */}
          <div className="text-center md:text-left">
            <h3 className="font-playfair text-base md:text-lg mb-3 md:mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products" className="hover:text-amber-warm transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products?category=Coffee Beans" className="hover:text-amber-warm transition-colors">
                  Coffee Beans
                </Link>
              </li>
              <li>
                <Link href="/products?category=Equipment" className="hover:text-amber-warm transition-colors">
                  Equipment
                </Link>
              </li>
              <li>
                <Link href="/products?category=Merchandise" className="hover:text-amber-warm transition-colors">
                  Merchandise
                </Link>
              </li>
              <li>
                <Link href="/products?category=Gift Sets" className="hover:text-amber-warm transition-colors">
                  Gift Sets
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div className="text-center md:text-left">
            <h3 className="font-playfair text-base md:text-lg mb-3 md:mb-4">Help</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/checkout" className="hover:text-amber-warm transition-colors">
                  Order Now
                </Link>
              </li>
              <li>
                <Link href="/favorites" className="hover:text-amber-warm transition-colors">
                  My Favorites
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-amber-warm transition-colors">
                  Delivery Info
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-warm transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="mailto:hello@beanscene.com" className="hover:text-amber-warm transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="text-center md:text-left">
            <h3 className="font-playfair text-base md:text-lg mb-3 md:mb-4">Follow Us</h3>
            <div className="flex gap-3 md:gap-4 mb-4 md:mb-6 justify-center md:justify-start">
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 bg-brown-mid rounded-full flex items-center justify-center hover:bg-amber-warm transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 bg-brown-mid rounded-full flex items-center justify-center hover:bg-amber-warm transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 md:w-12 md:h-12 bg-brown-mid rounded-full flex items-center justify-center hover:bg-amber-warm transition-colors">
                <Twitter size={18} />
              </a>
            </div>
            <ul className="space-y-2 text-sm text-cream text-opacity-80">
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Phone size={14} />
                <span>0300-1234567</span>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <MapPin size={14} />
                <span>Karachi, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-brown-mid my-6 md:my-8"></div>

        {/* Bottom */}
        <div className="text-center text-xs md:text-sm text-cream text-opacity-70">
          <p>&copy; {currentYear} BeanScene. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
