import React from 'react';
import { PageRoute } from './Header';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-[#2E2744] bg-[#161221] mt-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-start gap-3.5">
          <img
            src="./assets/aistudio/IMG_5302_859f20c1.jpeg"
            alt="Royal Crush game logo"
            referrerPolicy="no-referrer"
            className="w-11 h-11 rounded-xl object-cover border border-[#3B3257] shrink-0 mt-0.5"
          />
          <div>
            <p className="font-display text-lg font-extrabold text-[#F5F3FA]">
              Royal Crush
            </p>
            <p className="mt-1 text-sm text-[#B8AFCE]">
              Published by SunnySprout Games · Kid-Safe Match-3 · COPPA Compliant
            </p>
            <p className="mt-2 text-xs text-[#A89EC2]">
              Parent &amp; Guardian Privacy Desk: privacy@sunnysproutgames.com
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#B8AFCE]">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="hover:text-[#F5F3FA] hover:underline underline-offset-4 whitespace-nowrap"
          >
            Home
          </a>
          <a
            href="#demo"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'demo');
            }}
            className="hover:text-[#F5F3FA] hover:underline underline-offset-4 whitespace-nowrap"
          >
            Interactive Demo
          </a>
          <a
            href="#parents"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'parents');
            }}
            className="hover:text-[#F5F3FA] hover:underline underline-offset-4 whitespace-nowrap"
          >
            Parent Guide
          </a>
          <a
            href="#/privacy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('privacy');
            }}
            className="text-[#FF5278] font-semibold hover:underline underline-offset-4 whitespace-nowrap"
          >
            COPPA Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};
