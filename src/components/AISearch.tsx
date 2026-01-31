'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { getSearchSuggestions, parseNaturalLanguageQuery } from '@/lib/searchEngine';

export default function AISearch() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [interpretation, setInterpretation] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Update suggestions and interpretation as user types
  useEffect(() => {
    if (query.length > 1) {
      const newSuggestions = getSearchSuggestions(query);
      setSuggestions(newSuggestions);

      // Parse and show interpretation
      const parsed = parseNaturalLanguageQuery(query);
      setInterpretation(parsed.interpretation);
    } else {
      setSuggestions([]);
      setInterpretation('');
    }
  }, [query]);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (searchQuery: string = query) => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsOpen(false);
      setQuery('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (selectedIndex >= 0 && suggestions[selectedIndex]) {
        handleSearch(suggestions[selectedIndex]);
      } else {
        handleSearch();
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, -1));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  // Example queries to show when empty
  const exampleQueries = [
    'Funny animated movies for kids',
    'Scary movies with high ratings',
    'Marvel movies coming soon',
    'Movies with Keanu Reeves',
    'Action movies from 2024',
    'What movie Kate Hudson was recently nominated for',
  ];

  return (
    <div ref={containerRef} className="flex-1 max-w-2xl relative">
      {/* Search Input */}
      <div className="relative">
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center gap-2">
          {/* AI Sparkle Icon */}
          <svg className="w-5 h-5 text-[#38c6f4]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2Z" />
          </svg>
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Try: 'funny animated movies' or 'action films with high ratings'"
          className="w-full bg-white text-black pl-12 pr-10 py-2.5 rounded focus:outline-none focus:ring-2 focus:ring-[#38c6f4] placeholder:text-gray-500 text-sm"
        />
        <button
          onClick={() => handleSearch()}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 hover:bg-gray-100 rounded transition-colors"
        >
          <svg className="w-5 h-5 text-[#005f75]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a1a] rounded-lg shadow-2xl border border-[#2F2F2F] overflow-hidden z-50">
          {/* AI Interpretation */}
          {interpretation && query.length > 2 && (
            <div className="px-4 py-3 bg-gradient-to-r from-[#38c6f4]/10 to-transparent border-b border-[#2F2F2F]">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#38c6f4]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2Z" />
                </svg>
                <span className="text-[#38c6f4] text-xs font-medium">AI Understanding</span>
              </div>
              <p className="text-white text-sm mt-1">{interpretation}</p>
            </div>
          )}

          {/* Suggestions */}
          {suggestions.length > 0 ? (
            <div className="py-2">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSearch(suggestion)}
                  className={`w-full px-4 py-2 text-left text-sm flex items-center gap-3 transition-colors ${
                    index === selectedIndex
                      ? 'bg-[#38c6f4]/20 text-white'
                      : 'text-[#AAAAAA] hover:bg-[#2F2F2F] hover:text-white'
                  }`}
                >
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span>{suggestion}</span>
                </button>
              ))}
            </div>
          ) : query.length === 0 ? (
            <div className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <svg className="w-4 h-4 text-[#38c6f4]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <span className="text-white text-sm font-medium">Try AI-powered search</span>
              </div>
              <div className="space-y-1">
                {exampleQueries.map((example, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setQuery(example);
                      handleSearch(example);
                    }}
                    className="w-full px-3 py-2 text-left text-sm text-[#AAAAAA] hover:bg-[#2F2F2F] hover:text-white rounded transition-colors"
                  >
                    &ldquo;{example}&rdquo;
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {/* Search tip */}
          <div className="px-4 py-2 bg-[#121212] border-t border-[#2F2F2F]">
            <p className="text-[#666666] text-xs">
              Press <kbd className="px-1.5 py-0.5 bg-[#2F2F2F] rounded text-[#AAAAAA] mx-1">Enter</kbd> to search or use arrow keys to navigate
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
