'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import MovieCard from '@/components/MovieCard';
import { featuredMovie, nowPlayingMovies, comingSoonMovies } from '@/data/movies';

const FALLBACK_BACKDROP = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&h=800&fit=crop';

export default function MoviePage() {
  const params = useParams();
  const [showVideo, setShowVideo] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [imgError, setImgError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Deduplicate movies by id to avoid React key warnings
  const allMoviesRaw = [featuredMovie, ...nowPlayingMovies, ...comingSoonMovies];
  const allMovies = allMoviesRaw.filter((m, idx, arr) => arr.findIndex(x => x.id === m.id) === idx);
  const movie = allMovies.find((m) => m.id === params.id) || featuredMovie;
  const relatedMovies = allMovies.filter((m) => m.id !== movie.id).slice(0, 6);

  // Autoplay trailer after showing image
  useEffect(() => {
    setShowVideo(false);
    setIsVideoReady(false);

    const imageTimer = setTimeout(() => {
      if (movie.trailerUrl) {
        setShowVideo(true);
      }
    }, 3000);

    return () => clearTimeout(imageTimer);
  }, [movie.trailerUrl]);

  useEffect(() => {
    if (showVideo && isVideoReady && videoRef.current) {
      videoRef.current.currentTime = 20;
      videoRef.current.play().catch(() => {});
    }
  }, [showVideo, isVideoReady]);

  // Video gallery data - organized by category
  const videoCategories = {
    trailers: [
      { id: 1, title: 'Official Trailer', type: 'Trailer', duration: '2:34', thumbnail: movie.backdrop, views: '12.4M', date: 'Oct 15, 2024' },
      { id: 2, title: 'Teaser Trailer', type: 'Teaser', duration: '1:23', thumbnail: movie.poster, views: '8.2M', date: 'Aug 22, 2024' },
      { id: 3, title: 'Final Trailer', type: 'Trailer', duration: '2:48', thumbnail: relatedMovies[0]?.backdrop || movie.backdrop, views: '5.1M', date: 'Nov 1, 2024' },
    ],
    behindTheScenes: [
      { id: 4, title: 'Making of ' + movie.title, type: 'Featurette', duration: '8:45', thumbnail: relatedMovies[1]?.backdrop || movie.backdrop, views: '2.3M', date: 'Nov 20, 2024' },
      { id: 5, title: 'Behind the Scenes', type: 'Clip', duration: '5:12', thumbnail: relatedMovies[2]?.backdrop || movie.backdrop, views: '1.8M', date: 'Nov 18, 2024' },
      { id: 6, title: 'Visual Effects Breakdown', type: 'Featurette', duration: '6:33', thumbnail: relatedMovies[3]?.poster || movie.poster, views: '956K', date: 'Nov 25, 2024' },
    ],
    interviews: [
      { id: 7, title: 'Cast Interviews', type: 'Interview', duration: '10:22', thumbnail: relatedMovies[4]?.backdrop || movie.backdrop, views: '1.2M', date: 'Nov 10, 2024' },
      { id: 8, title: 'Director\'s Vision', type: 'Interview', duration: '7:15', thumbnail: relatedMovies[0]?.poster || movie.poster, views: '845K', date: 'Nov 12, 2024' },
    ],
    clips: [
      { id: 9, title: 'Opening Scene', type: 'Clip', duration: '3:45', thumbnail: movie.backdrop, views: '3.4M', date: 'Nov 22, 2024' },
      { id: 10, title: 'Exclusive Clip', type: 'Clip', duration: '2:18', thumbnail: relatedMovies[1]?.poster || movie.poster, views: '2.1M', date: 'Nov 24, 2024' },
    ],
  };

  const allVideos = [...videoCategories.trailers, ...videoCategories.behindTheScenes, ...videoCategories.interviews, ...videoCategories.clips];

  return (
    <div className="min-h-screen bg-black">
      <Navigation />

      {/* Cinematic Full-Screen Hero */}
      <section className="relative h-[70vh] min-h-[500px]">
        {/* Background Video/Image */}
        <div className="absolute inset-0">
          <img
            src={imgError ? FALLBACK_BACKDROP : movie.backdrop}
            alt={movie.title}
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover transition-opacity duration-1000 ${
              showVideo && isVideoReady ? 'opacity-0' : 'opacity-100'
            }`}
          />

          {movie.trailerUrl && (
            <video
              ref={videoRef}
              src={movie.trailerUrl}
              muted
              playsInline
              loop
              onCanPlay={() => setIsVideoReady(true)}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                showVideo && isVideoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Gradient overlays for cinematic look */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />

          {/* Playing indicator */}
          {showVideo && isVideoReady && (
            <div className="absolute top-20 right-6 flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-white text-xs font-medium">Playing Trailer</span>
            </div>
          )}
        </div>

        {/* Content overlay */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-[1440px] mx-auto w-full px-6 pb-12">
            <div className="flex gap-8 items-end">
              {/* Poster */}
              <div className="hidden lg:block w-64 flex-shrink-0 -mb-24 z-10">
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className="w-full rounded-lg shadow-2xl border-4 border-black"
                />
              </div>

              {/* Info */}
              <div className="flex-1 pb-4">
                {/* Rating */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <svg className="w-5 h-5 text-[#38c6f4]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-white text-lg font-bold">{(movie.userScore / 10).toFixed(1)}</span>
                    <span className="text-white/60 text-sm">/10</span>
                  </div>
                  <span className="text-white/60 text-sm">{movie.totalRatings.toLocaleString()} ratings</span>
                </div>

                {/* Title */}
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-lg">
                  {movie.title}
                </h1>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 mb-6 text-white/80">
                  <span className="px-2 py-0.5 border border-white/40 rounded text-sm">{movie.rating}</span>
                  <span>{movie.year}</span>
                  <span className="w-1 h-1 bg-white/40 rounded-full" />
                  <span>{movie.duration}</span>
                  <span className="w-1 h-1 bg-white/40 rounded-full" />
                  <span>{movie.genres.slice(0, 3).join(' • ')}</span>
                </div>

                {/* Buttons */}
                <div className="flex gap-4">
                  <button className="flex items-center gap-3 px-8 py-4 bg-white hover:bg-white/90 text-black font-bold rounded-lg transition-all hover:scale-105">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                    Play Trailer
                  </button>
                  <button className="flex items-center gap-2 px-6 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold rounded-lg transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Watchlist
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content below hero */}
      <div className="relative z-10 bg-black">
        {/* Synopsis */}
        <section className="max-w-[1440px] mx-auto px-6 pt-32 lg:pt-16 pb-8">
          <div className="lg:ml-72">
            <p className="text-white/90 text-lg leading-relaxed max-w-3xl">{movie.synopsis}</p>
            {movie.crew && (
              <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
                {movie.crew.map((member, index) => (
                  <div key={index} className="text-sm">
                    <span className="text-white/50">{member.role.split(',')[0]} </span>
                    <Link href="#" className="text-[#38c6f4] hover:underline">{member.name}</Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Videos Gallery */}
        <section className="py-8">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-16">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-[#38c6f4]" />
                <h2 className="text-2xl font-bold text-white">Videos</h2>
                <span className="text-white/50">{allVideos.length}</span>
              </div>
              <Link href="#" className="text-[#38c6f4] hover:underline text-sm">See all videos</Link>
            </div>

            {/* Video Player + Sidebar Layout (IMDB Style) */}
            <div className="flex gap-6 flex-col lg:flex-row">
              {/* Main Video Player */}
              {movie.trailerUrl && (
                <div className="flex-1">
                  <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
                    <video
                      src={movie.trailerUrl}
                      controls
                      poster={movie.backdrop}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="mt-3">
                    <h3 className="text-white text-lg font-semibold">Official Trailer - {movie.title}</h3>
                    <p className="text-white/50 text-sm mt-1">{movie.releaseDate} • {movie.studio}</p>
                  </div>
                </div>
              )}

              {/* Video Sidebar - Vertical List */}
              <div className="lg:w-80 flex-shrink-0">
                <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Up Next</h3>
                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                  {allVideos.slice(0, 8).map((video) => (
                    <div key={video.id} className="group cursor-pointer flex gap-3 hover:bg-white/5 rounded-lg p-2 -ml-2 transition-colors">
                      <div className="relative w-40 flex-shrink-0 aspect-video rounded overflow-hidden">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-10 h-10 bg-black/60 rounded-full flex items-center justify-center group-hover:bg-black/80 transition-colors">
                            <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                            </svg>
                          </div>
                        </div>
                        <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/90 text-white text-[11px] rounded">
                          {video.duration}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0 py-0.5">
                        <h4 className="text-white text-sm font-medium group-hover:text-[#38c6f4] transition-colors line-clamp-2 leading-tight">{video.title}</h4>
                        <p className="text-white/40 text-xs mt-1">{video.type}</p>
                        <p className="text-white/40 text-xs">{video.views} views</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Cast Section with Animated Circles */}
        {movie.cast && (
          <section className="py-8 overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-16">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 bg-[#38c6f4]" />
                  <h2 className="text-2xl font-bold text-white">Top Cast</h2>
                </div>
                <Link href="#" className="text-[#38c6f4] hover:underline text-sm">See full cast</Link>
              </div>

              {/* Infinite scrolling cast - duplicated 4 times for seamless loop */}
              <div className="relative overflow-hidden">
                <div className="flex gap-8 animate-scroll-infinite">
                  {[...movie.cast, ...movie.cast, ...movie.cast, ...movie.cast].map((member, index) => (
                    <Link key={index} href="#" className="flex-shrink-0 group">
                      <div className="relative w-28 h-28 mb-3">
                        {/* Animated border on hover */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#38c6f4] via-[#FF6B6B] to-[#38c6f4] animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity p-[3px]">
                          <div className="w-full h-full rounded-full bg-[#1a1a1a]" />
                        </div>
                        {/* Avatar with real image */}
                        <div className="absolute inset-1 rounded-full overflow-hidden group-hover:scale-105 transition-transform">
                          {member.image ? (
                            <img
                              src={member.image}
                              alt={member.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#38c6f4] to-[#DBA506] flex items-center justify-center">
                              <span className="text-4xl font-bold text-black">{member.name.charAt(0)}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <h3 className="text-white text-sm font-medium text-center group-hover:text-[#38c6f4] transition-colors truncate w-28">{member.name.split(' ')[0]}</h3>
                      <p className="text-white/50 text-xs text-center truncate w-28">{member.role.split('/')[0].trim()}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Photos - Masonry Grid */}
        <section className="py-8">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-16">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-[#38c6f4]" />
                <h2 className="text-2xl font-bold text-white">Photos</h2>
                <span className="text-white/50">669</span>
                <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <button className="flex items-center gap-2 text-[#38c6f4] hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="text-sm font-medium">Add photo</span>
              </button>
            </div>

            {/* Masonry Grid */}
            <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
              {/* Large image */}
              <div className="col-span-2 row-span-2 rounded-lg overflow-hidden group cursor-pointer">
                <img src={movie.backdrop} alt="Photo 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              {/* Regular images */}
              <div className="col-span-1 row-span-1 rounded-lg overflow-hidden group cursor-pointer aspect-square">
                <img src={movie.poster} alt="Photo 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="col-span-1 row-span-1 rounded-lg overflow-hidden group cursor-pointer aspect-square">
                <img src={relatedMovies[0]?.backdrop || movie.backdrop} alt="Photo 3" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="col-span-2 row-span-1 rounded-lg overflow-hidden group cursor-pointer">
                <img src={relatedMovies[1]?.backdrop || movie.backdrop} alt="Photo 4" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="col-span-1 row-span-1 rounded-lg overflow-hidden group cursor-pointer aspect-square">
                <img src={relatedMovies[2]?.backdrop || movie.backdrop} alt="Photo 5" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="col-span-1 row-span-1 rounded-lg overflow-hidden group cursor-pointer aspect-square">
                <img src={relatedMovies[3]?.poster || movie.poster} alt="Photo 6" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="col-span-1 row-span-1 rounded-lg overflow-hidden group cursor-pointer aspect-square">
                <img src={relatedMovies[4]?.backdrop || movie.backdrop} alt="Photo 7" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="col-span-1 row-span-1 rounded-lg overflow-hidden group cursor-pointer aspect-square">
                <img src={movie.backdrop} alt="Photo 8" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              {/* View more badge */}
              <div className="col-span-1 row-span-1 rounded-lg overflow-hidden bg-[#1F1F1F] hover:bg-[#2F2F2F] transition-colors flex items-center justify-center cursor-pointer aspect-square">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">+663</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Where to Watch */}
        <section className="py-8 bg-[#0a0a0a]">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-8 bg-[#38c6f4]" />
              <h2 className="text-2xl font-bold text-white">Where to Watch</h2>
            </div>

            {/* Theaters & Showtimes */}
            {movie.status === 'now-playing' && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <svg className="w-5 h-5 text-[#38c6f4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Theaters Near You
                  </h3>
                  <button className="text-[#38c6f4] text-sm hover:underline flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    Change Location
                  </button>
                </div>

                <div className="space-y-4">
                  {[
                    { name: 'AMC Empire 25', distance: '0.3 mi', address: '234 W 42nd St, New York', times: ['10:30 AM', '1:15 PM', '4:00 PM', '6:45 PM', '9:30 PM', '11:15 PM'] },
                    { name: 'Regal Times Square', distance: '0.5 mi', address: '247 W 42nd St, New York', times: ['11:00 AM', '2:00 PM', '5:00 PM', '8:00 PM', '10:45 PM'] },
                    { name: 'Cinépolis Chelsea', distance: '1.2 mi', address: '260 W 23rd St, New York', times: ['12:30 PM', '3:30 PM', '6:30 PM', '9:15 PM'] },
                  ].map((theater) => (
                    <div key={theater.name} className="bg-[#1F1F1F] rounded-xl p-5">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="text-white font-semibold">{theater.name}</h4>
                          <p className="text-white/50 text-sm">{theater.address} • {theater.distance}</p>
                        </div>
                        <button className="text-white/50 hover:text-white transition-colors">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {theater.times.map((time) => (
                          <button
                            key={time}
                            className="px-4 py-2 bg-[#38c6f4]/10 hover:bg-[#38c6f4] text-[#38c6f4] hover:text-black border border-[#38c6f4]/30 hover:border-[#38c6f4] rounded-lg text-sm font-medium transition-all"
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/10">
                        <span className="text-xs text-white/40 flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          Reserved Seating
                        </span>
                        <span className="text-xs text-white/40">IMAX</span>
                        <span className="text-xs text-white/40">Dolby</span>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-4 py-3 bg-[#1F1F1F] hover:bg-[#2F2F2F] text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                  View All 24 Theaters
                </button>
              </div>
            )}

            {/* Streaming Platforms */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <svg className="w-5 h-5 text-[#38c6f4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Stream or Buy
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: 'Disney+', price: 'Included', color: '#0063e5', icon: 'D+' },
                  { name: 'Prime Video', price: 'Rent $3.99', color: '#00a8e1', icon: 'P' },
                  { name: 'Apple TV', price: 'Rent $4.99', color: '#000', icon: '' },
                  { name: 'Google Play', price: 'Rent $3.99', color: '#34a853', icon: 'G' },
                ].map((platform) => (
                  <div key={platform.name} className="bg-[#1F1F1F] hover:bg-[#2F2F2F] rounded-xl p-5 cursor-pointer transition-all hover:scale-105">
                    <div className="w-14 h-14 rounded-xl mb-4 flex items-center justify-center text-white font-bold text-xl" style={{ backgroundColor: platform.color }}>
                      {platform.icon || <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>}
                    </div>
                    <h3 className="text-white font-semibold mb-1">{platform.name}</h3>
                    <p className="text-white/50 text-sm">{platform.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* More Like This */}
        <section className="py-8">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-16">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-[#38c6f4]" />
                <h2 className="text-2xl font-bold text-white">More Like This</h2>
              </div>
              <Link href="#" className="text-[#38c6f4] hover:underline text-sm">See all</Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {relatedMovies.map((m) => (
                <MovieCard key={m.id} movie={m} size="medium" />
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-8">
          <div className="max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-16 text-center">
            <p className="text-white/40 text-sm">© 2026 Moviefone | Find it. Watch it.</p>
          </div>
        </footer>
      </div>

      <style jsx>{`
        @keyframes scroll-infinite {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-infinite {
          animation: scroll-infinite 30s linear infinite;
          width: max-content;
        }
        .animate-scroll-infinite:hover {
          animation-play-state: paused;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </div>
  );
}
