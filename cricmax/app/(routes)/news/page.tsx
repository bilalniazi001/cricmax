// app/(routes)/news/page.tsx
import NewsGrid from '@/components/news/NewsGrid';
import FeaturedArticle from '@/components/news/FeaturedArticle';
import CategoryFilter from '@/components/news/CategoryFilter';
import { getNewsArticles, getNewsCategories } from '../../../../lib/api/news-api';
import { NewsArticle, NewsCategory } from '../../../../types/news';

export default async function NewsPage() {
  const [articlesResponse, categories] = await Promise.all([
    getNewsArticles(),
    getNewsCategories(),
  ]);

  const { articles, total } = articlesResponse;
  const featuredArticle = articles.find((article: NewsArticle) => article.isFeatured === true);
  const trendingArticles = articles.filter((article: NewsArticle) => article.isTrending === true);
  const latestArticles = articles.filter((article: NewsArticle) => article.isFeatured !== true);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] to-[#1a1a2e]">
      <div className="container mx-auto px-4 py-8">
        {/* Featured Article */}
        {featuredArticle && <FeaturedArticle article={featuredArticle} />}

        {/* Category Filter */}
        <CategoryFilter categories={categories} />

        {/* Trending News */}
        {trendingArticles.length > 0 && (
          <section className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold text-white">Trending Now</h2>
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              <a 
                href="/news?filter=trending" 
                className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
              >
                View All Trending →
              </a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingArticles.slice(0, 3).map((article: NewsArticle) => (
                <a
                  key={article.id}
                  href={`/news/${article.slug}`}
                  className="group bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700 hover:border-blue-600 transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-red-900/30 text-red-400 text-xs rounded-full">
                      TRENDING
                    </span>
                    <span className="text-gray-400 text-sm capitalize">
                      {article.category.replace('-', ' ')}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
                        <span className="text-white text-sm">
                          {article.author.avatar ? '👤' : article.author.name.charAt(0)}
                        </span>
                      </div>
                      <span className="text-gray-300 text-sm">{article.author.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-500 text-xs">{article.readTime} min read</span>
                      <span className="text-gray-600">•</span>
                      <span className="text-gray-500 text-xs">{article.views.toLocaleString()} views</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Latest News */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Latest News</h2>
            <div className="text-gray-400 text-sm">
              <span className="font-semibold text-white">{total}</span> articles • Page 1 of {Math.ceil(total / 9)}
            </div>
          </div>
          
          <NewsGrid articles={latestArticles.slice(0, 9)} />
        </section>

        {/* Load More */}
        {latestArticles.length > 9 && (
          <div className="text-center">
            <button className="px-8 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors border border-gray-700 font-medium">
              Load More Articles
            </button>
          </div>
        )}

        {/* Newsletter Subscription */}
        <div className="mt-12 bg-gradient-to-r from-blue-900/30 via-gray-900/50 to-gray-800/50 rounded-2xl p-8 border border-blue-800/30">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-2">
                <span>📧</span>
                Get Daily Cricket Updates
              </h3>
              <p className="text-gray-400">
                Subscribe to our newsletter and never miss important cricket news, 
                match updates, and expert analysis.
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-4 text-sm text-gray-300">
                <span className="flex items-center gap-1">✅ Daily match previews</span>
                <span className="text-gray-600 hidden sm:inline">•</span>
                <span className="flex items-center gap-1">✅ Expert analysis</span>
                <span className="text-gray-600 hidden sm:inline">•</span>
                <span className="flex items-center gap-1">✅ Exclusive interviews</span>
              </div>
            </div>
            
            <div className="w-full lg:w-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-5 py-3 bg-gray-800 text-white rounded-xl border border-gray-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all min-w-[250px]"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all font-medium shadow-lg shadow-blue-900/30">
                  Subscribe
                </button>
              </div>
              <p className="text-gray-500 text-xs mt-2">
                By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>

        {/* Popular Categories */}
        <div className="mt-12">
          <h3 className="text-xl font-bold text-white mb-6">Popular Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.slice(0, 4).map((category: NewsCategory) => (
              <a
                key={category.id}
                href={`/news/categories/${category.slug}`}
                className="group bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-5 border border-gray-700 hover:border-blue-600 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-semibold group-hover:text-blue-400 transition-colors">
                    {category.name}
                  </span>
                  <span className="text-2xl transform group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
                <p className="text-gray-400 text-sm">
                  {category.count} articles
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}