import React, { useState } from 'react';
import { CategoryId } from '../types';

const FALLBACK_GRADIENTS: Record<string, string> = {
  hubei: 'from-red-500 to-orange-600',
  diet: 'from-emerald-400 to-teal-600',
  noodle_bun: 'from-amber-400 to-orange-500',
  hotpot: 'from-red-500 to-rose-700',
  sichuan_hunan: 'from-rose-500 to-red-700',
  cantonese: 'from-teal-400 to-cyan-600',
  home_north_east: 'from-orange-400 to-amber-600',
  soup_porridge: 'from-yellow-400 to-amber-500',
  cold_braised: 'from-lime-500 to-emerald-600',
  quick_fusion: 'from-indigo-400 to-purple-600',
};

const FALLBACK_EMOJI: Record<string, string> = {
  hubei: '🏮',
  diet: '🥗',
  noodle_bun: '🥟',
  hotpot: '🍲',
  sichuan_hunan: '🌶️',
  cantonese: '🦐',
  home_north_east: '🥘',
  soup_porridge: '🥣',
  cold_braised: '🥢',
  quick_fusion: '🍛',
};

interface DishImageProps {
  src: string;
  alt: string;
  category: Exclude<CategoryId, 'all'>;
  className?: string;
}

export const DishImage: React.FC<DishImageProps> = ({
  src,
  alt,
  category,
  className = 'w-full h-full object-cover',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    const grad = FALLBACK_GRADIENTS[category] || 'from-orange-400 to-red-500';
    const emoji = FALLBACK_EMOJI[category] || '🍽️';
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${grad} text-white select-none ${className}`}
      >
        <span className="text-3xl drop-shadow">{emoji}</span>
        <span className="mt-1 px-2 text-[11px] font-medium text-white/95 line-clamp-1 text-center">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
