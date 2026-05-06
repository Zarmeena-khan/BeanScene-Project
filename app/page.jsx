'use client';

import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { CategoriesSection } from '@/components/home/CategoriesSection';
import { BestsellerDrinks } from '@/components/home/BestsellerDrinks';
import { Testimonials } from '@/components/home/Testimonials';
import { OrderFormSection } from '@/components/home/OrderFormSection';
import { Newsletter } from '@/components/home/Newsletter';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <BestsellerDrinks />
      <Testimonials />
      <OrderFormSection />
      <Newsletter />
    </>
  );
}
