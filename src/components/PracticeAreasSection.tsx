import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  AudienceFilter,
  PRACTICE_CATEGORIES,
  PracticeCategory,
} from '../data/clarksonHirstData';

interface PracticeAreasSectionProps {
  activeCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
  onSelectCategoryForEnquiry: (categoryTitle: string) => void;
}

const FILTER_TABS: { id: AudienceFilter; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'individuals', label: 'Individuals & Families' },
  { id: 'property', label: 'Property & Estates' },
  { id: 'defence', label: 'Defence & Injury' },
  { id: 'business', label: 'Business & Employment' },
];

export default function PracticeAreasSection({
  activeCategoryId,
  onSelectCategory,
  onSelectCategoryForEnquiry,
}: PracticeAreasSectionProps) {
  const [filter, setFilter] = useState<AudienceFilter>('all');

  const visibleCategories =
    filter === 'all'
      ? PRACTICE_CATEGORIES
      : PRACTICE_CATEGORIES.filter((cat) => cat.audience === filter);

  const activeCategory: PracticeCategory =
    visibleCategories.find((cat) => cat.id === activeCategoryId) ??
    visibleCategories[0];

  const handleFilterChange = (nextFilter: AudienceFilter) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === 'all'
        ? PRACTICE_CATEGORIES
        : PRACTICE_CATEGORIES.filter((c) => c.audience === nextFilter);
    if (nextList.length > 0 && !nextList.some((c) => c.id === activeCategoryId)) {
      onSelectCategory(nextList[0].id);
    }
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden py-20 md:py-28 border-t border-white/[0.08] transition-colors duration-700"
      style={{ backgroundColor: activeCategory.theme.baseBg }}
    >
      {/* Category-Matched Ambient Photography + Rich Color Atmosphere */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        {PRACTICE_CATEGORIES.map((cat) => (
          <img
            key={cat.id}
            src={cat.backdropImage}
            alt=""
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              cat.id === activeCategory.id ? 'opacity-28' : 'opacity-0'
            }`}
          />
        ))}
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse 80% 65% at 65% 30%, ${activeCategory.theme.glowColor}, ${activeCategory.theme.secondaryGlow} 50%, ${activeCategory.theme.baseBg} 92%)`,
          }}
        />
        <div
          className="absolute inset-0 transition-colors duration-700"
          style={{
            background: `linear-gradient(to bottom, #0c1426 0%, transparent 18%, transparent 82%, #080d18 100%)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px]">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p
              className="text-[13px] font-medium tracking-[0.04em] mb-3 transition-colors duration-500"
              style={{ color: activeCategory.theme.accentHex }}
            >
              02 · Our Legal Services
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15] font-normal tracking-[-0.015em] text-[#f8fafc] text-balance">
              Specialist legal departments for individuals, families, and businesses
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter practice areas by client category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#0b1120]/85 backdrop-blur-md border border-white/[0.12] rounded-xl"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  className="px-3.5 py-2 rounded-lg text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  style={
                    isSelected
                      ? {
                          backgroundColor: activeCategory.theme.accentHex,
                          color: '#080d18',
                        }
                      : {
                          color: '#cbd2de',
                        }
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8 Service Category Cards Grid + Sticky Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visibleCategories.map((category) => {
              const isActive = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className="pointer-card group text-left rounded-xl border transition-all duration-300 backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  style={{
                    backgroundColor: isActive
                      ? category.theme.surfaceBg
                      : 'rgba(11, 17, 32, 0.72)',
                    borderColor: isActive
                      ? category.theme.accentHex
                      : 'rgba(255, 255, 255, 0.11)',
                    ['--card-glow' as string]: category.theme.glowColor,
                  }}
                >
                  <div className="relative h-24 w-full overflow-hidden rounded-t-xl border-b border-white/[0.08]">
                    <img
                      src={category.backdropImage}
                      alt={category.backdropAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(to top, ${
                          isActive ? category.theme.surfaceBg : '#0b1120'
                        } 6%, ${category.theme.secondaryGlow} 55%, transparent 100%)`,
                      }}
                    />
                    <div className="absolute bottom-2.5 left-5 right-5 flex items-center gap-2 text-[12px] text-[#e2e8f0] tabular-nums">
                      <span style={{ color: category.theme.accentHex }}>
                        {category.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{category.audienceLabel}</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-[18.5px] font-medium text-[#f8fafc] tracking-[-0.01em] mb-2">
                      {category.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.55] text-[#b4bccb] mb-3.5">
                      {category.summary}
                    </p>
                    <div
                      className="text-[12px] font-medium pt-3 border-t border-white/[0.08]"
                      style={{ color: category.theme.accentHex }}
                    >
                      {category.funding}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Category Detailed Breakdown */}
          <aside
            aria-live="polite"
            className="pointer-card lg:col-span-5 backdrop-blur-xl border rounded-2xl overflow-hidden lg:sticky lg:top-[96px] transition-colors duration-500 shadow-2xl"
            style={{
              backgroundColor: activeCategory.theme.surfaceBg,
              borderColor: 'rgba(255, 255, 255, 0.14)',
              ['--card-glow' as string]: activeCategory.theme.glowColor,
            }}
          >
            <div className="relative h-48 w-full overflow-hidden border-b border-white/[0.1]">
              <img
                key={activeCategory.id}
                src={activeCategory.backdropImage}
                alt={activeCategory.backdropAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to top, ${activeCategory.theme.surfaceBg} 5%, rgba(8,13,24,0.45) 60%, transparent 100%)`,
                }}
              />
              <div className="absolute bottom-4 left-7 right-7">
                <div className="flex items-center gap-2 text-[12.5px] text-[#e2e8f0] mb-1">
                  <span
                    className="tabular-nums font-medium"
                    style={{ color: activeCategory.theme.accentHex }}
                  >
                    {activeCategory.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeCategory.accreditation}</span>
                </div>
                <h3 className="text-[23px] md:text-[25px] font-medium text-[#f8fafc] tracking-[-0.015em]">
                  {activeCategory.title}
                </h3>
              </div>
            </div>

            <div className="p-7 md:p-8">
              <p className="text-[15px] leading-[1.6] text-[#cbd2de] mb-6">
                {activeCategory.details}
              </p>

              <div className="border-t border-white/[0.1] pt-5 mb-6">
                <p className="text-[13px] font-medium text-[#f8fafc] mb-3.5">
                  Matters handled by this department
                </p>
                <ul className="space-y-2.5">
                  {activeCategory.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-2.5 text-[14.5px] text-[#cbd2de]"
                    >
                      <Check
                        className="w-4 h-4 shrink-0 mt-1"
                        style={{ color: activeCategory.theme.accentHex }}
                      />
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/[0.1] pt-5 mb-6 text-[13.5px] text-[#96a0b3] space-y-1">
                <p className="text-[#e2e8f0]">{activeCategory.leadNote}</p>
                <p style={{ color: activeCategory.theme.accentHex }}>
                  {activeCategory.funding}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCategoryForEnquiry(activeCategory.title)}
                className="w-full h-12 rounded-full text-[#080d18] text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                style={{ backgroundColor: activeCategory.theme.accentHex }}
              >
                <span>Enquire About {activeCategory.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
