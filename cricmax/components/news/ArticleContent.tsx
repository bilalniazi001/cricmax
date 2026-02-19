// app/components/news/ArticleContent.tsx
'use client';

import { NewsArticle } from '../../../types/news';

interface ArticleContentProps {
  article: NewsArticle;
}

export default function ArticleContent({ article }: ArticleContentProps) {
  return (
    <article className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
      {/* Article Header */}
      <div className="p-8 border-b border-gray-800">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
            {article.category}
          </span>
          <span className="text-gray-400 text-sm">{article.publishedDate}</span>
          <span className="text-gray-400 text-sm">• {article.readTime} min read</span>
          {article.isTrending && (
            <span className="px-3 py-1 bg-red-600 text-white text-sm rounded-full flex items-center gap-1">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              TRENDING
            </span>
          )}
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
          {article.title}
        </h1>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
              <span className="text-white text-xl font-bold">
                {article.author.avatar ? '👤' : article.author.name.charAt(0)}
              </span>
            </div>
            <div>
              <div className="text-white font-semibold">{article.author.name}</div>
              <div className="text-gray-400 text-sm">{article.author.role || 'Contributor'}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-gray-400">
              <span>{article.views.toLocaleString()} views</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <span>{article.likes} likes</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Featured Image */}
      <div className="h-96 bg-gradient-to-br from-gray-800 to-gray-900 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <span>📸</span>
            <span>Image: {article.title} (Representational)</span>
          </div>
        </div>
      </div>
      
      {/* Article Content */}
      <div className="p-8">
        <div className="prose prose-invert max-w-none">
          <p className="text-xl text-gray-300 leading-relaxed mb-8 font-medium">
            {article.excerpt}
          </p>
          
          <div className="space-y-6 text-gray-300 leading-relaxed">
            {article.content.split('\n\n').map((paragraph: string, index: number) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
        
        {/* Tags */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <h4 className="text-lg font-semibold text-white mb-4">Tags</h4>
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors text-sm cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
        
        {/* Last Updated */}
        {article.updatedDate && (
          <div className="mt-6 text-gray-500 text-sm">
            Last updated: {article.updatedDate}
          </div>
        )}
      </div>
    </article>
  );
}