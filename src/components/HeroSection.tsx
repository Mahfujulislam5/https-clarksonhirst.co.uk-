import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ACCREDITATIONS,
  DEFAULT_CHAMBERS_THEME,
  HERO_DEFAULT_IMAGE,
  PRACTICE_CATEGORIES,
} from '../data/clarksonHirstData';

interface HeroSectionProps {
  activeCategoryId: string | null;
  onPreviewCategory: (categoryId: string | null) => void;
  onJumpToCategory: (categoryId: string) => void;
}

function AccreditationIcon({ id }: { id: string }) {
  switch (id) {
    case 'sra':
      return (
        <svg viewBox="0 0 30 31" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <defs>
            <mask id="ch-bite-mask">
              <rect width="30" height="31" fill="white" />
              <circle cx="19.5" cy="10.5" r="5.1" fill="black" />
            </mask>
          </defs>
          <rect
            x="3"
            y="3"
            width="24"
            height="25"
            rx="3"
            fill="currentColor"
            mask="url(#ch-bite-mask)"
          />
          <circle cx="19.5" cy="10.5" r="2.8" fill="currentColor" />
        </svg>
      );
    case 'cqs':
      return (
        <svg viewBox="0 0 25 30" className="w-5 h-6 shrink-0" fill="none" aria-hidden="true">
          <rect x="1.5" y="3" width="4.5" height="24" rx="2.25" fill="currentColor" />
          <path
            d="M15.5 6C10.529 6 6.5 10.029 6.5 15C6.5 19.971 10.529 24 15.5 24C20.471 24 24.5 19.971 24.5 15C24.5 10.029 20.471 6 15.5 6ZM15.5 19.5C13.015 19.5 11 17.485 11 15C11 12.515 13.015 10.5 15.5 10.5V19.5Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'lexcel':
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="11.5" stroke="currentColor" strokeWidth="2.8" />
          <path
            d="M7 14C9.5 10.5 12.5 10.5 14 14C15.5 17.5 18.5 17.5 21 14"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'crime':
      return (
        <svg viewBox="0 0 28 26" className="w-6 h-5 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M4 13C7.5 6 11.5 4 14 4C16.5 4 20.5 6 24 13H4Z"
            fill="currentColor"
          />
          <path
            d="M4 17.5H24M6 22H22"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M14 3L23 6.8V13.4C23 18.9 19.1 23.8 14 25.4C8.9 23.8 5 18.9 5 13.4V6.8L14 3Z"
            stroke="currentColor"
            strokeWidth="2.4"
          />
          <path
            d="M10.5 14.2L13 16.7L17.8 11.6"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export default function HeroSection({
  activeCategoryId,
  onPreviewCategory,
  onJumpToCategory,
}: HeroSectionProps) {
  const backdropLayerRef = useRef<HTMLDivElement>(null);
  const typographyLayerRef = useRef<HTMLDivElement>(null);
  const selectorLayerRef = useRef<HTMLDivElement>(null);
  const targetOffset = useRef({ x: 0, y: 0 });
  const currentOffset = useRef({ x: 0, y: 0 });

  const activePreview = PRACTICE_CATEGORIES.find(
    (c) => c.id === activeCategoryId
  );
  const currentTheme = activePreview
    ? activePreview.theme
    : DEFAULT_CHAMBERS_THEME;

  // High-fidelity lerped multi-depth cursor-following parallax
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;

    const tick = () => {
      currentOffset.current.x +=
        (targetOffset.current.x - currentOffset.current.x) * 0.08;
      currentOffset.current.y +=
        (targetOffset.current.y - currentOffset.current.y) * 0.08;

      const { x, y } = currentOffset.current;

      if (backdropLayerRef.current) {
        backdropLayerRef.current.style.transform = `translate3d(${x * -22}px, ${y * -14}px, 0)`;
      }
      if (typographyLayerRef.current) {
        typographyLayerRef.current.style.transform = `translate3d(${x * 8}px, ${y * 5}px, 0)`;
      }
      if (selectorLayerRef.current) {
        selectorLayerRef.current.style.transform = `translate3d(${x * 13}px, ${y * 9}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    targetOffset.current = {
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    };
  };

  const handlePointerLeave = () => {
    targetOffset.current = { x: 0, y: 0 };
  };

  return (
    <section
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-[74px] transition-colors duration-700"
      style={{
        backgroundColor: '#040711',
        ['--hero-base' as string]: '#040711',
      }}
    >
      {/* Cinematic Deep-Space Midnight Backdrop + Category Accent Harmony */}
      <div className="hero-plate-scrim absolute inset-0 overflow-hidden pointer-events-none">
        <div
          ref={backdropLayerRef}
          className="absolute inset-[-32px] will-change-transform"
        >
          <img
            src={HERO_DEFAULT_IMAGE}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className={`animate-hero-drift absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              activePreview ? 'opacity-0' : 'opacity-80'
            }`}
          />

          {PRACTICE_CATEGORIES.map((cat) => (
            <img
              key={cat.id}
              src={cat.backdropImage}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className={`animate-hero-drift absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
                activePreview?.id === cat.id ? 'opacity-80' : 'opacity-0'
              }`}
            />
          ))}
        </div>

        {/* Deep-Space Midnight Atmospheric Gradient Harmonized with Active Category Accent */}
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse 72% 65% at 74% 36%, ${currentTheme.glowColor}, rgba(10, 18, 42, 0.52) 48%, #040711 94%)`,
            mixBlendMode: 'screen',
            opacity: 0.72,
          }}
        />
        <div
          className="absolute inset-0 transition-colors duration-700"
          style={{
            background: `linear-gradient(115deg, rgba(4, 7, 17, 0.94) 14%, rgba(4, 7, 17, 0.55) 54%, rgba(4, 7, 17, 0.72) 100%)`,
          }}
        />
      </div>

      {/* Main Hero Composition with Smooth Multi-Depth Parallax */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-[75px] pt-12 md:pt-20 lg:pt-24 pb-10 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left Dominant Typography & CTA (Parallax Mid-Layer) */}
          <div
            ref={typographyLayerRef}
            className="lg:col-span-8 will-change-transform"
          >
            <p
              className="animate-rise-1 text-[13px] font-medium tracking-[0.04em] mb-4 transition-colors duration-500"
              style={{ color: currentTheme.accentHex }}
            >
              {activePreview
                ? `${activePreview.number} · ${activePreview.title} · ${activePreview.accreditation}`
                : 'Clarkson Hirst Solicitors · Established Over 30 Years · SRA 543248'}
            </p>

            <h1 className="animate-rise-2 text-[clamp(2.35rem,5vw,4.35rem)] leading-[1.11] font-normal tracking-[-0.015em] text-[#f8fafc] text-balance drop-shadow-[0_2px_18px_rgba(4,7,17,0.75)]">
              <span className="block">Trusted Legal Counsel</span>
              <span className="block">Across Lancashire &amp; Cumbria</span>
            </h1>

            <p className="animate-rise-3 mt-6 md:mt-8 max-w-[58ch] text-[16px] md:text-[18.5px] leading-[1.54] font-normal text-[#d4dce8] drop-shadow-[0_1px_12px_rgba(4,7,17,0.85)]">
              {activePreview
                ? activePreview.summary
                : 'Specialist legal representation for individuals, families, and businesses with upfront fee clarity, 24-hour callback response, and four North West offices.'}
            </p>

            <div className="animate-rise-4 mt-8 md:mt-10 flex flex-wrap items-center gap-6 sm:gap-8">
              <a
                href="#callback"
                className="inline-flex items-center justify-center h-[50px] px-8 rounded-full bg-[#ffffff] text-[#040711] text-[15.5px] md:text-[16.5px] font-semibold tracking-[-0.005em] whitespace-nowrap shrink-0 hover:bg-[#f2e8d4] transition-colors duration-150 shadow-[0_8px_28px_rgba(0,0,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Get Started
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 h-[50px] text-[#f8fafc] text-[15.5px] md:text-[16.5px] font-medium tracking-[0.005em] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded px-1"
              >
                <span>Explore Practice Areas</span>
                <ArrowRight
                  className="w-4 h-4 transition-colors duration-500"
                  style={{ color: currentTheme.accentHex }}
                />
              </a>
            </div>
          </div>

          {/* Right Interactive Category Atmosphere Selector (Parallax Fore-Layer) */}
          <div
            ref={selectorLayerRef}
            className="lg:col-span-4 animate-rise-4 will-change-transform"
          >
            <div
              className="pointer-card rounded-2xl backdrop-blur-2xl border border-white/[0.14] p-5 md:p-6 shadow-[0_20px_50px_rgba(2,4,10,0.65)] transition-colors duration-700"
              style={{
                backgroundColor: 'rgba(6, 11, 24, 0.78)',
                ['--card-glow' as string]: currentTheme.glowColor,
              }}
            >
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-[12.5px] font-medium text-[#cbd2de]">
                  Explore Legal Categories
                </span>
                {activeCategoryId && (
                  <button
                    type="button"
                    onClick={() => onPreviewCategory(null)}
                    className="text-[12px] font-medium transition-colors hover:text-[#f8fafc]"
                    style={{ color: currentTheme.accentHex }}
                  >
                    Reset View
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2">
                {PRACTICE_CATEGORIES.map((cat) => {
                  const isFocused = activeCategoryId === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onMouseEnter={() => onPreviewCategory(cat.id)}
                      onFocus={() => onPreviewCategory(cat.id)}
                      onClick={() => {
                        onPreviewCategory(cat.id);
                        onJumpToCategory(cat.id);
                      }}
                      className="text-left px-3.5 py-2.5 rounded-lg border text-[13px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                      style={
                        isFocused
                          ? {
                              backgroundColor: cat.theme.accentHex,
                              color: '#040711',
                              borderColor: cat.theme.accentHex,
                            }
                          : {
                              backgroundColor: 'rgba(255, 255, 255, 0.04)',
                              color: '#e2e8f0',
                              borderColor: 'rgba(255, 255, 255, 0.1)',
                            }
                      }
                    >
                      <span className="block truncate">{cat.shortLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Accreditation Strip */}
      <div
        className="animate-fade-strip relative z-10 w-full border-t border-white/[0.1] backdrop-blur-md transition-colors duration-700"
        style={{ backgroundColor: 'rgba(4, 7, 17, 0.68)' }}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px] py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-4 items-center text-[#96a0b3]">
            {ACCREDITATIONS.map((item) => (
              <div key={item.id} className="flex items-center gap-3 min-w-0">
                <span style={{ color: currentTheme.accentHex }}>
                  <AccreditationIcon id={item.id} />
                </span>
                <div className="min-w-0 leading-tight">
                  <div className="text-[14px] font-semibold tracking-[-0.01em] text-[#e2e8f0] truncate">
                    {item.label}
                  </div>
                  <div className="text-[12px] font-normal text-[#96a0b3] tabular-nums truncate">
                    {item.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
