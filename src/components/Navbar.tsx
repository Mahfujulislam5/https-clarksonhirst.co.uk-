import { ReactNode, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PRACTICE_CATEGORIES } from '../data/clarksonHirstData';

interface NavbarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  accentHex: string;
  glowColor: string;
  onSelectService: (categoryId: string) => void;
}

const ABOUT_SUBLINKS = [
  { label: 'About Us & Heritage', href: '#about' },
  { label: 'Our Values & Client Charter', href: '#charter' },
  { label: 'Client Feedback', href: '#feedback' },
];

function MagneticControl({
  children,
  strength = 0.28,
  className = '',
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    const clampedX = Math.max(-7, Math.min(7, dx));
    const clampedY = Math.max(-5, Math.min(5, dy));
    el.style.transition = 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)';
    el.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = 'translate3d(0px, 0px, 0)';
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-flex items-center ${className}`}
    >
      {children}
    </div>
  );
}

export function BrandMark({ className = 'w-7 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 31.5 48.5"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="ch-brand-grad"
          x1="8"
          y1="0"
          x2="34.1"
          y2="28.9"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#b9c3d4" />
          <stop offset="0.34" stopColor="#d9b675" />
          <stop offset="0.55" stopColor="#5d687d" />
          <stop offset="0.82" stopColor="#c7d0df" />
          <stop offset="1" stopColor="#f8fafc" />
        </linearGradient>
      </defs>
      <path
        d="M21.5 0 L21.5 19.5 L31.5 19.5 L31.5 29 L10 48.5 L10 28.5 L0.5 28.5 L0.5 18.5 Z"
        fill="url(#ch-brand-grad)"
      />
      <rect x="0.5" y="18.5" width="9" height="10" fill="#f8fafc" />
      <rect x="22" y="19.5" width="9.5" height="9.5" fill="#f8fafc" />
    </svg>
  );
}

export default function Navbar({
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  accentHex,
  glowColor,
  onSelectService,
}: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<'about' | 'services' | null>(
    null
  );
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openDropdown) setOpenDropdown(null);
        if (menuOpen) onCloseMenu();
      }
    };
    const handleResize = () => {
      if (window.innerWidth / window.innerHeight > 1.1 && menuOpen) {
        onCloseMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen, openDropdown, onCloseMenu]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const staggerStyle = (delayMs: number) => ({
    transitionDelay: menuOpen ? `${delayMs}ms` : '0ms',
    transform: menuOpen ? 'translateY(0)' : 'translateY(16px)',
    opacity: menuOpen ? 1 : 0,
  });

  return (
    <>
      <header className="animate-rise-1 fixed top-0 inset-x-0 z-50 bg-[#040711]/78 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px] h-[74px] flex items-center justify-between gap-8">
          <MagneticControl strength={0.18}>
            <a
              href="#top"
              aria-label="Clarkson Hirst Solicitors Home"
              className="flex items-center gap-3.5 text-[#f8fafc] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
            >
              <BrandMark className="w-[24px] h-[36px] shrink-0" />
              <span className="text-[18px] font-medium tracking-[-0.015em] text-[#f8fafc]">
                Clarkson Hirst
              </span>
            </a>
          </MagneticControl>

          {/* Desktop Navigation with Magnetic Pull */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-5 text-[14.5px] font-normal text-[#c7cfdc]"
          >
            <MagneticControl>
              <a
                href="#top"
                className="whitespace-nowrap shrink-0 hover:text-[#f8fafc] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg px-2.5 py-1.5 hover:bg-white/[0.05]"
              >
                Home
              </a>
            </MagneticControl>

            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <MagneticControl>
                <a
                  href="#about"
                  onClick={() => setOpenDropdown(null)}
                  className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 hover:text-[#f8fafc] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg px-2.5 py-2 hover:bg-white/[0.05]"
                >
                  <span>About</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                </a>
              </MagneticControl>

              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-1.5 w-60 z-50">
                  <div className="rounded-xl bg-[#070d1d]/95 backdrop-blur-2xl border border-white/[0.14] shadow-2xl p-2">
                    {ABOUT_SUBLINKS.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-3.5 py-2.5 rounded-lg text-[13.5px] text-[#cbd2de] hover:text-[#f8fafc] hover:bg-white/[0.06] transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Services Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('services')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <MagneticControl>
                <a
                  href="#services"
                  onClick={() => setOpenDropdown(null)}
                  className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 hover:text-[#f8fafc] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg px-2.5 py-2 hover:bg-white/[0.05]"
                >
                  <span>Services</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                </a>
              </MagneticControl>

              {openDropdown === 'services' && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-1.5 w-[520px] z-50">
                  <div className="rounded-2xl bg-[#070d1d]/95 backdrop-blur-2xl border border-white/[0.14] shadow-2xl p-3 grid grid-cols-2 gap-1.5">
                    {PRACTICE_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          onSelectService(cat.id);
                        }}
                        className="text-left px-3.5 py-2.5 rounded-xl hover:bg-white/[0.07] transition-colors group"
                      >
                        <div className="text-[13.5px] font-medium text-[#f8fafc] group-hover:text-white flex items-center justify-between gap-2">
                          <span>{cat.title}</span>
                          <span
                            className="text-[11px] tabular-nums opacity-80"
                            style={{ color: cat.theme.accentHex }}
                          >
                            {cat.number}
                          </span>
                        </div>
                        <div className="text-[12px] text-[#96a0b3] mt-0.5 truncate">
                          {cat.funding}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <MagneticControl>
              <a
                href="#people"
                className="whitespace-nowrap shrink-0 hover:text-[#f8fafc] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg px-2.5 py-1.5 hover:bg-white/[0.05]"
              >
                Our People
              </a>
            </MagneticControl>

            <MagneticControl>
              <a
                href="#costs"
                className="whitespace-nowrap shrink-0 hover:text-[#f8fafc] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg px-2.5 py-1.5 hover:bg-white/[0.05]"
              >
                Costs
              </a>
            </MagneticControl>

            <MagneticControl>
              <a
                href="#contact"
                className="whitespace-nowrap shrink-0 hover:text-[#f8fafc] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg px-2.5 py-1.5 hover:bg-white/[0.05]"
              >
                Contact
              </a>
            </MagneticControl>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <MagneticControl strength={0.22}>
              <a
                href="#contact"
                className="hidden lg:inline-flex items-center justify-center h-[42px] px-6 rounded-full bg-[#ffffff] text-[#040711] text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 hover:bg-[#f0e6d2] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Request Callback
              </a>
            </MagneticControl>

            <button
              type="button"
              onClick={onToggleMenu}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden relative z-50 w-11 h-11 rounded-full bg-white/[0.07] border border-white/[0.16] backdrop-blur-xl flex flex-col items-center justify-center gap-[5px] transition-colors hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <span
                className={`block w-4 h-[1.5px] bg-[#f8fafc] transition-transform duration-300 ease-out ${
                  menuOpen ? 'translate-y-[3.25px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-4 h-[1.5px] bg-[#f8fafc] transition-transform duration-300 ease-out ${
                  menuOpen ? '-translate-y-[3.25px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Frosted Glassmorphism Mobile Navigation with Staggered Entrance */}
      <nav
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`lg:hidden fixed inset-0 z-40 overflow-y-auto transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? 'opacity-100 visible pointer-events-auto'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        {/* Layered Frosted Glass & Category Ambient Aura */}
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-[#040711]/82 backdrop-blur-3xl"
        />
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background: `radial-gradient(ellipse 85% 60% at 85% 10%, ${glowColor}, transparent 65%), radial-gradient(ellipse 70% 55% at 10% 90%, rgba(28, 52, 108, 0.25), transparent 65%)`,
          }}
        />

        <div className="relative z-10 min-h-full flex flex-col justify-between px-6 sm:px-10 pt-24 pb-10">
          <div className="max-w-lg w-full mx-auto">
            <div
              className="mobile-menu-stagger transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-between mb-6 pb-4 border-b border-white/[0.1]"
              style={staggerStyle(60)}
            >
              <span
                className="text-[12.5px] font-medium tracking-[0.06em]"
                style={{ color: accentHex }}
              >
                Navigation Menu
              </span>
              <span className="text-[12px] text-[#96a0b3] tabular-nums">
                SRA ID 543248
              </span>
            </div>

            <ul className="space-y-1">
              <li
                className="mobile-menu-stagger transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={staggerStyle(110)}
              >
                <a
                  href="#top"
                  onClick={onCloseMenu}
                  className="group flex items-center justify-between py-3.5 px-3 -mx-3 rounded-xl hover:bg-white/[0.06] border-b border-white/[0.06] transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className="text-[12px] font-medium tabular-nums opacity-80"
                      style={{ color: accentHex }}
                    >
                      01
                    </span>
                    <span className="text-[24px] font-normal text-[#f8fafc] tracking-[-0.015em]">
                      Home
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: accentHex }}
                  />
                </a>
              </li>

              <li
                className="mobile-menu-stagger transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={staggerStyle(160)}
              >
                <a
                  href="#about"
                  onClick={onCloseMenu}
                  className="group flex items-center justify-between py-3.5 px-3 -mx-3 rounded-xl hover:bg-white/[0.06] border-b border-white/[0.06] transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className="text-[12px] font-medium tabular-nums opacity-80"
                      style={{ color: accentHex }}
                    >
                      02
                    </span>
                    <span className="text-[24px] font-normal text-[#f8fafc] tracking-[-0.015em]">
                      About
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: accentHex }}
                  />
                </a>
              </li>

              <li
                className="mobile-menu-stagger transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border-b border-white/[0.06]"
                style={staggerStyle(210)}
              >
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="w-full flex items-center justify-between py-3.5 px-3 -mx-3 rounded-xl hover:bg-white/[0.06] transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className="text-[12px] font-medium tabular-nums opacity-80"
                      style={{ color: accentHex }}
                    >
                      03
                    </span>
                    <span className="text-[24px] font-normal text-[#f8fafc] tracking-[-0.015em]">
                      Services
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform duration-300 ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                    style={{ color: accentHex }}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="pb-3 pl-9 pr-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {PRACTICE_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          onCloseMenu();
                          onSelectService(cat.id);
                        }}
                        className="text-left py-2 px-3 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] text-[14px] text-[#e2e8f0] transition-colors"
                      >
                        {cat.title}
                      </button>
                    ))}
                  </div>
                )}
              </li>

              <li
                className="mobile-menu-stagger transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={staggerStyle(260)}
              >
                <a
                  href="#people"
                  onClick={onCloseMenu}
                  className="group flex items-center justify-between py-3.5 px-3 -mx-3 rounded-xl hover:bg-white/[0.06] border-b border-white/[0.06] transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className="text-[12px] font-medium tabular-nums opacity-80"
                      style={{ color: accentHex }}
                    >
                      04
                    </span>
                    <span className="text-[24px] font-normal text-[#f8fafc] tracking-[-0.015em]">
                      Our People
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: accentHex }}
                  />
                </a>
              </li>

              <li
                className="mobile-menu-stagger transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={staggerStyle(310)}
              >
                <a
                  href="#costs"
                  onClick={onCloseMenu}
                  className="group flex items-center justify-between py-3.5 px-3 -mx-3 rounded-xl hover:bg-white/[0.06] border-b border-white/[0.06] transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className="text-[12px] font-medium tabular-nums opacity-80"
                      style={{ color: accentHex }}
                    >
                      05
                    </span>
                    <span className="text-[24px] font-normal text-[#f8fafc] tracking-[-0.015em]">
                      Costs
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: accentHex }}
                  />
                </a>
              </li>

              <li
                className="mobile-menu-stagger transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={staggerStyle(360)}
              >
                <a
                  href="#contact"
                  onClick={onCloseMenu}
                  className="group flex items-center justify-between py-3.5 px-3 -mx-3 rounded-xl hover:bg-white/[0.06] border-b border-white/[0.06] transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className="text-[12px] font-medium tabular-nums opacity-80"
                      style={{ color: accentHex }}
                    >
                      06
                    </span>
                    <span className="text-[24px] font-normal text-[#f8fafc] tracking-[-0.015em]">
                      Contact
                    </span>
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: accentHex }}
                  />
                </a>
              </li>
            </ul>
          </div>

          <div
            className="mobile-menu-stagger transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] max-w-lg w-full mx-auto flex flex-col gap-3 pt-8"
            style={staggerStyle(420)}
          >
            <a
              href="#callback"
              onClick={onCloseMenu}
              className="w-full h-12 rounded-full bg-white text-[#040711] font-semibold text-[15.5px] flex items-center justify-center shadow-lg"
            >
              Request Free Callback
            </a>
            <a
              href="tel:0152439760"
              onClick={onCloseMenu}
              className="w-full h-12 rounded-full border border-white/[0.14] bg-white/[0.04] backdrop-blur-md text-[#f8fafc] font-medium text-[14.5px] flex items-center justify-center tabular-nums"
            >
              Lancaster Head Office · 01524 39760
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
