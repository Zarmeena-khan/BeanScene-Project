'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Search, Heart, MessageCircle, ShoppingBag } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';
import { useCart } from '@/context/CartContext';
import { useChat } from '@/context/ChatContext';
import Button from '@/components/ui/Button';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { SearchBar } from '@/components/search/SearchBar';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { favoritesCount } = useFavorites();
  const { cartCount } = useCart();
  const { openChat } = useChat();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Menu', href: '/menu' },
    { label: 'Community', href: '/community' },
    { label: 'About', href: '/about' },
  ];

  return (
    <>
      <nav
        className={`sticky top-0 z-50 bg-brown-dark transition-shadow duration-300 ${
          isScrolled ? 'shadow-warm' : ''
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link
              href="/"
              className="text-xl md:text-2xl font-dancing font-bold text-cream hover:text-amber-warm transition-colors"
            >
              BeanScene
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-cream hover:text-amber-warm transition-colors border-b-2 border-transparent hover:border-amber-warm pb-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 md:gap-4">
              {/* Search */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-brown-mid text-cream transition-colors"
              >
                <Search size={20} />
              </button>

              {/* Favorites */}
              <Link
                href="/favorites"
                className="relative flex items-center justify-center w-10 h-10 rounded-lg hover:bg-brown-mid text-cream transition-colors"
              >
                <Heart size={20} />
                {favoritesCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-warm text-brown-dark text-xs font-bold rounded-full flex items-center justify-center">
                    {favoritesCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center justify-center w-10 h-10 rounded-lg hover:bg-brown-mid text-cream transition-colors"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-warm text-brown-dark text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Chat Button - Desktop */}
              <button
                onClick={openChat}
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-amber-warm text-brown-dark rounded-lg hover:bg-opacity-90 transition-all font-medium"
              >
                <MessageCircle size={18} />
                Bean Buddy
              </button>

              {/* Chat Button - Mobile (Icon Only) */}
              <button
                onClick={openChat}
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-brown-mid text-cream transition-colors"
              >
                <MessageCircle size={20} />
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-brown-mid text-cream transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu - Full Screen Overlay */}
          {isMenuOpen && (
            <div className="md:hidden fixed inset-0 bg-brown-dark z-50 flex flex-col items-center justify-center">
              {/* Close Button */}
              <button
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-lg hover:bg-brown-mid text-cream transition-colors"
              >
                <X size={28} />
              </button>

              {/* Logo */}
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="text-4xl font-dancing font-bold text-cream mb-12"
              >
                BeanScene
              </Link>

              {/* Navigation Links */}
              <div className="flex flex-col items-center gap-8">
                {navLinks.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-2xl font-medium text-cream hover:text-amber-warm transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Bean Buddy Button */}
                <button
                  onClick={() => {
                    openChat();
                    setIsMenuOpen(false);
                  }}
                  className="mt-4 flex items-center gap-3 px-8 py-4 bg-amber-warm text-brown-dark rounded-lg hover:bg-opacity-90 transition-all font-medium text-lg"
                >
                  <MessageCircle size={22} />
                  Bean Buddy
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <SearchBar onClose={() => setIsSearchOpen(false)} />
        )}
      </nav>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

export default Navbar;

