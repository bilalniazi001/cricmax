// app/components/news/FeaturedArticle.tsx
'use client';

import { NewsArticle } from '../../../types/news';
import Link from 'next/link';

interface FeaturedArticleProps {
  article: NewsArticle;
}

export default function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <div className="mb-12">
      <div className="relative bg-gradient-to-r from-blue-900/20 via-gray-900 to-gray-800 rounded-3xl overflow-hidden border border-blue-800/30">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-blue-600 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="relative p-8 md:p-12">
          {/* Badges */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-4 py-1.5 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white text-sm rounded-full font-medium">
              ⭐ FEATURED STORY
            </span>
            <span className="px-4 py-1.5 bg-gray-800 text-gray-300 text-sm rounded-full">
              {article.category}
            </span>
            {article.isTrending && (
              <span className="px-4 py-1.5 bg-red-600 text-white text-sm rounded-full flex items-center gap-2">
                <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                TRENDING NOW
              </span>
            )}
          </div>
          
          {/* Title */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            {article.title}
          </h2>
          
          {/* Excerpt */}
          <p className="text-gray-300 text-lg mb-8 max-w-3xl">
            {article.excerpt}
          </p>
          
          {/* Author & Meta */}
          <div className="flex flex-wrap items-center gap-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <span className="text-white text-lg font-bold">
                  {article.author.avatar ? '👤' : article.author.name.charAt(0)}
                </span>
              </div>
              <div>
                <div className="text-white font-semibold">{article.author.name}</div>
                <div className="text-gray-400 text-sm">{article.author.role || 'Senior Writer'}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-gray-400">
              <span className="flex items-center gap-2">
                {article.publishedDate}
              </span>
              <span className="flex items-center gap-2">
                {article.readTime} min read
              </span>
            </div>
          </div>
          
          {/* Stats & Action */}
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-gray-300">
                <div>
                  <div className="text-white font-bold">{article.views.toLocaleString()}</div>
                  <div className="text-gray-400 text-xs">Views</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <div>
                  <div className="text-white font-bold">{article.likes}</div>
                  <div className="text-gray-400 text-xs">Likes</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <div>
                  <div className="text-white font-bold">{article.comments}</div>
                  <div className="text-gray-400 text-xs">Comments</div>
                </div>
              </div>
            </div>
            
            <Link
              href={`/news/${article.slug}`}
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all font-semibold"
            >
              Read Featured Story
              <span className="group-hover:translate-x-2 transition-transform text-xl">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}