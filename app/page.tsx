import React, { Suspense } from 'react';
import Hero from '@/components/home/Hero';
import FeaturedProducts from '@/components/home/FeaturedProducts';

function HomePage() {
  return (
    <div>
      <Hero />

      <Suspense fallback={<p>Loading products...</p>}>
        <FeaturedProducts />
      </Suspense>
    </div>
  );
}

export default HomePage;