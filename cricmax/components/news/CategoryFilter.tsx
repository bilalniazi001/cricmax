// app/components/news/CategoryFilter.tsx
'use client';

import { useState } from 'react';
import { NewsCategory } from '../../../types/news';

interface CategoryFilterProps {
  categories: NewsCategory[];
}

export default function CategoryFilter({ categories }: CategoryFilterProps) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categoryColors: Record<string, string> = {
    'match-reports': 'border-red-500 bg-red-900/20 text-red-400 hover:bg-red-900/30',
    'analysis': 'border-blue-500 bg-blue-900/20 text-blue-400 hover:bg-blue-900/30',
    'interviews': 'border-green-500 bg-green-900/20 text-green-400 hover:bg-green-900/30',
    'transfers': 'border-purple-500 bg-purple-900/20 text-purple-400 hover:bg-purple-900/30',
    'ipl': 'border-yellow-500 bg-yellow-900/20 text-yellow-400 hover:bg-yellow-900/30',
    'international': 'border-indigo-500 bg-indigo-900/20 text-indigo-400 hover:bg-indigo-900/30',
    'women-cricket': 'border-pink-500 bg-pink-900/20 text-pink-400 hover:bg-pink-900/30',
    'domestic': 'border-gray-500 bg-gray-900/20 text-gray-400 hover:bg-gray-900/30',
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Browse Categories</h3>
        <div className="text-gray-400 text-sm">
          {categories.reduce((sum, cat) => sum + cat.count, 0)} total articles
        </div>
      </div>
      
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ${
            activeCategory === 'all'
              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
          }`}
        >
          All Categories
        </button>
        
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.slug)}
            className={`px-5 py-2.5 rounded-xl font-medium border transition-all duration-300 ${
              activeCategory === category.slug
                ? `${categoryColors[category.slug]?.replace('hover:', '') || 'border-blue-500 bg-blue-600 text-white'} shadow-lg`
                : categoryColors[category.slug] || 'border-gray-700 bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {category.name}
            <span className="ml-2 px-2 py-0.5 bg-white/10 rounded-full text-xs">
              {category.count}
            </span>
          </button>
        ))}
      </div>
      
      {/* Quick Filter Tips */}
      <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
          Click to filter
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          Updated daily
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
          Expert analysis
        </span>
      </div>
    </div>
  );
}