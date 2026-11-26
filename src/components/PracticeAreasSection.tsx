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
      className="relative overflow-hidden bg-white py-20 md:py-28 border-t border-slate-200"
    >
      {/* Subtle White-Harmonized Category Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 70% 25%, ${activeCategory.theme.glowColor}, ${activeCategory.theme.secondaryGlow} 48%, #ffffff 90%)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px]">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p
              className="text-[13px] font-semibold tracking-[0.04em] mb-3 transition-colors duration-500"
              style={{ color: activeCategory.theme.accentHex }}
            >
              02 · Our Legal Services
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.015em] text-[#0f172a] text-balance">
              Specialist legal departments for individuals, families, and businesses
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter practice areas by client category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 border border-slate-200 rounded-xl"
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
                  className="px-3.5 py-2 rounded-lg text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/40"
                  style={
                    isSelected
                      ? {
                          backgroundColor: activeCategory.theme.accentHex,
                          color: '#ffffff',
                        }
                      : {
                          color: '#475569',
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
                  className="pointer-card group text-left rounded-xl border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/40 shadow-sm"
                  style={{
                    backgroundColor: isActive
                      ? category.theme.surfaceBg
                      : '#ffffff',
                    borderColor: isActive
                      ? category.theme.accentHex
                      : '#e2e8f0',
                    ['--card-glow' as string]: category.theme.glowColor,
                  }}
                >
                  <div className="relative h-24 w-full overflow-hidden rounded-t-xl border-b border-slate-200/80">
                    <img
                      src={category.backdropImage}
                      alt={category.backdropAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                    <div className="absolute bottom-2.5 left-5 right-5 flex items-center gap-2 text-[12px] text-white tabular-nums">
                      <span className="font-semibold">{category.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{category.audienceLabel}</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-[18.5px] font-semibold text-[#0f172a] tracking-[-0.01em] mb-2">
                      {category.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.55] text-slate-600 mb-3.5">
                      {category.summary}
                    </p>
                    <div
                      className="text-[12px] font-semibold pt-3 border-t border-slate-200/80"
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
            className="pointer-card lg:col-span-5 border rounded-2xl overflow-hidden lg:sticky lg:top-[96px] transition-colors duration-500 shadow-lg"
            style={{
              backgroundColor: activeCategory.theme.surfaceBg,
              borderColor: '#cbd5e1',
              ['--card-glow' as string]: activeCategory.theme.glowColor,
            }}
          >
            <div className="relative h-48 w-full overflow-hidden border-b border-slate-200">
              <img
                key={activeCategory.id}
                src={activeCategory.backdropImage}
                alt={activeCategory.backdropAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />
              <div className="absolute bottom-4 left-7 right-7">
                <div className="flex items-center gap-2 text-[12.5px] text-slate-200 mb-1">
                  <span className="tabular-nums font-semibold text-white">
                    {activeCategory.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeCategory.accreditation}</span>
                </div>
                <h3 className="text-[23px] md:text-[25px] font-semibold text-white tracking-[-0.015em]">
                  {activeCategory.title}
                </h3>
              </div>
            </div>

            <div className="p-7 md:p-8 bg-white">
              <p className="text-[15px] leading-[1.6] text-slate-600 mb-6">
                {activeCategory.details}
              </p>

              <div className="border-t border-slate-200 pt-5 mb-6">
                <p className="text-[13px] font-semibold text-[#0f172a] mb-3.5">
                  Matters handled by this department
                </p>
                <ul className="space-y-2.5">
                  {activeCategory.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-2.5 text-[14.5px] text-slate-700"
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

              <div className="border-t border-slate-200 pt-5 mb-6 text-[13.5px] text-slate-500 space-y-1">
                <p className="text-slate-700 font-medium">
                  {activeCategory.leadNote}
                </p>
                <p
                  className="font-semibold"
                  style={{ color: activeCategory.theme.accentHex }}
                >
                  {activeCategory.funding}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCategoryForEnquiry(activeCategory.title)}
                className="w-full h-12 rounded-full text-white text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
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
