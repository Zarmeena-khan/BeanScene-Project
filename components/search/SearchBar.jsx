'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { menuItems } from '@/data/menuItems';

export function SearchBar({ onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const searchRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus input when opened
    inputRef.current?.focus();

    // Close on Escape key
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    // Close on click outside
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    // Filter menu items by name and category (case insensitive)
    const filtered = menuItems.filter(item => {
      const searchLower = query.toLowerCase();
      return (
        item.name.toLowerCase().includes(searchLower) ||
        item.category.toLowerCase().includes(searchLower)
      );
    }).slice(0, 6); // Max 6 results

    setResults(filtered);
  }, [query]);

  return (
    <div className="absolute top-full left-0 right-0 bg-white border-2 border-brown-dark rounded-xl shadow-xl z-40 mx-4 mt-2">
      <div className="p-6" ref={searchRef}>
        {/* Search Input */}
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-warm" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for coffee drinks..."
            className="w-full pl-12 pr-12 py-3 border-2 border-brown-dark/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-brown-dark focus:border-transparent text-brown-dark"
          />
          <button
            onClick={onClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-text-warm hover:text-brown-dark transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search Results */}
        {query.trim() !== '' && (
          <div className="mt-4">
            {results.length > 0 ? (
              <div className="bg-white rounded-xl border border-brown-dark/10 max-h-80 overflow-y-auto">
                {results.map((item) => (
                  <Link
                    key={item.id}
                    href="/menu"
                    onClick={onClose}
                    className="flex items-center gap-3 p-3 hover:bg-cream transition-colors border-b border-brown-dark/10 last:border-b-0"
                  >
                    {/* Image */}
                    <div className="relative w-12 h-12 rounded overflow-hidden flex-shrink-0">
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
                      <p className="font-bold text-brown-dark text-sm truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-brown-dark/70">{item.category}</p>
                    </div>

                    {/* Price */}
                    <div className="text-sm font-semibold text-brown-dark">
                      PKR {item.price.small}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-text-warm">
                <p className="text-lg">No coffee found ☕</p>
                <p className="text-sm mt-2">Try searching for something else</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
