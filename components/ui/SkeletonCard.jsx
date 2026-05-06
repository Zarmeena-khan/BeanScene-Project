import React from 'react';

export function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden bg-surface shadow-warm">
      {/* Image skeleton */}
      <div
        className="w-full h-48 animate-shimmer"
        style={{
          background: 'linear-gradient(90deg, #F5ECD7 25%, #EDD9B8 50%, #F5ECD7 75%)',
          backgroundSize: '200% 100%',
        }}
      />
      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <div
          className="h-6 rounded-lg animate-shimmer"
          style={{
            background: 'linear-gradient(90deg, #F5ECD7 25%, #EDD9B8 50%, #F5ECD7 75%)',
            backgroundSize: '200% 100%',
          }}
        />
        {/* Description */}
        <div className="space-y-2">
          <div
            className="h-4 rounded-lg animate-shimmer"
            style={{
              background: 'linear-gradient(90deg, #F5ECD7 25%, #EDD9B8 50%, #F5ECD7 75%)',
              backgroundSize: '200% 100%',
            }}
          />
          <div
            className="h-4 rounded-lg w-3/4 animate-shimmer"
            style={{
              background: 'linear-gradient(90deg, #F5ECD7 25%, #EDD9B8 50%, #F5ECD7 75%)',
              backgroundSize: '200% 100%',
            }}
          />
        </div>
        {/* Footer */}
        <div className="flex justify-between">
          <div
            className="h-5 w-12 rounded-lg animate-shimmer"
            style={{
              background: 'linear-gradient(90deg, #F5ECD7 25%, #EDD9B8 50%, #F5ECD7 75%)',
              backgroundSize: '200% 100%',
            }}
          />
          <div
            className="h-5 w-12 rounded-lg animate-shimmer"
            style={{
              background: 'linear-gradient(90deg, #F5ECD7 25%, #EDD9B8 50%, #F5ECD7 75%)',
              backgroundSize: '200% 100%',
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default SkeletonCard;
