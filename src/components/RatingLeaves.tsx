import { Leaf } from 'lucide-react';

interface RatingLeavesProps {
  rating: number;
  maxRating?: number;
  className?: string;
  interactive?: boolean;
  onRate?: (rating: number) => void;
}

export function RatingLeaves({ rating, maxRating = 5, className = '', interactive = false, onRate }: RatingLeavesProps) {
  return (
    <div className={`flex items-center space-x-1 ${className}`}>
      {[...Array(maxRating)].map((_, i) => {
        const value = i + 1;
        const isFilled = value <= Math.round(rating);
        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onRate && onRate(value)}
            className={`${interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}`}
          >
            <Leaf
              className={`w-4 h-4 ${
                isFilled ? 'fill-emerald-600 text-emerald-600' : 'text-emerald-200 dark:text-emerald-900/50'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
