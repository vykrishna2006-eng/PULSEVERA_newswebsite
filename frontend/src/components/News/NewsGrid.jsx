import React from 'react';
import NewsCard from './NewsCard';
import NewsCardSkeleton from './NewsCardSkeleton';

export default function NewsGrid({ articles, category, loading, cols = 3 }) {
  const colClass = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
  }[cols] || 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  if (loading) {
    return (
      <div className={`grid ${colClass} gap-5`}>
        {[...Array(cols * 2)].map((_, i) => <NewsCardSkeleton key={i} />)}
      </div>
    );
  }

  if (!articles?.length) {
    return (
      <div className="text-center py-16 text-gray-400 dark:text-gray-600">
        <div className="text-5xl mb-4">📰</div>
        <p className="text-lg font-medium">No news found</p>
        <p className="text-sm mt-1">Try a different category or search term</p>
      </div>
    );
  }

  return (
    <div className={`grid ${colClass} gap-5`}>
      {articles.map((article, i) => (
        <NewsCard key={article.url || i} article={article} category={category} />
      ))}
    </div>
  );
}
