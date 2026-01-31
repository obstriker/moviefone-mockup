'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import MovieCard from '@/components/MovieCard';
import { searchMovies, allMovies } from '@/lib/searchEngine';
import { searchIMDB, type IMDBResult } from '@/lib/imdbService';

// Filter chip component
function FilterChip({
  label,
  value,
  onRemove,
  color = 'default'
}: {
  label: string;
  value: string;
  onRemove?: () => void;
  color?: 'default' | 'genre' | 'year' | 'rating' | 'mood' | 'status';
}) {
  const colorClasses = {
    default: 'bg-[#2F2F2F] text-white',
    genre: 'bg-purple-900/50 text-purple-300 border border-purple-700',
    year: 'bg-blue-900/50 text-blue-300 border border-blue-700',
    rating: 'bg-yellow-900/50 text-yellow-300 border border-yellow-700',
    mood: 'bg-green-900/50 text-green-300 border border-green-700',
    status: 'bg-orange-900/50 text-orange-300 border border-orange-700',
  };

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${colorClasses[color]}`}>
      <span className="text-xs opacity-70">{label}:</span>
      <span className="font-medium">{value}</span>
      {onRemove && (
        <button onClick={onRemove} className="ml-1 hover:text-white transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  );
}

// Sidebar filter component
function FilterSection({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border-b border-[#2F2F2F] pb-4 mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-left"
      >
        <h3 className="text-white font-medium">{title}</h3>
        <svg
          className={`w-4 h-4 text-[#AAAAAA] transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && <div className="mt-3">{children}</div>}
    </div>
  );
}

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  // External results state (hidden source)
  const [externalResults, setExternalResults] = useState<IMDBResult[]>([]);
  const [externalLoading, setExternalLoading] = useState(false);

  // Fetch external results in background
  useEffect(() => {
    if (query.length > 1) {
      setExternalLoading(true);
      searchIMDB(query)
        .then(results => {
          setExternalResults(results);
          setExternalLoading(false);
        })
        .catch(() => {
          setExternalLoading(false);
        });
    } else {
      setExternalResults([]);
    }
  }, [query]);

  const [filters, setFilters] = useState<{
    genres: string[];
    yearMin: number | null;
    yearMax: number | null;
    ratingMin: number | null;
    status: string[];
    sortBy: 'relevance' | 'rating' | 'year' | 'title';
    sortOrder: 'asc' | 'desc';
  }>({
    genres: [],
    yearMin: null,
    yearMax: null,
    ratingMin: null,
    status: [],
    sortBy: 'relevance',
    sortOrder: 'desc',
  });

  // Initial search from NLP
  const { results: initialResults, parsed } = useMemo(() => {
    return searchMovies(query);
  }, [query]);

  // Apply additional manual filters
  const filteredResults = useMemo(() => {
    let results = initialResults;

    // Apply manual genre filter
    if (filters.genres.length > 0) {
      results = results.filter(movie =>
        filters.genres.some(g => movie.genres.includes(g))
      );
    }

    // Apply manual year filter
    if (filters.yearMin) {
      results = results.filter(movie => movie.year >= filters.yearMin!);
    }
    if (filters.yearMax) {
      results = results.filter(movie => movie.year <= filters.yearMax!);
    }

    // Apply manual rating filter
    if (filters.ratingMin) {
      results = results.filter(movie => movie.userScore >= filters.ratingMin!);
    }

    // Apply manual status filter
    if (filters.status.length > 0) {
      results = results.filter(movie =>
        movie.status && filters.status.includes(movie.status)
      );
    }

    // Apply sorting
    results = [...results].sort((a, b) => {
      switch (filters.sortBy) {
        case 'rating':
          return filters.sortOrder === 'desc' ? b.userScore - a.userScore : a.userScore - b.userScore;
        case 'year':
          return filters.sortOrder === 'desc' ? b.year - a.year : a.year - b.year;
        case 'title':
          return filters.sortOrder === 'asc' ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title);
        default:
          return b.userScore - a.userScore;
      }
    });

    return results;
  }, [initialResults, filters]);

  // Available genres from all movies
  const allGenres = useMemo(() => {
    const genres = new Set<string>();
    allMovies.forEach(movie => movie.genres.forEach(g => genres.add(g)));
    return Array.from(genres).sort();
  }, []);

  const toggleGenre = (genre: string) => {
    setFilters(prev => ({
      ...prev,
      genres: prev.genres.includes(genre)
        ? prev.genres.filter(g => g !== genre)
        : [...prev.genres, genre]
    }));
  };

  const toggleStatus = (status: string) => {
    setFilters(prev => ({
      ...prev,
      status: prev.status.includes(status)
        ? prev.status.filter(s => s !== status)
        : [...prev.status, status]
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      genres: [],
      yearMin: null,
      yearMax: null,
      ratingMin: null,
      status: [],
      sortBy: 'relevance',
      sortOrder: 'desc',
    });
  };

  const hasActiveFilters = filters.genres.length > 0 ||
    filters.yearMin !== null ||
    filters.yearMax !== null ||
    filters.ratingMin !== null ||
    filters.status.length > 0;

  return (
    <div className="min-h-screen bg-black">
      <Navigation />

      {/* Search Header */}
      <div className="bg-gradient-to-b from-[#1F1F1F] to-black py-8">
        <div className="max-w-[1440px] mx-auto px-6">
          {/* AI Interpretation Banner */}
          {query && (
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#38c6f4]/10 border border-[#38c6f4]/30 rounded-lg">
                <svg className="w-5 h-5 text-[#38c6f4]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2Z" />
                </svg>
                <span className="text-[#38c6f4] font-medium">AI Search:</span>
                <span className="text-white">{parsed.interpretation}</span>
              </div>
            </div>
          )}

          {/* Search Query */}
          <h1 className="text-3xl font-bold text-white mb-2">
            {query ? `Results for "${query}"` : 'Search Movies'}
          </h1>
          <p className="text-[#AAAAAA]">
            {filteredResults.length} {filteredResults.length === 1 ? 'movie' : 'movies'} found
          </p>

          {/* Active Filter Chips */}
          {(parsed.genres.length > 0 || parsed.years.min || parsed.years.max || parsed.rating.min || parsed.moods.length > 0 || parsed.status.length > 0 || hasActiveFilters) && (
            <div className="flex flex-wrap gap-2 mt-4">
              {/* NLP-detected filters */}
              {parsed.genres.map(genre => (
                <FilterChip key={`nlp-${genre}`} label="Genre" value={genre} color="genre" />
              ))}
              {parsed.years.exact && (
                <FilterChip label="Year" value={String(parsed.years.exact)} color="year" />
              )}
              {parsed.years.min && !parsed.years.exact && (
                <FilterChip label="From" value={String(parsed.years.min)} color="year" />
              )}
              {parsed.years.max && !parsed.years.exact && (
                <FilterChip label="To" value={String(parsed.years.max)} color="year" />
              )}
              {parsed.rating.min && (
                <FilterChip label="Min Rating" value={`${(parsed.rating.min / 10).toFixed(1)}/10`} color="rating" />
              )}
              {parsed.moods.map(mood => (
                <FilterChip key={`nlp-mood-${mood}`} label="Mood" value={mood} color="mood" />
              ))}
              {parsed.status.map(status => (
                <FilterChip key={`nlp-status-${status}`} label="Status" value={status.replace('-', ' ')} color="status" />
              ))}

              {/* Manual filters */}
              {filters.genres.map(genre => (
                <FilterChip
                  key={`manual-${genre}`}
                  label="Genre"
                  value={genre}
                  color="genre"
                  onRemove={() => toggleGenre(genre)}
                />
              ))}
              {filters.ratingMin && (
                <FilterChip
                  label="Min Rating"
                  value={`${filters.ratingMin}%`}
                  color="rating"
                  onRemove={() => setFilters(prev => ({ ...prev, ratingMin: null }))}
                />
              )}

              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="px-3 py-1 text-sm text-[#38c6f4] hover:text-white transition-colors"
                >
                  Clear all filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-6 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside className="w-64 flex-shrink-0 hidden lg:block">
            <div className="sticky top-20 bg-[#1F1F1F] rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-bold">Filters</h2>
                {hasActiveFilters && (
                  <button
                    onClick={clearAllFilters}
                    className="text-xs text-[#38c6f4] hover:text-white"
                  >
                    Reset
                  </button>
                )}
              </div>

              {/* Genre Filter */}
              <FilterSection title="Genre">
                <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-hide">
                  {allGenres.map(genre => (
                    <label key={genre} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.genres.includes(genre)}
                        onChange={() => toggleGenre(genre)}
                        className="w-4 h-4 rounded border-[#3F3F3F] bg-[#2F2F2F] text-[#38c6f4] focus:ring-[#38c6f4]"
                      />
                      <span className="text-[#AAAAAA] text-sm group-hover:text-white transition-colors">
                        {genre}
                      </span>
                    </label>
                  ))}
                </div>
              </FilterSection>

              {/* Year Filter */}
              <FilterSection title="Year">
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="From"
                    value={filters.yearMin || ''}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      yearMin: e.target.value ? parseInt(e.target.value) : null
                    }))}
                    className="w-full bg-[#2F2F2F] text-white text-sm px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-[#38c6f4]"
                  />
                  <input
                    type="number"
                    placeholder="To"
                    value={filters.yearMax || ''}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      yearMax: e.target.value ? parseInt(e.target.value) : null
                    }))}
                    className="w-full bg-[#2F2F2F] text-white text-sm px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-[#38c6f4]"
                  />
                </div>
              </FilterSection>

              {/* Rating Filter */}
              <FilterSection title="Minimum Rating">
                <div className="space-y-2">
                  {[90, 80, 70, 60, 50].map(rating => (
                    <label key={rating} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="radio"
                        name="rating"
                        checked={filters.ratingMin === rating}
                        onChange={() => setFilters(prev => ({ ...prev, ratingMin: rating }))}
                        className="w-4 h-4 border-[#3F3F3F] bg-[#2F2F2F] text-[#38c6f4] focus:ring-[#38c6f4]"
                      />
                      <span className="text-[#AAAAAA] text-sm group-hover:text-white transition-colors flex items-center gap-1">
                        <svg className="w-4 h-4 text-[#38c6f4]" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        {(rating / 10).toFixed(0)}+ / 10
                      </span>
                    </label>
                  ))}
                  {filters.ratingMin && (
                    <button
                      onClick={() => setFilters(prev => ({ ...prev, ratingMin: null }))}
                      className="text-xs text-[#38c6f4] hover:text-white"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </FilterSection>

              {/* Status Filter */}
              <FilterSection title="Availability">
                <div className="space-y-2">
                  {[
                    { value: 'now-playing', label: 'In Theaters' },
                    { value: 'coming-soon', label: 'Coming Soon' },
                    { value: 'released', label: 'Released' },
                  ].map(({ value, label }) => (
                    <label key={value} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={filters.status.includes(value)}
                        onChange={() => toggleStatus(value)}
                        className="w-4 h-4 rounded border-[#3F3F3F] bg-[#2F2F2F] text-[#38c6f4] focus:ring-[#38c6f4]"
                      />
                      <span className="text-[#AAAAAA] text-sm group-hover:text-white transition-colors">
                        {label}
                      </span>
                    </label>
                  ))}
                </div>
              </FilterSection>

              {/* Sort */}
              <FilterSection title="Sort By">
                <select
                  value={`${filters.sortBy}-${filters.sortOrder}`}
                  onChange={(e) => {
                    const [sortBy, sortOrder] = e.target.value.split('-') as [typeof filters.sortBy, typeof filters.sortOrder];
                    setFilters(prev => ({ ...prev, sortBy, sortOrder }));
                  }}
                  className="w-full bg-[#2F2F2F] text-white text-sm px-3 py-2 rounded focus:outline-none focus:ring-1 focus:ring-[#38c6f4]"
                >
                  <option value="relevance-desc">Relevance</option>
                  <option value="rating-desc">Highest Rated</option>
                  <option value="rating-asc">Lowest Rated</option>
                  <option value="year-desc">Newest First</option>
                  <option value="year-asc">Oldest First</option>
                  <option value="title-asc">Title A-Z</option>
                  <option value="title-desc">Title Z-A</option>
                </select>
              </FilterSection>
            </div>
          </aside>

          {/* Results Grid */}
          <main className="flex-1">
            {/* Results */}
            {(filteredResults.length > 0 || externalResults.length > 0 || externalLoading) ? (
              <>
                {/* Local Results */}
                {filteredResults.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 mb-8">
                    {filteredResults.map((movie) => (
                      <MovieCard key={movie.id} movie={movie} size="medium" />
                    ))}
                  </div>
                )}

                {/* External Results - No branding */}
                {externalLoading && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="aspect-[2/3] bg-[#2F2F2F] rounded mb-2" />
                        <div className="h-4 bg-[#2F2F2F] rounded w-3/4 mb-2" />
                        <div className="h-3 bg-[#2F2F2F] rounded w-1/2" />
                      </div>
                    ))}
                  </div>
                )}

                {!externalLoading && externalResults.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
                    {externalResults.map((item) => {
                      const CardContent = (
                        <>
                          <div className="relative aspect-[2/3] rounded overflow-hidden mb-2 bg-[#1a1a1a] border border-[#2F2F2F]">
                            <img
                              src={item.poster}
                              alt={item.title}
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
                            <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/80 px-2 py-1 rounded">
                              <svg className="w-4 h-4 text-[#f2d100]" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                              <span className="text-white text-sm font-medium">{item.rating.toFixed(1)}</span>
                            </div>
                          </div>
                          {/* Movie Info */}
                          <div className="space-y-1">
                            <h3 className="text-white font-medium text-sm group-hover:text-[#38c6f4] line-clamp-2 leading-tight transition-colors">
                              {item.title}
                            </h3>
                            <div className="flex items-center gap-2 text-xs text-[#AAAAAA]">
                              <span>{item.year}</span>
                              <span>•</span>
                              <span>{item.runtime}</span>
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
                        </>
                      );

                      return item.localId ? (
                        <Link key={item.imdbId} href={`/movie/${item.localId}`} className="group cursor-pointer">
                          {CardContent}
                        </Link>
                      ) : (
                        <div key={item.imdbId} className="group cursor-pointer">
                          {CardContent}
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-[#1F1F1F] rounded-full mb-4">
                  <svg className="w-10 h-10 text-[#AAAAAA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-white mb-2">No movies found</h2>
                <p className="text-[#AAAAAA] mb-6">
                  Try adjusting your search or filters to find what you&apos;re looking for
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Link
                    href="/search?q=action movies"
                    className="px-4 py-2 bg-[#2F2F2F] text-white rounded hover:bg-[#3F3F3F] transition-colors"
                  >
                    Action Movies
                  </Link>
                  <Link
                    href="/search?q=comedy"
                    className="px-4 py-2 bg-[#2F2F2F] text-white rounded hover:bg-[#3F3F3F] transition-colors"
                  >
                    Comedies
                  </Link>
                  <Link
                    href="/search?q=coming soon"
                    className="px-4 py-2 bg-[#2F2F2F] text-white rounded hover:bg-[#3F3F3F] transition-colors"
                  >
                    Coming Soon
                  </Link>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

// Loading skeleton for search results
function SearchLoading() {
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <div className="bg-gradient-to-b from-[#1F1F1F] to-black py-8">
        <div className="max-w-[1440px] mx-auto px-6">
          <div className="h-8 w-64 bg-[#2F2F2F] rounded animate-pulse mb-4" />
          <div className="h-4 w-32 bg-[#2F2F2F] rounded animate-pulse" />
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto px-6 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[2/3] bg-[#2F2F2F] rounded mb-2" />
              <div className="h-4 bg-[#2F2F2F] rounded w-3/4 mb-2" />
              <div className="h-3 bg-[#2F2F2F] rounded w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchLoading />}>
      <SearchContent />
    </Suspense>
  );
}
