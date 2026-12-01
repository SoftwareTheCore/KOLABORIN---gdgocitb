import React, { useState } from 'react';

export default function Logo({
  height = 44,
  variant = 'horizontal',
  className = '',
  alt = 'KOLABORIN',
}) {
  const [error, setError] = useState(false);
  const isMark = variant === 'mark';
  const src = isMark ? '/logo-mark-optimized.png' : '/logo-horizontal-optimized.webp';

  if (error) {
    return (
      <span
        className={`logo-fallback ${className}`}
        style={{ fontWeight: 600, fontSize: '1rem', letterSpacing: '-0.02em', color: '#08254d' }}
      >
        KOLABORIN
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={isMark ? 128 : 292}
      height={isMark ? 128 : 100}
      style={{
        height: `${height}px`,
        width: 'auto',
        display: 'block',
        objectFit: 'contain',
        mixBlendMode: 'multiply',
      }}
      className={`logo-img ${className}`}
      onError={() => setError(true)}
    />
  );
}
