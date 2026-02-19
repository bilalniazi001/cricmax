// app/components/news/ArticleSidebar.tsx
'use client';

import { NewsArticle } from '../../../types/news';
import Link from 'next/link';

interface ArticleSidebarProps {
  article: NewsArticle;
  relatedArticles: NewsArticle[];
}

export default function ArticleSidebar({ article, relatedArticles }: ArticleSidebarProps) {
  return (
    <div className="space-y-6">
      {/* Author Card */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
        <h3 className="text-lg font-bold text-white mb-4">About the Author</h3>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
            <span className="text-white text-2xl font-bold">
              {article.author.avatar ? '👤' : article.author.name.charAt(0)}
            </span>
          </div>
          <div>
            <div className="text-white font-semibold text-lg">{article.author.name}</div>
            <div className="text-gray-400">{article.author.role || 'Cricket Writer'}</div>
          </div>
        </div>
        <p className="text-gray-400 text-sm mb-4">
          Experienced cricket journalist covering international cricket, 
          major tournaments, and exclusive player interviews.
        </p>
        <div className="flex items-center gap-3">
          <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
            Follow
          </button>
          <button className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors text-sm">
            View Profile
          </button>
        </div>
      </div>

      {/* Article Stats */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
        <h3 className="text-lg font-bold text-white mb-4">Article Statistics</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Views</span>
            <span className="text-white font-semibold">{article.views.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Likes</span>
            <span className="text-white font-semibold">{article.likes}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Comments</span>
            <span className="text-white font-semibold">{article.comments}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Reading Time</span>
            <span className="text-white font-semibold">{article.readTime} min</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Published</span>
            <span className="text-white font-semibold">{article.publishedDate}</span>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
          <h3 className="text-lg font-bold text-white mb-4">Related Articles</h3>
          <div className="space-y-4">
            {relatedArticles.map((related) => (
              <Link
                key={related.id}
                href={`/news/${related.slug}`}
                className="group block p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 mt-2 bg-blue-500 rounded-full group-hover:bg-blue-400"></div>
                  <div>
                    <h4 className="text-white font-medium text-sm mb-1 group-hover:text-blue-400 transition-colors line-clamp-2">
                      {related.title}
                    </h4>
                    <div className="flex items-center gap-2 text-gray-500 text-xs">
                      <span>{related.publishedDate}</span>
                      <span>•</span>
                      <span>{related.readTime} min read</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Newsletter */}
      <div className="bg-gradient-to-br from-blue-900/30 to-gray-900/50 rounded-2xl p-6 border border-blue-800/30">
        <h3 className="text-lg font-bold text-white mb-2">📧 Daily Newsletter</h3>
        <p className="text-gray-400 text-sm mb-4">
          Get the latest cricket news delivered to your inbox daily
        </p>
        <div className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none text-sm"
          />
          <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all text-sm font-medium">
            Subscribe Now
          </button>
        </div>
        <p className="text-gray-500 text-xs mt-3">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </div>
  );
}