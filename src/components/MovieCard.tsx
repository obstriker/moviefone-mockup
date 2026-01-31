'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Movie } from '@/data/movies';

interface MovieCardProps {
  movie: Movie;
  size?: 'small' | 'medium' | 'large';
}

const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&h=450&fit=crop';

export default function MovieCard({ movie, size = 'medium' }: MovieCardProps) {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    small: 'w-36',
    medium: 'w-44',
    large: 'w-52',
  };

  return (
    <Link href={`/movie/${movie.id}`}>
      <div className={`${sizeClasses[size]} group cursor-pointer`}>
        {/* Poster Container */}
        <div className="relative aspect-[2/3] rounded overflow-hidden mb-2 bg-[#1a1a1a] border border-[#2F2F2F]">
          <img
            src={imgError ? FALLBACK_POSTER : movie.poster}
            alt={movie.title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-opacity group-hover:opacity-75"
          />

          {/* Bookmark Icon */}
          <button className="absolute top-0 left-0 w-8 h-12 bg-black/60 hover:bg-[#38c6f4] group/bookmark transition-colors flex items-start justify-center pt-1">
            <svg className="w-5 h-5 text-white group-hover/bookmark:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>

          {/* Play Button on Hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50">
            <div className="w-12 h-12 flex items-center justify-center bg-white/90 rounded-full">
              <svg className="w-6 h-6 text-[#005f75] ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>

          {/* Rating Badge */}
          {movie.userScore > 0 && (
            <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/80 px-2 py-1 rounded">
              <svg className="w-4 h-4 text-[#f2d100]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-white text-sm font-medium">{(movie.userScore / 10).toFixed(1)}</span>
            </div>
          )}
        </div>

        {/* Movie Info */}
        <div className="space-y-1">
          <h3 className="text-white font-medium text-sm group-hover:text-[#38c6f4] line-clamp-2 leading-tight transition-colors">
            {movie.title}
          </h3>

          <div className="flex items-center gap-2 text-xs text-[#AAAAAA]">
            <span>{movie.year}</span>
            {movie.duration && (
              <>
                <span>•</span>
                <span>{movie.duration}</span>
              </>
            )}
          </div>

          {/* Rate Button */}
          <button className="flex items-center gap-1 text-xs text-[#38c6f4] hover:text-white transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <span>Rate</span>
          </button>

          {/* Trailer Link */}
          <button className="flex items-center gap-1 text-xs text-white hover:text-[#AAAAAA] transition-colors">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
            </svg>
            <span>Trailer</span>
          </button>
        </div>
      </div>
    </Link>
  );
}
