import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PRACTICE_CATEGORIES } from '../data/clarksonHirstData';

interface NavbarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  accentHex: string;
  onSelectService: (categoryId: string) => void;
}

const ABOUT_SUBLINKS = [
  { label: 'About Us & Heritage', href: '#about' },
  { label: 'Our Values & Client Charter', href: '#charter' },
  { label: 'Client Feedback', href: '#feedback' },
];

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

  return (
    <>
      <header className="animate-rise-1 fixed top-0 inset-x-0 z-50 bg-[#080d18]/85 backdrop-blur-xl border-b border-white/[0.09]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px] h-[74px] flex items-center justify-between gap-8">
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

          {/* Navigation matching clarksonhirst.co.uk structure: Home · About · Services · Our People · Costs · Contact */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-[14.5px] font-normal text-[#c3cad6]"
          >
            <a
              href="#top"
              className="whitespace-nowrap shrink-0 hover:text-[#f8fafc] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded px-1 py-1"
            >
              Home
            </a>

            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <a
                href="#about"
                onClick={() => setOpenDropdown(null)}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 hover:text-[#f8fafc] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded px-1 py-2"
              >
                <span>About</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </a>

              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-1.5 w-60 z-50">
                  <div className="rounded-xl bg-[#0c1426]/95 backdrop-blur-2xl border border-white/[0.14] shadow-2xl p-2">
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
              <a
                href="#services"
                onClick={() => setOpenDropdown(null)}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 hover:text-[#f8fafc] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded px-1 py-2"
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </a>

              {openDropdown === 'services' && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-1.5 w-[520px] z-50">
                  <div className="rounded-2xl bg-[#0c1426]/95 backdrop-blur-2xl border border-white/[0.14] shadow-2xl p-3 grid grid-cols-2 gap-1.5">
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

            <a
              href="#people"
              className="whitespace-nowrap shrink-0 hover:text-[#f8fafc] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded px-1 py-1"
            >
              Our People
            </a>

            <a
              href="#costs"
              className="whitespace-nowrap shrink-0 hover:text-[#f8fafc] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded px-1 py-1"
            >
              Costs
            </a>

            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 hover:text-[#f8fafc] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded px-1 py-1"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden lg:inline-flex items-center justify-center h-[42px] px-6 rounded-full bg-[#ffffff] text-[#080d18] text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 hover:bg-[#f0e6d2] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Request Callback
            </a>

            <button
              type="button"
              onClick={onToggleMenu}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden relative w-11 h-11 rounded-full bg-white/[0.08] border border-white/[0.16] backdrop-blur-md flex flex-col items-center justify-center gap-[5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <span
                className={`block w-4 h-[1.5px] bg-[#f8fafc] transition-transform duration-200 ${
                  menuOpen ? 'translate-y-[3.25px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-4 h-[1.5px] bg-[#f8fafc] transition-transform duration-200 ${
                  menuOpen ? '-translate-y-[3.25px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Portrait / Mobile Overlay Menu */}
      <nav
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`lg:hidden fixed inset-0 z-40 overflow-y-auto bg-[#080d18]/96 backdrop-blur-2xl transition-all duration-300 flex flex-col justify-between px-7 pt-24 pb-10 ${
          menuOpen
            ? 'opacity-100 visible pointer-events-auto'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div>
          <p
            className="text-[12px] font-medium tracking-[0.06em] mb-5"
            style={{ color: accentHex }}
          >
            Menu
          </p>
          <ul className="space-y-1 border-t border-white/[0.1] pt-3">
            <li>
              <a
                href="#top"
                onClick={onCloseMenu}
                className="flex items-center justify-between py-3 text-[23px] font-normal text-[#f8fafc] border-b border-white/[0.08]"
              >
                <span>Home</span>
                <ArrowUpRight className="w-5 h-5" style={{ color: accentHex }} />
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={onCloseMenu}
                className="flex items-center justify-between py-3 text-[23px] font-normal text-[#f8fafc] border-b border-white/[0.08]"
              >
                <span>About</span>
                <ArrowUpRight className="w-5 h-5" style={{ color: accentHex }} />
              </a>
            </li>
            <li className="border-b border-white/[0.08]">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((v) => !v)}
                className="w-full flex items-center justify-between py-3 text-[23px] font-normal text-[#f8fafc]"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                  style={{ color: accentHex }}
                />
              </button>
              {mobileServicesOpen && (
                <div className="pb-3 pl-3 grid grid-cols-1 gap-1.5">
                  {PRACTICE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        onCloseMenu();
                        onSelectService(cat.id);
                      }}
                      className="text-left py-2 text-[15px] text-[#cbd2de] hover:text-white"
                    >
                      {cat.number} · {cat.title}
                    </button>
                  ))}
                </div>
              )}
            </li>
            <li>
              <a
                href="#people"
                onClick={onCloseMenu}
                className="flex items-center justify-between py-3 text-[23px] font-normal text-[#f8fafc] border-b border-white/[0.08]"
              >
                <span>Our People</span>
                <ArrowUpRight className="w-5 h-5" style={{ color: accentHex }} />
              </a>
            </li>
            <li>
              <a
                href="#costs"
                onClick={onCloseMenu}
                className="flex items-center justify-between py-3 text-[23px] font-normal text-[#f8fafc] border-b border-white/[0.08]"
              >
                <span>Costs</span>
                <ArrowUpRight className="w-5 h-5" style={{ color: accentHex }} />
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={onCloseMenu}
                className="flex items-center justify-between py-3 text-[23px] font-normal text-[#f8fafc] border-b border-white/[0.08]"
              >
                <span>Contact</span>
                <ArrowUpRight className="w-5 h-5" style={{ color: accentHex }} />
              </a>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-4 pt-8">
          <a
            href="#contact"
            onClick={onCloseMenu}
            className="w-full h-12 rounded-full bg-white text-[#080d18] font-semibold text-[16px] flex items-center justify-center"
          >
            Request Free Callback
          </a>
          <a
            href="tel:0152439760"
            onClick={onCloseMenu}
            className="w-full h-12 text-[#f8fafc] font-medium text-[15px] flex items-center justify-center tabular-nums"
          >
            Lancaster Head Office · 01524 39760
          </a>
        </div>
      </nav>
    </>
  );
}
