import React, { useEffect, useState } from 'react';
import { ArrowRight, Lock, ShieldCheck, Sparkles, VolumeX, X } from 'lucide-react';
import { GAME_MECHANICS, GAME_SCREENSHOTS, ScreenshotItem } from '../data/gameContent';
import { PageRoute } from './Header';
import { MiniMatchBoard } from './MiniMatchBoard';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activeScreenshotIndex, setActiveScreenshotIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<ScreenshotItem | null>(null);

  const activeShot = GAME_SCREENSHOTS[activeScreenshotIndex];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxItem) {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <main className="w-full">
      {/* 1. Hero Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <div className="flex items-center gap-3.5">
                <img
                  src="./assets/aistudio/IMG_5302_859f20c1.jpeg"
                  alt="Royal Crush app icon"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-2xl object-cover border border-[#3B3257] shrink-0"
                />
                <div>
                  <p className="font-display text-sm font-bold text-[#F5F3FA]">
                    Royal Crush
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#A89EC2] tracking-[0.01em]">
                    Kids Match-3 Adventure · Ages 4–10 · 100% Ad-Free · COPPA Compliant
                  </p>
                </div>
              </div>

              <h1
                className="mt-5 font-display font-extrabold text-[#F5F3FA] tracking-tight leading-[1.08] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Match, Hatch, and Pop Through Colorful Worlds.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#C8C0DC] leading-relaxed max-w-[60ch] tracking-[0.005em]">
                Royal Crush is a joyful Match-3 puzzle game crafted for children and families.
                Match vibrant jelly candies next to speckled eggs to rescue little chicks, light up
                rainbow lightning blasts, and clear waffle and ice boards—without ads, countdown
                timers, or personal data tracking.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#demo"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-white bg-[#FF3864] hover:bg-[#FF5278] active:scale-[0.98] rounded-xl transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F3FA]"
                >
                  Try Interactive Demo
                </a>

                <a
                  href="#/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('privacy');
                  }}
                  className="inline-flex items-center gap-2 py-3 text-base font-semibold text-[#F5F3FA] hover:text-[#FF5278] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5278] rounded-xl"
                >
                  Read COPPA Privacy Policy
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Clean Typographic Proof Strip (No pill boxes) */}
            <div className="mt-10 pt-8 border-t border-[#2E2744] grid grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#F5F3FA] tabular-nums">
                  40+
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#A89EC2]">
                  Hand-tuned puzzle boards
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#FF5278] tabular-nums">
                  0
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#A89EC2]">
                  Third-party ads or trackers
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#60A5FA] tabular-nums">
                  100%
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#A89EC2]">
                  Offline &amp; kid-safe play
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Screenshot Stage */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#1B1628] border border-[#2E2744] rounded-3xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <p className="text-xs font-medium text-[#A89EC2]">
                  Real In-Game Footage · {activeShot.levelLabel}
                </p>
                <h2 className="font-display text-lg font-bold text-[#F5F3FA]">
                  {activeShot.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(activeShot)}
                className="px-3 py-1.5 text-xs font-semibold text-[#F5F3FA] bg-[#231D34] border border-[#3B3257] hover:bg-[#2D2643] rounded-lg whitespace-nowrap cursor-pointer"
              >
                Zoom View
              </button>
            </div>

            {/* Phone Screen Stage */}
            <div className="relative mx-auto w-full max-w-[240px] aspect-[9/16] rounded-2xl overflow-hidden bg-[#251E38] border border-[#3B3257]">
              <img
                src={activeShot.imagePath}
                alt={activeShot.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <p className="mt-4 text-xs text-[#B8AFCE] text-center">
              {activeShot.goals}
            </p>

            {/* Segmented Level Switcher Controls */}
            <div
              role="tablist"
              aria-label="Preview game levels"
              className="mt-4 grid grid-cols-5 gap-1 p-1 bg-[#231D34] rounded-xl"
            >
              {GAME_SCREENSHOTS.map((shot, idx) => {
                const active = idx === activeScreenshotIndex;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveScreenshotIndex(idx)}
                    className={`px-2 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap text-center cursor-pointer ${
                      active
                        ? 'bg-[#342B4F] text-[#F5F3FA]'
                        : 'text-[#A89EC2] hover:text-[#F5F3FA]'
                    }`}
                  >
                    {shot.levelLabel.replace('Level ', 'LV ')}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Mini-Board + Core Mechanics */}
      <section
        id="features"
        className="border-t border-[#2E2744] bg-[#151120] py-16 sm:py-20"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Playable Demo Board */}
          <div id="demo" className="lg:col-span-6 scroll-mt-24">
            <p className="text-sm font-medium text-[#FF5278]">
              Interactive Preview
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#F5F3FA] tracking-tight [text-wrap:balance]">
              Try a quick Match-3 board right here
            </h2>
            <p className="mt-2 mb-6 text-sm sm:text-base text-[#B8AFCE]">
              Click any two neighboring candies to swap them. Match three of the same color next to a
              speckled egg to hatch a baby chick!
            </p>
            <MiniMatchBoard />
          </div>

          {/* Right: Numbered Editorial Mechanics List */}
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[#60A5FA]">
              Built for Young Puzzle Fans
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#F5F3FA] tracking-tight [text-wrap:balance]">
              Gentle puzzles that reward curiosity
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#B8AFCE]">
              Every mechanic in Royal Crush is tuned to be joyful, readable, and stress-free for
              young players.
            </p>

            <div className="mt-8 divide-y divide-[#2E2744] border-t border-b border-[#2E2744]">
              {GAME_MECHANICS.map((item) => (
                <div key={item.number} className="py-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm font-bold text-[#FF5278] tabular-nums">
                      {item.number}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#F5F3FA]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-8 text-sm sm:text-base text-[#C8C0DC] leading-relaxed">
                    {item.description}
                  </p>
                  <p className="mt-1.5 pl-8 text-xs font-medium text-[#A89EC2]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Real Gameplay Screenshots Gallery */}
      <section
        id="gallery"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-20 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-[#A89EC2]">
              Inside the Game · Levels 23 to 32
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#F5F3FA] tracking-tight">
              Colorful boards, big rainbow combos
            </h2>
          </div>
          <p className="text-sm text-[#B8AFCE] max-w-md">
            Click any level snapshot to view the full-resolution gameplay board, boosters, and
            objectives.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {GAME_SCREENSHOTS.map((shot) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setLightboxItem(shot)}
              className="group text-left bg-[#1B1628] border border-[#2E2744] rounded-2xl p-3 hover:border-[#6D5AA1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5278]"
            >
              <div className="aspect-[9/16] w-full rounded-xl overflow-hidden bg-[#251E38]">
                <img
                  src={shot.imagePath}
                  alt={shot.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                />
              </div>
              <p className="mt-3 text-xs font-medium text-[#A89EC2]">
                {shot.levelLabel}
              </p>
              <h3 className="mt-0.5 font-display text-base font-bold text-[#F5F3FA]">
                {shot.title}
              </h3>
              <p className="mt-1 text-xs text-[#B8AFCE] line-clamp-2">
                {shot.caption}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* 4. Parent Trust & COPPA Promise */}
      <section
        id="parents"
        className="border-t border-[#2E2744] bg-[#161221] py-16 sm:py-20 scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#FF5278]">
                For Parents &amp; Guardians
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#F5F3FA] tracking-tight [text-wrap:balance]">
                Designed for peace of mind under COPPA
              </h2>
              <p className="mt-3 text-base text-[#C8C0DC] leading-relaxed">
                Children deserve a play space without hidden trackers, surprise purchases, or
                intrusive ads. Royal Crush follows strict Children’s Online Privacy Protection
                Act (COPPA) standards from the ground up.
              </p>
              <div className="mt-6">
                <a
                  href="#/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('privacy');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#110E1A] bg-[#F5F3FA] hover:bg-[#E2DCF0] rounded-xl transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5278]"
                >
                  View Full COPPA Privacy Policy
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#1B1628] border border-[#2E2744] rounded-2xl p-5">
                <ShieldCheck className="w-6 h-6 text-[#34D399]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-[#F5F3FA]">
                  No Personal Data Collected
                </h3>
                <p className="mt-1.5 text-sm text-[#B8AFCE]">
                  No sign-ups, names, emails, location tracking, or camera/microphone access from
                  children under 13.
                </p>
              </div>

              <div className="bg-[#1B1628] border border-[#2E2744] rounded-2xl p-5">
                <VolumeX className="w-6 h-6 text-[#FF5278]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-[#F5F3FA]">
                  Zero Third-Party Ads
                </h3>
                <p className="mt-1.5 text-sm text-[#B8AFCE]">
                  No ad banners, no pop-up video ads, and no behavioral analytics SDKs watching your
                  child play.
                </p>
              </div>

              <div className="bg-[#1B1628] border border-[#2E2744] rounded-2xl p-5">
                <Sparkles className="w-6 h-6 text-[#FACC15]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-[#F5F3FA]">
                  Local-Only Save Progress
                </h3>
                <p className="mt-1.5 text-sm text-[#B8AFCE]">
                  Unlocked levels, high scores, and sound settings remain strictly on your family’s
                  device.
                </p>
              </div>

              <div className="bg-[#1B1628] border border-[#2E2744] rounded-2xl p-5">
                <Lock className="w-6 h-6 text-[#60A5FA]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-base font-bold text-[#F5F3FA]">
                  Adult Parent Gate
                </h3>
                <p className="mt-1.5 text-sm text-[#B8AFCE]">
                  Support forms and external parent resources require solving an adult verification
                  check first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Inspecting Screenshots */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#0A0810]/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-[#1B1628] rounded-3xl border border-[#3B3257] max-w-lg w-full p-5 sm:p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-medium text-[#A89EC2]">
                  {lightboxItem.levelLabel} · {lightboxItem.goals}
                </p>
                <h3
                  id="lightbox-title"
                  className="font-display text-xl font-bold text-[#F5F3FA]"
                >
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close screenshot preview"
                className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-[#231D34] text-[#F5F3FA] hover:bg-[#2D2643] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mx-auto max-w-[280px] aspect-[9/16] rounded-2xl overflow-hidden bg-[#251E38] border border-[#3B3257]">
              <img
                src={lightboxItem.imagePath}
                alt={lightboxItem.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <p className="mt-4 text-sm text-[#B8AFCE] text-center">
              {lightboxItem.caption}
            </p>
          </div>
        </div>
      )}
    </main>
  );
};
