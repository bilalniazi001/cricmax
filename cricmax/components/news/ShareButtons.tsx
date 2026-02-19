// app/components/news/ShareButtons.tsx
'use client';

import { NewsArticle } from '../../../types/news';
import { useState } from 'react';

interface ShareButtonsProps {
  article: NewsArticle;
}

export default function ShareButtons({ article }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/news/${article.slug}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareUrl = `${window.location.origin}/news/${article.slug}`;
  const shareText = encodeURIComponent(`Check out: ${article.title}`);

  return (
    <div className="mt-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">Share this article</h3>
          <p className="text-gray-400 text-sm">
            Spread the word about this story
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Twitter */}
          <a
            href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 bg-[#1DA1F2] text-white rounded-lg hover:bg-[#1a8cd8] transition-colors"
          >
            <span className="text-sm font-medium">Twitter</span>
          </a>
          
          {/* Facebook */}
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 bg-[#4267B2] text-white rounded-lg hover:bg-[#365899] transition-colors"
          >
            <span className="text-sm font-medium">Facebook</span>
          </a>
          
          {/* WhatsApp */}
          <a
            href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 bg-[#25D366] text-white rounded-lg hover:bg-[#20bd5a] transition-colors"
          >
            <span className="text-sm font-medium">WhatsApp</span>
          </a>
          
          {/* Copy Link */}
          <button
            onClick={handleCopyLink}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg transition-colors ${
              copied
                ? 'bg-green-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <span className="text-sm font-medium">
              {copied ? 'Copied!' : 'Copy Link'}
            </span>
          </button>
        </div>
      </div>
      
      {/* View Count */}
      <div className="mt-4 pt-4 border-t border-gray-800">
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <span>{article.views.toLocaleString()} people have read this article</span>
        </div>
      </div>
    </div>
  );
}