// app/components/news/NewsGrid.tsx
'use client';

import { NewsArticle } from '../../../types/news';
import Link from 'next/link';

interface NewsGridProps {
  articles: NewsArticle[];
}

export default function NewsGrid({ articles }: NewsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article: NewsArticle) => (
        <div
          key={article.id}
          className="group bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-blue-600 transition-all duration-300 hover:scale-[1.02]"
        >
          {/* Featured Image Placeholder */}
          <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <span className="px-3 py-1 bg-blue-600 text-white text-xs rounded-full">
                {article.category}
              </span>
            </div>
            {article.isFeatured && (
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-yellow-600 text-white text-xs rounded-full">
                  FEATURED
                </span>
              </div>
            )}
            {article.isTrending && (
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-red-600 text-white text-xs rounded-full flex items-center gap-1">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                  TRENDING
                </span>
              </div>
            )}
          </div>
          
          <div className="p-6">
            {/* Meta Info */}
            <div className="flex items-center gap-3 mb-3">
              <span className="text-gray-400 text-xs">{article.publishedDate}</span>
              <span className="text-gray-600">•</span>
              <span className="text-gray-400 text-xs">{article.readTime} min read</span>
            </div>
            
            {/* Title */}
            <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors">
              {article.title}
            </h3>
            
            {/* Excerpt */}
            <p className="text-gray-400 text-sm mb-4 line-clamp-3">
              {article.excerpt}
            </p>
            
            {/* Author & Stats */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                  <span className="text-white text-sm">
                    {article.author.avatar ? '👤' : article.author.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="text-white text-sm font-medium">{article.author.name}</div>
                  <div className="text-gray-500 text-xs">{article.author.role || 'Writer'}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-gray-400 text-xs">
                <span className="flex items-center gap-1">{article.views.toLocaleString()} views</span>
                <span className="flex items-center gap-1">{article.likes} likes</span>
              </div>
            </div>
            
            {/* Read More Button */}
            <Link 
              href={`/news/${article.slug}`}
              className="mt-4 inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium group/btn"
            >
              Read Full Article
              <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}