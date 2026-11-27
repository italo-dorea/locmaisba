import React from 'react';
import HomeClient from './HomeClient';
import { fetchProducts, fetchCategories } from '@/lib/api';

export default async function Home() {
  const products = await fetchProducts();
  const categories = await fetchCategories();

  return (
    <div className="min-h-screen bg-white">
      <HomeClient initialProducts={products} initialCategories={categories} />
    </div>
  );
}
