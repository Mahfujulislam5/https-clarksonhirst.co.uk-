import { useState } from 'react';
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
            <mask id="ch-bite-mask-midnight">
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
            mask="url(#ch-bite-mask-midnight)"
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
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const activePreview = PRACTICE_CATEGORIES.find(
    (c) => c.id === activeCategoryId
  );
  const currentTheme = activePreview
    ? activePreview.theme
    : DEFAULT_CHAMBERS_THEME;

  const bannerSrc = activePreview
    ? activePreview.backdropImage
    : HERO_DEFAULT_IMAGE;

  const bannerAlt = activePreview
    ? activePreview.backdropAlt
    : 'Historic British Georgian legal chambers in twilight glow representing Clarkson Hirst Solicitors';

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -18, y: ny * -12 });
  };

  return (
    <section
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-[74px] transition-colors duration-700"
      style={{
        backgroundColor: currentTheme.baseBg,
        ['--hero-base' as string]: currentTheme.baseBg,
      }}
    >
      {/* Deep-Space Midnight Full-Bleed Hero Banner with Harmonized Category Atmosphere */}
      <div className="hero-plate-scrim absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-[-24px] transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          }}
        >
          <img
            src={HERO_DEFAULT_IMAGE}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className={`animate-hero-drift absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              activePreview ? 'opacity-0' : 'opacity-85'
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
                activePreview?.id === cat.id ? 'opacity-85' : 'opacity-0'
              }`}
            />
          ))}
        </div>

        {/* Celestial Deep-Space Radial Harmony */}
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse 75% 70% at 74% 34%, ${currentTheme.glowColor}, ${currentTheme.secondaryGlow} 48%, ${currentTheme.baseBg} 94%)`,
            mixBlendMode: 'screen',
            opacity: 0.72,
          }}
        />
      </div>

      {/* Main Hero Composition */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 lg:px-[75px] pt-10 md:pt-16 lg:pt-20 pb-10 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Typography Overlay — 80% Deep-Space Midnight Glass */}
          <div className="lg:col-span-7">
            <div
              className="pointer-card rounded-3xl backdrop-blur-xl border border-white/[0.14] border-t-white/[0.22] shadow-2xl p-7 md:p-10 transition-colors duration-700"
              style={{
                backgroundColor: currentTheme.surfaceBg,
                ['--card-glow' as string]: currentTheme.glowColor,
              }}
            >
              <p
                className="animate-rise-1 text-[13px] font-semibold tracking-[0.04em] mb-4 transition-colors duration-500"
                style={{ color: currentTheme.accentHex }}
              >
                {activePreview
                  ? `${activePreview.number} · ${activePreview.title} · ${activePreview.accreditation}`
                  : 'Clarkson Hirst Solicitors · Established Over 30 Years · SRA 543248'}
              </p>

              <h1 className="animate-rise-2 text-[clamp(2.15rem,4.4vw,3.95rem)] leading-[1.11] font-normal tracking-[-0.02em] text-[#f8fafc] text-balance">
                <span className="block">Trusted Legal Counsel</span>
                <span className="block">Across Lancashire &amp; Cumbria</span>
              </h1>

              <p className="animate-rise-3 mt-5 md:mt-6 max-w-[56ch] text-[16px] md:text-[18px] leading-[1.58] font-normal text-[#cbd5e1]">
                {activePreview
                  ? activePreview.summary
                  : 'Specialist legal representation for individuals, families, and businesses with upfront fee clarity, 24-hour callback response, and four North West offices.'}
              </p>

              <div className="animate-rise-4 mt-7 md:mt-9 flex flex-wrap items-center gap-5 sm:gap-7">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center h-[50px] px-8 rounded-full text-[#050814] text-[15.5px] font-semibold tracking-[-0.005em] whitespace-nowrap shrink-0 shadow-lg hover:opacity-90 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  style={{ backgroundColor: currentTheme.accentHex }}
                >
                  Get Started
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 h-[50px] text-[#f8fafc] text-[15.5px] font-medium tracking-[0.005em] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded px-1"
                >
                  <span>Explore Practice Areas</span>
                  <ArrowRight
                    className="w-4 h-4 transition-colors duration-500"
                    style={{ color: currentTheme.accentHex }}
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right Featured Hero Banner + 80% Midnight Category Switcher */}
          <div className="lg:col-span-5 animate-rise-4 space-y-4">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/[0.16] shadow-2xl bg-[#080d1e]">
              <img
                src={bannerSrc}
                alt={bannerAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div
                className="absolute inset-0 transition-colors duration-700"
                style={{
                  background: `linear-gradient(to top, ${currentTheme.baseBg} 4%, rgba(5,8,20,0.35) 45%, transparent 100%)`,
                }}
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p
                    className="text-[12px] font-medium transition-colors duration-500"
                    style={{ color: currentTheme.accentHex }}
                  >
                    {activePreview
                      ? activePreview.accreditation
                      : 'Lancaster · Kendal · Barrow · Blackpool'}
                  </p>
                  <p className="text-[18px] font-medium text-[#f8fafc] leading-snug">
                    {activePreview
                      ? activePreview.title
                      : 'Clarkson Hirst Solicitors'}
                  </p>
                </div>
                <span className="text-[12.5px] font-medium text-[#cbd5e1] tabular-nums shrink-0">
                  {activePreview ? activePreview.funding : '24h Callback'}
                </span>
              </div>
            </div>

            <div
              className="pointer-card rounded-2xl backdrop-blur-xl border border-white/[0.14] shadow-2xl p-4 md:p-5 transition-colors duration-700"
              style={{
                backgroundColor: currentTheme.surfaceBg,
                ['--card-glow' as string]: currentTheme.glowColor,
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[12.5px] font-medium text-[#cbd5e1]">
                  Explore Legal Categories
                </span>
                {activeCategoryId && (
                  <button
                    type="button"
                    onClick={() => onPreviewCategory(null)}
                    className="text-[12px] font-semibold transition-colors hover:text-[#f8fafc]"
                    style={{ color: currentTheme.accentHex }}
                  >
                    Reset Banner
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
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
                      className="text-left px-3 py-2 rounded-lg border text-[12.5px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                      style={
                        isFocused
                          ? {
                              backgroundColor: cat.theme.accentHex,
                              color: '#050814',
                              borderColor: cat.theme.accentHex,
                            }
                          : {
                              backgroundColor: 'rgba(255, 255, 255, 0.05)',
                              color: '#e2e8f0',
                              borderColor: 'rgba(255, 255, 255, 0.12)',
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

      {/* Bottom Accreditation Strip — 80% Deep-Space Midnight Overlay */}
      <div
        className="animate-fade-strip relative z-10 w-full border-t border-white/[0.1] backdrop-blur-xl transition-colors duration-700"
        style={{ backgroundColor: currentTheme.surfaceBg }}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px] py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-4 items-center text-[#94a3b8]">
            {ACCREDITATIONS.map((item) => (
              <div key={item.id} className="flex items-center gap-3 min-w-0">
                <span style={{ color: currentTheme.accentHex }}>
                  <AccreditationIcon id={item.id} />
                </span>
                <div className="min-w-0 leading-tight">
                  <div className="text-[14px] font-semibold tracking-[-0.01em] text-[#f8fafc] truncate">
                    {item.label}
                  </div>
                  <div className="text-[12px] font-normal text-[#94a3b8] tabular-nums truncate">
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
