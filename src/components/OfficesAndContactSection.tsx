import { FormEvent, useEffect, useState } from 'react';
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  OFFICE_LOCATIONS,
  OfficeLocation,
  PRACTICE_CATEGORIES,
} from '../data/clarksonHirstData';

interface OfficesAndContactSectionProps {
  preselectedCategory: string;
  accentHex: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  officeId: string;
  category: string;
  details: string;
}

export default function OfficesAndContactSection({
  preselectedCategory,
  accentHex,
}: OfficesAndContactSectionProps) {
  const [selectedOfficeId, setSelectedOfficeId] = useState<string>(
    OFFICE_LOCATIONS[0].id
  );
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    officeId: OFFICE_LOCATIONS[0].id,
    category: preselectedCategory || PRACTICE_CATEGORIES[0].title,
    details: '',
  });
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submittedOffice, setSubmittedOffice] = useState<OfficeLocation | null>(
    null
  );

  useEffect(() => {
    if (preselectedCategory) {
      setForm((prev) => ({ ...prev, category: preselectedCategory }));
      setSubmittedOffice(null);
    }
  }, [preselectedCategory]);

  const activeOffice =
    OFFICE_LOCATIONS.find((o) => o.id === selectedOfficeId) ??
    OFFICE_LOCATIONS[0];

  const handleOfficeSelect = (officeId: string) => {
    setSelectedOfficeId(officeId);
    setForm((prev) => ({ ...prev, officeId }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();
    const trimmedPhone = form.phone.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid telephone number for your 24-hour callback.');
      return;
    }

    const matchedOffice =
      OFFICE_LOCATIONS.find((o) => o.id === form.officeId) ?? OFFICE_LOCATIONS[0];
    setSubmittedOffice(matchedOffice);
  };

  return (
    <>
      {/* Section 05 — Contact Us & North West Office Locations */}
      <section
        id="contact"
        className="relative bg-gradient-to-b from-[#0c1426] to-[#080d18] py-20 md:py-28 border-t border-white/[0.08]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <p
                className="text-[13px] font-medium tracking-[0.04em] mb-3 transition-colors duration-500"
                style={{ color: accentHex }}
              >
                05 · Contact Us &amp; Office Locations
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15] font-normal tracking-[-0.015em] text-[#f8fafc] text-balance">
                Four accessible offices across Lancashire &amp; Cumbria
              </h2>
            </div>
            <p className="text-[15px] text-[#b4bccb] max-w-md">
              Meet your solicitor in person at Lancaster, Kendal, Barrow-in-Furness,
              or Blackpool, or arrange a telephone or video consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Branch Switcher List */}
            <div className="lg:col-span-5 space-y-3">
              {OFFICE_LOCATIONS.map((office) => {
                const isActive = office.id === activeOffice.id;
                return (
                  <button
                    key={office.id}
                    type="button"
                    onClick={() => handleOfficeSelect(office.id)}
                    className="pointer-card w-full text-left p-5 rounded-xl border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                    style={{
                      backgroundColor: isActive
                        ? '#131d33'
                        : 'rgba(14, 22, 40, 0.65)',
                      borderColor: isActive
                        ? accentHex
                        : 'rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div
                          className="text-[12.5px] font-medium mb-1"
                          style={{ color: isActive ? accentHex : '#96a0b3' }}
                        >
                          {office.role}
                        </div>
                        <div className="text-[19px] font-medium text-[#f8fafc]">
                          {office.city}
                        </div>
                      </div>
                      <div className="text-right tabular-nums">
                        <div className="text-[15px] font-medium text-[#f8fafc]">
                          {office.phone}
                        </div>
                        <div className="text-[12.5px] text-[#96a0b3]">
                          {office.postcode}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Branch Detail */}
            <div className="pointer-card lg:col-span-7 p-7 md:p-9 rounded-2xl bg-[#0e1628]/90 border border-white/[0.12]">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-white/[0.1]">
                <div>
                  <p className="text-[13px] text-[#96a0b3] mb-1">
                    {activeOffice.role} · {activeOffice.coverage}
                  </p>
                  <h3 className="text-[26px] font-medium text-[#f8fafc] tracking-[-0.015em]">
                    Clarkson Hirst — {activeOffice.city}
                  </h3>
                </div>
                <a
                  href={activeOffice.phoneHref}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full text-[#080d18] text-[14.5px] font-semibold whitespace-nowrap shrink-0 tabular-nums transition-opacity hover:opacity-90"
                  style={{ backgroundColor: accentHex }}
                >
                  <Phone className="w-4 h-4" />
                  <span>{activeOffice.phone}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-white/[0.1]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 shrink-0 mt-1"
                    style={{ color: accentHex }}
                  />
                  <div className="text-[14.5px] text-[#cbd2de] leading-relaxed">
                    <div className="text-[#f8fafc] font-medium">Address</div>
                    <div>{activeOffice.addressLine1}</div>
                    <div>
                      {activeOffice.addressLine2}, {activeOffice.postcode}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 shrink-0 mt-1"
                    style={{ color: accentHex }}
                  />
                  <div className="text-[14.5px] text-[#cbd2de] leading-relaxed">
                    <div className="text-[#f8fafc] font-medium">Opening Hours</div>
                    <div className="tabular-nums">{activeOffice.hours}</div>
                    <div className="text-[#96a0b3] text-[13px]">
                      24-hour police station defence representation
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <p className="text-[13px] font-medium text-[#f8fafc] mb-3">
                  Office Overview
                </p>
                <ul className="space-y-2.5">
                  {activeOffice.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14.5px] text-[#b4bccb]"
                    >
                      <Check
                        className="w-4 h-4 shrink-0 mt-1"
                        style={{ color: accentHex }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 24-Hour Callback & Legal Enquiry Form */}
      <section
        id="callback"
        className="relative bg-[#080d18] py-20 md:py-28 border-t border-white/[0.08]"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p
                className="text-[13px] font-medium tracking-[0.04em] mb-3 transition-colors duration-500"
                style={{ color: accentHex }}
              >
                Direct Legal Enquiry
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15] font-normal tracking-[-0.015em] text-[#f8fafc] text-balance mb-5">
                Guaranteed callback within 24 working hours
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#b4bccb] mb-8">
                Speak directly with the relevant department in Lancaster, Kendal,
                Barrow-in-Furness, or Blackpool. Submit your enquiry below or email
                our central team directly.
              </p>

              <div className="space-y-4 pt-6 border-t border-white/[0.1] text-[15px]">
                <a
                  href="mailto:info@clarksonhirst.com"
                  className="flex items-center gap-3 text-[#f8fafc] hover:opacity-80 transition-opacity"
                >
                  <Mail className="w-4 h-4" style={{ color: accentHex }} />
                  <span>info@clarksonhirst.com</span>
                </a>
                <a
                  href="mailto:mattheww@clarksonhirst.com"
                  className="flex items-center gap-3 text-[#b4bccb] hover:text-[#f8fafc] transition-colors"
                >
                  <Mail className="w-4 h-4" style={{ color: accentHex }} />
                  <span>mattheww@clarksonhirst.com (Managing Director)</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submittedOffice ? (
                <div
                  role="status"
                  className="p-8 md:p-10 rounded-2xl bg-[#0e1628] border border-white/[0.16]"
                >
                  <p
                    className="text-[13px] font-medium mb-2"
                    style={{ color: accentHex }}
                  >
                    Callback Request Logged
                  </p>
                  <h3 className="text-[24px] font-medium text-[#f8fafc] mb-3">
                    Thank you, {form.fullName}
                  </h3>
                  <p className="text-[15.5px] leading-[1.6] text-[#b4bccb] mb-6">
                    Your enquiry regarding{' '}
                    <span className="text-[#f8fafc]">{form.category}</span> has
                    been prepared for our{' '}
                    <span className="text-[#f8fafc]">{submittedOffice.city}</span>{' '}
                    office. A specialist solicitor or department adviser will
                    contact you at{' '}
                    <span className="text-[#f8fafc] tabular-nums">
                      {form.phone}
                    </span>{' '}
                    within 24 working hours.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-white/[0.1]">
                    <a
                      href={submittedOffice.phoneHref}
                      className="inline-flex items-center gap-2 h-11 px-6 rounded-full text-[#080d18] text-[14.5px] font-semibold tabular-nums"
                      style={{ backgroundColor: accentHex }}
                    >
                      <Phone className="w-4 h-4" />
                      <span>
                        Call {submittedOffice.city}: {submittedOffice.phone}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedOffice(null);
                        setForm((prev) => ({ ...prev, details: '' }));
                      }}
                      className="h-11 px-4 text-[14.5px] font-medium text-[#cbd2de] hover:text-[#f8fafc] transition-colors"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-7 md:p-9 rounded-2xl bg-[#0e1628]/85 border border-white/[0.12] space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="ch-name"
                        className="block text-[13px] font-medium text-[#cbd2de] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="ch-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="Jane Thornton"
                        className="w-full h-11 px-4 rounded-lg bg-[#080d18] border border-white/[0.14] text-[15px] text-[#f8fafc] placeholder:text-[#6f7b91] focus:outline-none focus:border-white/60"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ch-email"
                        className="block text-[13px] font-medium text-[#cbd2de] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="ch-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="jane@example.co.uk"
                        className="w-full h-11 px-4 rounded-lg bg-[#080d18] border border-white/[0.14] text-[15px] text-[#f8fafc] placeholder:text-[#6f7b91] focus:outline-none focus:border-white/60"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="ch-phone"
                        className="block text-[13px] font-medium text-[#cbd2de] mb-2"
                      >
                        Telephone Number
                      </label>
                      <input
                        id="ch-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="01524 000000"
                        className="w-full h-11 px-4 rounded-lg bg-[#080d18] border border-white/[0.14] text-[15px] text-[#f8fafc] placeholder:text-[#6f7b91] tabular-nums focus:outline-none focus:border-white/60"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ch-office"
                        className="block text-[13px] font-medium text-[#cbd2de] mb-2"
                      >
                        Preferred Office
                      </label>
                      <select
                        id="ch-office"
                        value={form.officeId}
                        onChange={(e) =>
                          setForm({ ...form, officeId: e.target.value })
                        }
                        className="w-full h-11 px-4 rounded-lg bg-[#080d18] border border-white/[0.14] text-[15px] text-[#f8fafc] focus:outline-none focus:border-white/60"
                      >
                        {OFFICE_LOCATIONS.map((o) => (
                          <option key={o.id} value={o.id}>
                            {o.city} ({o.role})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ch-category"
                      className="block text-[13px] font-medium text-[#cbd2de] mb-2"
                    >
                      Legal Category
                    </label>
                    <select
                      id="ch-category"
                      value={form.category}
                      onChange={(e) =>
                        setForm({ ...form, category: e.target.value })
                      }
                      className="w-full h-11 px-4 rounded-lg bg-[#080d18] border border-white/[0.14] text-[15px] text-[#f8fafc] focus:outline-none focus:border-white/60"
                    >
                      {PRACTICE_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.title}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ch-details"
                      className="block text-[13px] font-medium text-[#cbd2de] mb-2"
                    >
                      Brief Summary of Your Enquiry (Optional)
                    </label>
                    <textarea
                      id="ch-details"
                      rows={4}
                      value={form.details}
                      onChange={(e) =>
                        setForm({ ...form, details: e.target.value })
                      }
                      placeholder="Outline your enquiry or preferred callback time..."
                      className="w-full p-4 rounded-lg bg-[#080d18] border border-white/[0.14] text-[15px] text-[#f8fafc] placeholder:text-[#6f7b91] focus:outline-none focus:border-white/60 resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-[14px] text-[#fca5a5]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-[12.5px] text-[#96a0b3]">
                      Confidential enquiry · SRA Regulated (ID 543248)
                    </p>
                    <button
                      type="submit"
                      className="h-12 px-8 rounded-full text-[#080d18] text-[15px] font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      style={{ backgroundColor: accentHex }}
                    >
                      Request 24-Hour Callback
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
