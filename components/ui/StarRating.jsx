import React from 'react';
import { Star } from 'lucide-react';

export function StarRating({ rating = 0, size = 'md', showNumber = true, reviews = 0 }) {
  const sizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  const iconSize = sizes[size];
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={iconSize}
            className={`${
              i < fullStars
                ? 'fill-amber-warm text-amber-warm'
                : i === fullStars && hasHalfStar
                ? 'text-amber-warm'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
      {showNumber && (
        <span className="text-sm font-medium text-text-warm">
          {rating.toFixed(1)}
          {reviews > 0 && <span className="text-xs text-text-mid"> ({reviews})</span>}
        </span>
      )}
    </div>
  );
}

export default StarRating;
