import React from 'react';
import { Star } from 'lucide-react';

const Rating = ({ value = 0, numReviews, showCount = true, size = 'w-4 h-4' }) => {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center text-amber-500">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${size} ${
              value >= star
                ? 'fill-amber-400 text-amber-400'
                : value >= star - 0.5
                ? 'fill-amber-200 text-amber-400'
                : 'text-stone-300'
            }`}
          />
        ))}
      </div>
      {showCount && (
        <span className="text-xs text-stone-600 font-medium">
          {value.toFixed(1)} {numReviews !== undefined && `(${numReviews})`}
        </span>
      )}
    </div>
  );
};

export default Rating;
