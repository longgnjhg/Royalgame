import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageRoute = 'home' | 'privacy';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#110E1A]/95 backdrop-blur-md border-b border-[#2E2744]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand icon + single-line wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-[#F5F3FA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5278] rounded"
        >
          <img
            src="./assets/aistudio/IMG_5302_859f20c1.jpeg"
            alt="Royal Crush game logo"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-lg object-cover border border-[#3B3257] shrink-0"
          />
          <span>Royal Crush</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8AFCE]"
        >
          <a
            href="#features"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'features');
            }}
            className="hover:text-[#F5F3FA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5278] rounded"
          >
            Features
          </a>
          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'gallery');
            }}
            className="hover:text-[#F5F3FA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5278] rounded"
          >
            Levels
          </a>
          <a
            href="#parents"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'parents');
            }}
            className="hover:text-[#F5F3FA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5278] rounded"
          >
            For Parents
          </a>
          <a
            href="#/privacy"
            onClick={(e) => {
              e.preventDefault();
              handleNav('privacy');
            }}
            aria-current={currentPage === 'privacy' ? 'page' : undefined}
            className={`hover:text-[#F5F3FA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5278] rounded ${
              currentPage === 'privacy' ? 'text-[#FF5278] font-semibold' : ''
            }`}
          >
            Privacy Policy
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('home', 'demo')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#FF3864] hover:bg-[#FF5278] active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F3FA] cursor-pointer"
          >
            Play Mini-Match
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#F5F3FA] hover:bg-[#231D34] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#2E2744] bg-[#110E1A] px-4 py-4 flex flex-col gap-2"
        >
          <a
            href="#features"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'features');
            }}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#F5F3FA] hover:bg-[#231D34]"
          >
            Features
          </a>
          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'gallery');
            }}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#F5F3FA] hover:bg-[#231D34]"
          >
            Levels
          </a>
          <a
            href="#parents"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home', 'parents');
            }}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#F5F3FA] hover:bg-[#231D34]"
          >
            For Parents
          </a>
          <a
            href="#/privacy"
            onClick={(e) => {
              e.preventDefault();
              handleNav('privacy');
            }}
            className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#FF5278] hover:bg-[#231D34]"
          >
            Privacy Policy
          </a>
          <button
            type="button"
            onClick={() => handleNav('home', 'demo')}
            className="mt-2 w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#FF3864] hover:bg-[#FF5278] rounded-xl cursor-pointer"
          >
            Play Mini-Match
          </button>
        </nav>
      )}
    </header>
  );
};
