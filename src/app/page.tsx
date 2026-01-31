'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import MovieCard from '@/components/MovieCard';
import { featuredMovie, nowPlayingMovies, comingSoonMovies, trendingMovies } from '@/data/movies';

const FALLBACK_BACKDROP = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&h=800&fit=crop';
const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&h=450&fit=crop';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const videoRef = useRef<HTMLVideoElement>(null);
  const featuredMovies = [featuredMovie, nowPlayingMovies[3], nowPlayingMovies[1]];

  const handleImgError = (id: string) => {
    setImgErrors(prev => ({ ...prev, [id]: true }));
  };

  // Handle slide transitions with image-to-video effect
  useEffect(() => {
    setShowVideo(false);
    setIsVideoReady(false);

    // Show image for 3 seconds, then transition to video
    const imageTimer = setTimeout(() => {
      if (featuredMovies[currentSlide]?.trailerUrl) {
        setShowVideo(true);
      }
    }, 3000);

    // Move to next slide after 10 seconds total (3s image + 7s video)
    const slideTimer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredMovies.length);
    }, 10000);

    return () => {
      clearTimeout(imageTimer);
      clearTimeout(slideTimer);
    };
  }, [currentSlide, featuredMovies.length]);

  // Play video when it becomes visible and is ready
  useEffect(() => {
    if (showVideo && isVideoReady && videoRef.current) {
      videoRef.current.currentTime = 20; // Skip intro, start at action
      videoRef.current.play().catch(() => {
        // Autoplay may be blocked, that's okay
      });
    }
  }, [showVideo, isVideoReady]);

  return (
    <div className="min-h-screen bg-black">
      <Navigation />

      {/* Hero Carousel */}
      <section className="relative bg-[#121212]">
        <div className="max-w-[1440px] mx-auto">
          <div className="relative h-[500px] overflow-hidden">
            {featuredMovies.map((movie, index) => (
              <div
                key={movie.id}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  currentSlide === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              >
                {/* Background Image & Video */}
                <div className="absolute inset-0">
                  {/* Static Image */}
                  <img
                    src={imgErrors[`backdrop-${movie.id}`] ? FALLBACK_BACKDROP : movie.backdrop}
                    alt={movie.title}
                    onError={() => handleImgError(`backdrop-${movie.id}`)}
                    className={`w-full h-full object-cover transition-opacity duration-1000 ${
                      showVideo && currentSlide === index && isVideoReady ? 'opacity-0' : 'opacity-100'
                    }`}
                  />

                  {/* Video Trailer */}
                  {movie.trailerUrl && currentSlide === index && (
                    <video
                      ref={currentSlide === index ? videoRef : null}
                      src={movie.trailerUrl}
                      muted
                      playsInline
                      onCanPlay={() => setIsVideoReady(true)}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                        showVideo && isVideoReady ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

                  {/* Video indicator */}
                  {showVideo && currentSlide === index && isVideoReady && (
                    <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-black/60 rounded-full">
                      <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                      <span className="text-white text-xs font-medium">Playing Trailer</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="relative h-full flex items-center px-6 md:px-12">
                  <div className="flex gap-6 items-center max-w-4xl">
                    {/* Poster */}
                    <div className="hidden md:block w-48 flex-shrink-0">
                      <img
                        src={imgErrors[`poster-${movie.id}`] ? FALLBACK_POSTER : movie.poster}
                        alt={movie.title}
                        onError={() => handleImgError(`poster-${movie.id}`)}
                        className="w-full rounded shadow-2xl"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <svg className="w-6 h-6 text-[#38c6f4]" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-white text-2xl font-bold">{(movie.userScore / 10).toFixed(1)}</span>
                        <span className="text-[#AAAAAA]">/10</span>
                      </div>

                      <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
                        {movie.title}
                      </h2>

                      <p className="text-[#AAAAAA] mb-4 line-clamp-3 text-lg">
                        {movie.synopsis}
                      </p>

                      <div className="flex flex-wrap gap-3 mb-4">
                        {movie.genres.slice(0, 3).map((genre) => (
                          <span key={genre} className="px-3 py-1 bg-[#2F2F2F] text-white text-sm rounded-full">
                            {genre}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        <Link
                          href={`/movie/${movie.id}`}
                          className="flex items-center gap-2 px-6 py-3 bg-[#38c6f4] hover:bg-[#38c6f4]/90 text-black font-bold rounded transition-colors"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                          </svg>
                          Watch Trailer
                        </Link>
                        <Link
                          href={`/movie/${movie.id}`}
                          className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded transition-colors"
                        >
                          More Info
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Carousel Controls */}
            <div className="absolute bottom-6 right-6 flex gap-2">
              {featuredMovies.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentSlide === index ? 'bg-[#38c6f4] w-8' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Videos Gallery */}
      <section className="bg-black py-8">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-[#38c6f4]" />
            <h2 className="text-2xl font-bold text-white">Featured Videos</h2>
            <span className="text-[#AAAAAA] text-sm ml-2">
              Playing {currentSlide + 1} of {featuredMovies.length}
            </span>
          </div>

          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide pt-1">
              <div className="flex items-start gap-4 pb-4 pt-1">
                {/* Video Thumbnails - synced with hero */}
                {featuredMovies.map((movie, index) => (
                  <button
                    key={movie.id}
                    onClick={() => setCurrentSlide(index)}
                    className={`flex-shrink-0 text-left group transition-all duration-300 ${
                      currentSlide === index ? 'w-[340px] scale-105 z-10' : 'w-[260px]'
                    }`}
                  >
                    <div className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                      currentSlide === index
                        ? 'ring-2 ring-[#38c6f4] shadow-lg shadow-[#38c6f4]/20'
                        : ''
                    }`}>
                      <img
                        src={imgErrors[`gallery-${movie.id}`] ? FALLBACK_BACKDROP : movie.backdrop}
                        alt={movie.title}
                        onError={() => handleImgError(`gallery-${movie.id}`)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className={`absolute inset-0 transition-colors ${
                        currentSlide === index ? 'bg-black/10' : 'bg-black/40 group-hover:bg-black/30'
                      }`} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className={`rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-all ${
                          currentSlide === index ? 'w-16 h-16' : 'w-12 h-12'
                        }`}>
                          {currentSlide === index && showVideo && isVideoReady ? (
                            <span className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
                          ) : (
                            <svg className={`text-black ml-0.5 ${currentSlide === index ? 'w-8 h-8' : 'w-6 h-6'}`} fill="currentColor" viewBox="0 0 20 20">
                              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                            </svg>
                          )}
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-white text-xs rounded">
                        {currentSlide === index && showVideo && isVideoReady ? 'LIVE' : ['2:34', '1:58', '2:15'][index]}
                      </div>
                      {/* Now Playing indicator */}
                      {currentSlide === index && (
                        <div className="absolute top-2 left-2 px-2 py-1 bg-[#38c6f4] text-black text-xs font-bold rounded">
                          NOW PLAYING
                        </div>
                      )}
                    </div>
                    <div className="mt-3 h-20">
                      <h3 className={`font-medium line-clamp-1 transition-colors ${
                        currentSlide === index
                          ? 'text-[#38c6f4] text-base'
                          : 'text-white group-hover:text-[#38c6f4] text-sm'
                      }`}>
                        Official Trailer - {movie.title}
                      </h3>
                      <p className="text-[#AAAAAA] text-sm mt-1 line-clamp-1">{movie.title}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <svg className="w-4 h-4 text-[#f2d100]" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-white text-sm">{(movie.userScore / 10).toFixed(1)}</span>
                        <span className="text-[#AAAAAA] text-sm">{['1.2M', '990K', '856K'][index]} views</span>
                      </div>
                    </div>
                  </button>
                ))}

                {/* Additional Video Thumbnails */}
                {[...nowPlayingMovies.slice(0, 2)].map((movie, index) => (
                  <Link
                    key={movie.id}
                    href={`/movie/${movie.id}`}
                    className="flex-shrink-0 w-[280px] group"
                  >
                    <div className="relative aspect-video rounded-lg overflow-hidden">
                      <img
                        src={imgErrors[`gallery-thumb-${movie.id}`] ? FALLBACK_BACKDROP : movie.backdrop}
                        alt={movie.title}
                        onError={() => handleImgError(`gallery-thumb-${movie.id}`)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <svg className="w-6 h-6 text-black ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                          </svg>
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-white text-xs rounded">
                        {index % 2 === 0 ? '1:58' : '2:15'}
                      </div>
                    </div>
                    <div className="mt-3 h-20">
                      <h3 className="text-white font-medium group-hover:text-[#38c6f4] transition-colors line-clamp-1">
                        {index % 2 === 0 ? 'Official Trailer' : 'Teaser Trailer'}
                      </h3>
                      <p className="text-[#AAAAAA] text-sm mt-1 line-clamp-1">{movie.title}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <svg className="w-4 h-4 text-[#f2d100]" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-white text-sm">{(movie.userScore / 10).toFixed(1)}</span>
                        <span className="text-[#AAAAAA] text-sm">{[139, 229][index]}K</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 xl:px-24 py-8">
        {/* Featured Today */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-[#38c6f4]" />
              <h2 className="text-2xl font-bold text-[#38c6f4]">Featured Today</h2>
            </div>
            <Link href="#" className="text-[#38c6f4] hover:underline text-sm">
              See the list →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trendingMovies.slice(0, 4).map((movie, index) => (
              <Link key={movie.id} href={`/movie/${movie.id}`} className="group">
                <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-3">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-5xl font-black text-white/20">{index + 1}</span>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <button className="w-8 h-10 bg-black/60 hover:bg-[#38c6f4] rounded flex items-center justify-center transition-colors">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                </div>
                <h3 className="text-white font-medium group-hover:text-[#38c6f4] transition-colors line-clamp-1">{movie.title}</h3>
                <p className="text-[#AAAAAA] text-sm">{movie.genres.slice(0, 2).join(' • ')}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* What to Watch */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-8 bg-[#38c6f4]" />
            <h2 className="text-2xl font-bold text-white">What to Watch</h2>
          </div>
          <p className="text-[#AAAAAA] mb-6 ml-4">Top picks • Trending • Fan favorites</p>

          {/* Tabs */}
          <div className="flex gap-6 mb-6 border-b border-[#2F2F2F]">
            <button className="px-1 py-3 text-white border-b-2 border-[#38c6f4] font-medium">
              In Theaters
            </button>
            <button className="px-1 py-3 text-[#AAAAAA] hover:text-white font-medium border-b-2 border-transparent hover:border-white/30 transition-colors">
              Coming Soon
            </button>
            <button className="px-1 py-3 text-[#AAAAAA] hover:text-white font-medium border-b-2 border-transparent hover:border-white/30 transition-colors">
              Streaming
            </button>
            <button className="px-1 py-3 text-[#AAAAAA] hover:text-white font-medium border-b-2 border-transparent hover:border-white/30 transition-colors">
              Top Rated
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {nowPlayingMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} size="medium" />
            ))}
          </div>
        </section>

        {/* Fan Favorites */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-[#38c6f4]" />
              <h2 className="text-2xl font-bold text-white">Fan Favorites</h2>
            </div>
            <Link href="#" className="text-[#38c6f4] hover:underline text-sm flex items-center gap-1">
              See all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <p className="text-[#AAAAAA] mb-6 ml-4">This week&apos;s top movies as rated by regular viewers</p>

          <div className="relative">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {[...nowPlayingMovies, ...comingSoonMovies].slice(0, 10).map((movie, index) => (
                <Link key={movie.id} href={`/movie/${movie.id}`} className="flex-shrink-0 w-[200px] group">
                  <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-3 bg-[#1a1a1a]">
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-0 left-0 w-10 h-12 bg-[#1F1F1F]/90 flex items-center justify-center">
                      <span className="text-white font-bold text-lg">{index + 1}</span>
                    </div>
                    <div className="absolute top-2 right-2">
                      <button className="w-8 h-10 bg-black/60 hover:bg-[#38c6f4] rounded flex items-center justify-center transition-colors">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <svg className="w-4 h-4 text-[#38c6f4]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-white font-medium">{(movie.userScore / 10).toFixed(1)}</span>
                    <span className="text-[#AAAAAA] text-sm">({Math.floor(movie.totalRatings / 1000)}K)</span>
                  </div>
                  <h3 className="text-white font-medium group-hover:text-[#38c6f4] transition-colors line-clamp-1">{movie.title}</h3>
                  <button className="mt-2 w-full py-2 bg-[#2F2F2F] hover:bg-[#3F3F3F] text-[#38c6f4] text-sm rounded flex items-center justify-center gap-2 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Watchlist
                  </button>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Exclusive Videos */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-[#38c6f4]" />
              <h2 className="text-2xl font-bold text-white">Exclusive Videos</h2>
            </div>
            <Link href="#" className="text-[#38c6f4] hover:underline text-sm flex items-center gap-1">
              Browse trailers
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <p className="text-[#AAAAAA] mb-6 ml-4">Behind the scenes, interviews, and more</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Making of Zootopia 2', subtitle: 'Exclusive Featurette', duration: '8:45', views: '2.3M', image: featuredMovie.backdrop },
              { title: 'Cast Interview: Nosferatu', subtitle: 'Behind The Scenes', duration: '12:30', views: '1.8M', image: nowPlayingMovies[0]?.backdrop },
              { title: 'Visual Effects Breakdown', subtitle: 'Captain America: Brave New World', duration: '6:22', views: '956K', image: comingSoonMovies[0]?.backdrop },
            ].map((video, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative aspect-video rounded-lg overflow-hidden mb-3">
                  <img
                    src={video.image}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg className="w-8 h-8 text-black ml-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-white text-sm rounded">
                    {video.duration}
                  </div>
                </div>
                <h3 className="text-white font-medium group-hover:text-[#38c6f4] transition-colors">{video.title}</h3>
                <p className="text-[#AAAAAA] text-sm">{video.subtitle}</p>
                <p className="text-[#AAAAAA] text-sm">{video.views} views</p>
              </div>
            ))}
          </div>
        </section>

        {/* Coming Soon */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-[#38c6f4]" />
              <h2 className="text-2xl font-bold text-white">Coming Soon to Theaters</h2>
            </div>
            <Link href="#" className="text-[#38c6f4] hover:underline text-sm flex items-center gap-1">
              View all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <p className="text-[#AAAAAA] mb-6 ml-4">Mark your calendar for these upcoming releases</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {comingSoonMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} size="medium" />
            ))}
          </div>
        </section>

        {/* Box Office */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-[#38c6f4]" />
              <h2 className="text-2xl font-bold text-white">Box Office</h2>
            </div>
            <Link href="#" className="text-[#38c6f4] hover:underline text-sm flex items-center gap-1">
              See full list
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <p className="text-[#AAAAAA] mb-6 ml-4">Weekend of January 24-26</p>

          <div className="bg-[#1F1F1F] rounded-xl overflow-hidden">
            <div className="grid grid-cols-12 gap-4 p-4 border-b border-[#2F2F2F] text-[#AAAAAA] text-sm font-medium">
              <div className="col-span-1">#</div>
              <div className="col-span-5">Title</div>
              <div className="col-span-2 text-right">Weekend</div>
              <div className="col-span-2 text-right">Total</div>
              <div className="col-span-2 text-right">Weeks</div>
            </div>
            {nowPlayingMovies.slice(0, 5).map((movie, index) => (
              <Link
                key={movie.id}
                href={`/movie/${movie.id}`}
                className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-[#2F2F2F] transition-colors border-b border-[#2F2F2F] last:border-b-0"
              >
                <div className="col-span-1 text-white font-bold">{index + 1}</div>
                <div className="col-span-5 flex items-center gap-3">
                  <img src={movie.poster} alt={movie.title} className="w-10 h-14 object-cover rounded" />
                  <div>
                    <h3 className="text-white font-medium hover:text-[#38c6f4]">{movie.title}</h3>
                    <p className="text-[#AAAAAA] text-sm">{movie.releaseDate}</p>
                  </div>
                </div>
                <div className="col-span-2 text-right text-white font-medium">${[52.3, 38.1, 24.7, 18.2, 12.5][index]}M</div>
                <div className="col-span-2 text-right text-[#AAAAAA]">${[156.8, 89.4, 67.2, 45.1, 28.9][index]}M</div>
                <div className="col-span-2 text-right text-[#AAAAAA]">{[3, 2, 4, 2, 1][index]}</div>
              </Link>
            ))}
          </div>
        </section>

        {/* Editorial Lists */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-[#38c6f4]" />
              <h2 className="text-2xl font-bold text-white">Editorial Lists</h2>
            </div>
            <Link href="#" className="text-[#38c6f4] hover:underline text-sm flex items-center gap-1">
              See all lists
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <p className="text-[#AAAAAA] mb-6 ml-4">Curated collections by our editors</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Best Movies of 2024', count: 50, image: nowPlayingMovies[0]?.backdrop, color: 'from-purple-600/80' },
              { title: 'Award Season Contenders', count: 25, image: nowPlayingMovies[1]?.backdrop, color: 'from-amber-600/80' },
              { title: 'Hidden Gems on Streaming', count: 30, image: comingSoonMovies[0]?.backdrop, color: 'from-emerald-600/80' },
              { title: 'Classic Must-Watch Films', count: 100, image: comingSoonMovies[1]?.backdrop, color: 'from-rose-600/80' },
            ].map((list, index) => (
              <Link key={index} href="#" className="group relative aspect-[4/3] rounded-xl overflow-hidden">
                <img
                  src={list.image}
                  alt={list.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${list.color} to-transparent`} />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-lg mb-1">{list.title}</h3>
                  <p className="text-white/80 text-sm">{list.count} titles</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Browse by Genre */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-[#38c6f4]" />
            <h2 className="text-2xl font-bold text-white">Browse by Genre</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {[
              { name: 'Action', icon: '💥' },
              { name: 'Comedy', icon: '😂' },
              { name: 'Drama', icon: '🎭' },
              { name: 'Horror', icon: '👻' },
              { name: 'Sci-Fi', icon: '🚀' },
              { name: 'Romance', icon: '💕' },
              { name: 'Animation', icon: '✨' },
              { name: 'Thriller', icon: '🔪' },
              { name: 'Documentary', icon: '🎬' },
              { name: 'Fantasy', icon: '🐉' },
              { name: 'Adventure', icon: '🗺️' },
              { name: 'Mystery', icon: '🔍' },
              { name: 'Crime', icon: '🚔' },
              { name: 'Family', icon: '👨‍👩‍👧‍👦' },
            ].map((genre) => (
              <Link
                key={genre.name}
                href={`/search?q=${genre.name.toLowerCase()}`}
                className="px-4 py-4 bg-[#1F1F1F] hover:bg-[#2F2F2F] text-white text-center rounded-xl transition-all hover:scale-105 flex flex-col items-center gap-2"
              >
                <span className="text-2xl">{genre.icon}</span>
                <span className="font-medium">{genre.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Top News */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-1 h-8 bg-[#38c6f4]" />
              <h2 className="text-2xl font-bold text-white">Top News</h2>
            </div>
            <Link href="#" className="text-[#38c6f4] hover:underline text-sm flex items-center gap-1">
              All news
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <p className="text-[#AAAAAA] mb-6 ml-4">The latest in movies and entertainment</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Featured News */}
            <div className="lg:col-span-2">
              <Link href="#" className="group block">
                <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800"
                    alt="Featured News"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="px-3 py-1 bg-[#38c6f4] text-black text-xs font-bold rounded mb-2 inline-block">BREAKING</span>
                    <h3 className="text-white text-2xl font-bold group-hover:text-[#38c6f4] transition-colors">
                      Oscars 2026: Complete List of Nominations Announced
                    </h3>
                  </div>
                </div>
                <p className="text-[#AAAAAA]">The Academy revealed its nominees for the 98th Academy Awards ceremony, with several surprises and snubs making headlines.</p>
                <p className="text-[#AAAAAA] text-sm mt-2">1 hour ago</p>
              </Link>
            </div>

            {/* Side News */}
            <div className="space-y-4">
              {[
                { title: 'Box Office: Record-Breaking Weekend for Animation', time: '3 hours ago' },
                { title: 'Streaming Wars: New Platform Launches This Spring', time: '5 hours ago' },
                { title: 'Director Announces Surprise Sequel to Hit Film', time: '8 hours ago' },
                { title: 'Exclusive: First Look at Upcoming Marvel Project', time: '12 hours ago' },
              ].map((news, index) => (
                <Link key={index} href="#" className="group flex gap-4 p-3 bg-[#1F1F1F] rounded-lg hover:bg-[#2F2F2F] transition-colors">
                  <div className="w-20 h-20 bg-[#2F2F2F] rounded-lg flex-shrink-0 flex items-center justify-center">
                    <svg className="w-8 h-8 text-[#AAAAAA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-white font-medium group-hover:text-[#38c6f4] transition-colors line-clamp-2">{news.title}</h3>
                    <p className="text-[#AAAAAA] text-sm mt-1">{news.time}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-[#121212] border-t border-[#2F2F2F] mt-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 xl:px-24 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">Get the App</h3>
              <Link href="#" className="text-[#38c6f4] hover:underline text-sm block mb-2">
                iOS App
              </Link>
              <Link href="#" className="text-[#38c6f4] hover:underline text-sm block">
                Android App
              </Link>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Explore</h3>
              <Link href="#" className="text-[#38c6f4] hover:underline text-sm block mb-2">
                Movies
              </Link>
              <Link href="#" className="text-[#38c6f4] hover:underline text-sm block mb-2">
                TV Shows
              </Link>
              <Link href="#" className="text-[#38c6f4] hover:underline text-sm block">
                Celebrities
              </Link>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Watch</h3>
              <Link href="#" className="text-[#38c6f4] hover:underline text-sm block mb-2">
                What to Watch
              </Link>
              <Link href="#" className="text-[#38c6f4] hover:underline text-sm block mb-2">
                Latest Trailers
              </Link>
              <Link href="#" className="text-[#38c6f4] hover:underline text-sm block">
                Originals
              </Link>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <Link href="#" className="text-white hover:text-[#38c6f4]">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </Link>
                <Link href="#" className="text-white hover:text-[#38c6f4]">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-[#2F2F2F] pt-6 text-center">
            <p className="text-[#AAAAAA] text-sm">
              © 2026 Moviefone | Find it. Watch it.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
