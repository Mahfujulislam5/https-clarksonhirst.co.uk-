import { useState } from 'react';
import { PRIVATE_HOURLY_RATES } from '../data/clarksonHirstData';

type FeeTab = 'hourly' | 'legalaid' | 'fixed' | 'payments';

interface FeesAndLegalAidSectionProps {
  accentHex: string;
}

const FEE_TABS: { id: FeeTab; label: string }[] = [
  { id: 'hourly', label: 'Our Charges' },
  { id: 'legalaid', label: 'Legal Aid' },
  { id: 'fixed', label: 'Fixed Fees, Wills & Conveyancing' },
  { id: 'payments', label: 'Consultation & Payment' },
];

export default function FeesAndLegalAidSection({
  accentHex,
}: FeesAndLegalAidSectionProps) {
  const [activeTab, setActiveTab] = useState<FeeTab>('hourly');

  return (
    <section
      id="costs"
      className="relative overflow-hidden bg-[#070b1a] py-20 md:py-28 border-t border-white/[0.08]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.10]"
      >
        <img
          src="/src/assets/images/cat_estates_business_1795717536032.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Consultation Room Visual */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative h-full min-h-[340px] rounded-2xl overflow-hidden border border-white/[0.14] bg-[#0a1024] shadow-2xl">
              <img
                src="/src/assets/images/legal_consultation_studio_1795717098507.jpg"
                alt="Private client consultation room at Clarkson Hirst Solicitors"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050814] via-[#050814]/78 to-transparent p-6 md:p-7">
                <p className="text-[14.5px] font-semibold text-[#f8fafc]">
                  Initial 30-Minute Free Consultation
                </p>
                <p className="text-[13px] text-[#cbd5e1] mt-0.5">
                  Available in person, by telephone, or email (subject to suitability)
                </p>
              </div>
            </div>
          </div>

          {/* Transparent Pricing & Legal Aid Panel */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-between">
            <div>
              <p
                className="text-[13px] font-semibold tracking-[0.04em] mb-3 transition-colors duration-500"
                style={{ color: accentHex }}
              >
                04 · Costs, Charges &amp; Legal Aid
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15] font-normal tracking-[-0.015em] text-[#f8fafc] text-balance mb-5">
                Clear fees explained upfront before work begins
              </h2>
              <p className="text-[16px] leading-[1.6] text-[#b8c3d6] mb-8">
                We believe legal representation should carry no financial surprises.
                Whether your matter qualifies for Legal Aid, suits a fixed-fee
                package, or proceeds on private hourly rates, we provide written
                cost estimates from the outset.
              </p>

              {/* Tabbed Funding Controls */}
              <div
                role="tablist"
                aria-label="Fee and funding options"
                className="flex flex-wrap gap-1.5 p-1.5 bg-[#0a1024]/80 backdrop-blur-xl border border-white/[0.12] rounded-xl mb-7 w-fit"
              >
                {FEE_TABS.map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={selected}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className="px-3.5 py-2 rounded-lg text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                      style={
                        selected
                          ? { backgroundColor: accentHex, color: '#050814' }
                          : { color: '#cbd5e1' }
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {activeTab === 'hourly' && (
                <div className="space-y-3">
                  {PRIVATE_HOURLY_RATES.map((item) => (
                    <div
                      key={item.tier}
                      className="pointer-card p-5 rounded-xl bg-[#0a1024]/80 backdrop-blur-xl border border-white/[0.11] border-t-white/[0.18] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl"
                    >
                      <div>
                        <h3 className="text-[16px] font-medium text-[#f8fafc]">
                          {item.tier}
                        </h3>
                        <p className="text-[13.5px] text-[#b8c3d6] mt-1">
                          {item.notes}
                        </p>
                      </div>
                      <div className="sm:text-right shrink-0">
                        <div
                          className="text-[24px] font-semibold tabular-nums transition-colors duration-500"
                          style={{ color: accentHex }}
                        >
                          {item.rate}
                        </div>
                        <div className="text-[12.5px] text-[#94a3b8]">
                          {item.unit}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'legalaid' && (
                <div className="p-6 rounded-xl bg-[#0a1024]/80 backdrop-blur-xl border border-white/[0.11] border-t-white/[0.18] space-y-4 shadow-xl">
                  <h3 className="text-[18px] font-medium text-[#f8fafc]">
                    Legal Aid Contracts (Family &amp; Criminal Defence)
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#b8c3d6]">
                    Clarkson Hirst holds Legal Aid Agency contracts enabling eligible
                    clients to access publicly funded representation across Criminal
                    Defence (including police station representation) and qualifying
                    Family Law cases.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/[0.1] text-[14px]">
                    <div>
                      <p className="font-semibold text-[#f8fafc] mb-1">
                        Care &amp; Pre-Proceedings
                      </p>
                      <p className="text-[#b8c3d6]">
                        Parents involved in local authority care or pre-proceedings
                        often qualify automatically regardless of financial means.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#f8fafc] mb-1">
                        Domestic Abuse &amp; Children
                      </p>
                      <p className="text-[#b8c3d6]">
                        Available for protective injunctions and qualifying child
                        arrangement disputes subject to means and merits testing.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'fixed' && (
                <div className="p-6 rounded-xl bg-[#0a1024]/80 backdrop-blur-xl border border-white/[0.11] border-t-white/[0.18] space-y-4 shadow-xl">
                  <h3 className="text-[18px] font-medium text-[#f8fafc]">
                    Fixed Fees, Wills &amp; Residential Conveyancing Quotes
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#b8c3d6]">
                    We publish clear fixed-fee structures for routine matters including
                    making a Will, Lasting Powers of Attorney, residential property
                    sales and purchases (CQS accredited), straightforward divorces, and
                    summary criminal representation.
                  </p>
                  <p className="text-[14.5px] leading-[1.65] text-[#b8c3d6] pt-3 border-t border-white/[0.1]">
                    <span className="text-[#f8fafc] font-semibold">
                      Personal Injury (“No Win, No Fee”):
                    </span>{' '}
                    Subject to case assessment, eligible injury claims may proceed
                    under a Conditional Fee Agreement with transparent terms explained
                    before instruction.
                  </p>
                </div>
              )}

              {activeTab === 'payments' && (
                <div className="p-6 rounded-xl bg-[#0a1024]/80 backdrop-blur-xl border border-white/[0.11] border-t-white/[0.18] space-y-4 shadow-xl">
                  <h3 className="text-[18px] font-medium text-[#f8fafc]">
                    Initial Consultation &amp; Flexible Payment Options
                  </h3>
                  <p className="text-[14.5px] leading-[1.65] text-[#b8c3d6]">
                    We offer an initial 30-minute free consultation (subject to
                    case suitability and complexity) via office meeting, telephone, or
                    email so you understand your legal position before committing.
                  </p>
                  <div className="pt-3 border-t border-white/[0.1]">
                    <p className="text-[13px] font-semibold text-[#f8fafc] mb-2">
                      Accepted Payment Methods
                    </p>
                    <p className="text-[14px] text-[#b8c3d6]">
                      BACS Bank Transfer · Credit / Debit Card · Cash · Cheque ·
                      Structured Monthly Direct Debit Instalments (by arrangement)
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
