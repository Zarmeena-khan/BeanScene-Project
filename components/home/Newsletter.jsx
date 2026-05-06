'use client';

import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';
import Button from '@/components/ui/Button';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setIsSuccess(true);
        setEmail('');
        setTimeout(() => setIsSuccess(false), 3000);
      }
    } catch (error) {
      console.error('Newsletter signup failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="bg-cream py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 max-w-2xl text-center">
        <h2 className="font-playfair text-2xl md:text-3xl lg:text-4xl text-brown-dark mb-4 md:mb-6">
          Stay in the Loop
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 md:px-6 py-3 rounded-xl border-2 border-brown-dark/20 focus:outline-none focus:ring-2 focus:ring-amber-warm focus:border-transparent bg-white text-brown-dark placeholder:text-text-warm/60 transition-all text-sm md:text-base min-h-[44px]"
          />
          <Button
            type="submit"
            variant="primary"
            disabled={isLoading}
            className="bg-brown-dark hover:bg-brown-mid text-cream w-full min-h-[44px]"
          >
            {isSuccess ? (
              <>
                <Check size={18} />
                Subscribed!
              </>
            ) : (
              'Subscribe'
            )}
          </Button>
        </form>

        {isSuccess && (
          <p className="text-green-600 font-medium mt-4 text-sm md:text-base">
            Welcome to the BeanScene family!
          </p>
        )}
      </div>
    </section>
  );
}

export default Newsletter;
