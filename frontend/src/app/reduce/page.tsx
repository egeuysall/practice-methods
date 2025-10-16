'use client';

import { useState } from 'react';

export default function LearnReduce() {
  const products = [
    { id: 1, name: 'Pro Plan', price: 29 },
    { id: 2, name: 'Enterprise Plan', price: 99 },
    { id: 3, name: 'Starter Plan', price: 9 },
    { id: 4, name: 'Add-on Feature', price: 15 },
  ];

  // reduce takes 2 params: (accumulator, current item) => new accumulator value
  // The 0 at the end is the starting value
  const totalPrice = products.reduce((sum, product) => {
    return sum += product.price;
  }, 0);

  // Count how many expensive plans (> $20)
  const expensiveCount = products.reduce((count, product) => {
    if (product.price > 20) {
      return count + 1;
    }
    return count;
  }, 0);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Pricing Calculator</h1>

      <div className="space-y-2 mb-6">
        {products.map((product) => (
          <div key={product.id} className="p-4 border rounded-lg flex justify-between">
            <span className="font-semibold">{product.name}</span>
            <span className="text-gray-600">${product.price}</span>
          </div>
        ))}
      </div>

      <div className="p-4 bg-blue-50 rounded-lg">
        <p className="text-xl font-bold">Total: ${totalPrice}</p>
        <p className="text-sm text-gray-600 mt-2">
          {expensiveCount} premium plans
        </p>
      </div>
    </div>
  );
}
