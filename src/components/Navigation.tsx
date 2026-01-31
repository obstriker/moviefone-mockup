'use client';

import Link from 'next/link';
import AISearch from './AISearch';

export default function Navigation() {
  return (
    <nav className="bg-black sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex items-center h-14">
          {/* Moviefone Logo */}
          <Link href="/" className="flex items-center mr-8">
            <div className="flex items-center gap-1">
              <span className="text-white font-bold text-2xl tracking-tight">moviefone</span>
              <span className="text-[#38c6f4] text-xs hidden sm:block">find it. watch it.</span>
            </div>
          </Link>

          {/* Menu Icon */}
          <button className="flex items-center gap-1 text-white hover:bg-[#1a1a1a] px-3 py-1 rounded mr-6 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span className="text-sm font-medium">Menu</span>
          </button>

          {/* AI Search Bar */}
          <AISearch />

          {/* Right Side */}
          <div className="flex items-center gap-4 ml-6">
            <Link href="#" className="text-white hover:text-[#38c6f4] text-sm transition-colors">
              Movies
            </Link>
            <Link href="#" className="text-white hover:text-[#38c6f4] text-sm transition-colors hidden md:block">
              Showtimes
            </Link>
            <button className="text-white hover:text-[#38c6f4] transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
