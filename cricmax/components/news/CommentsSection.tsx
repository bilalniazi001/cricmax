// app/components/news/CommentsSection.tsx
'use client';

import { useState } from 'react';

interface CommentsSectionProps {
  articleId: string;
}

interface Comment {
  id: string;
  author: string;
  avatar?: string;
  date: string;
  content: string;
  likes: number;
}

export default function CommentsSection({ articleId }: CommentsSectionProps) {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'Rahul Sharma',
      date: '2 hours ago',
      content: 'Great article! Very informative and well-written. Looking forward to more such content.',
      likes: 12,
    },
    {
      id: '2',
      author: 'Ahmed Khan',
      date: '5 hours ago',
      content: 'I completely agree with the analysis. This is exactly what I was looking for.',
      likes: 8,
    },
    {
      id: '3',
      author: 'Priya Patel',
      date: '1 day ago',
      content: 'Excellent coverage of the topic. Keep up the good work!',
      likes: 5,
    },
  ]);

  const [newComment, setNewComment] = useState('');
  const [commentLikes, setCommentLikes] = useState<Record<string, boolean>>({});

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      author: 'Guest User',
      date: 'Just now',
      content: newComment,
      likes: 0,
    };

    setComments([comment, ...comments]);
    setNewComment('');
  };

  const handleLikeComment = (commentId: string) => {
    if (commentLikes[commentId]) return;

    setComments(comments.map(comment =>
      comment.id === commentId
        ? { ...comment, likes: comment.likes + 1 }
        : comment
    ));

    setCommentLikes({ ...commentLikes, [commentId]: true });
  };

  return (
    <div className="mt-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 border border-gray-700">
      <h3 className="text-xl font-bold text-white mb-6">
        Comments ({comments.length})
      </h3>

      {/* Add Comment Form */}
      <form onSubmit={handleSubmitComment} className="mb-8">
        <div className="flex gap-3">
          <div className="flex-1">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add your comment..."
              className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none resize-none"
              rows={3}
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all h-fit"
          >
            Post
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                <span className="text-white text-sm">👤</span>
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-white font-semibold">{comment.author}</span>
                <span className="text-gray-500 text-xs">{comment.date}</span>
              </div>
              
              <p className="text-gray-300 text-sm mb-3">
                {comment.content}
              </p>
              
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleLikeComment(comment.id)}
                  className={`flex items-center gap-1 text-sm transition-colors ${
                    commentLikes[comment.id]
                      ? 'text-red-500'
                      : 'text-gray-400 hover:text-red-500'
                  }`}
                >
                  <span>Like</span>
                  <span>{comment.likes}</span>
                </button>
                
                <button className="text-gray-400 hover:text-blue-400 text-sm transition-colors">
                  Reply
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      {comments.length >= 5 && (
        <div className="mt-6 text-center">
          <button className="px-6 py-2 bg-gray-800 text-gray-400 rounded-lg hover:bg-gray-700 hover:text-white transition-colors text-sm">
            Load More Comments
          </button>
        </div>
      )}
    </div>
  );
}