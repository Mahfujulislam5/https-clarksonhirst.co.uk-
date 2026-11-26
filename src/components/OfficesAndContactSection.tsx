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
        className="relative bg-[#f8fafc] py-20 md:py-28 border-t border-slate-200"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <p
                className="text-[13px] font-semibold tracking-[0.04em] mb-3 transition-colors duration-500"
                style={{ color: accentHex }}
              >
                05 · Contact Us &amp; Office Locations
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.015em] text-[#0f172a] text-balance">
                Four accessible offices across Lancashire &amp; Cumbria
              </h2>
            </div>
            <p className="text-[15px] text-slate-600 max-w-md">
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
                    className="pointer-card w-full text-left p-5 rounded-xl border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900/40 shadow-sm"
                    style={{
                      backgroundColor: '#ffffff',
                      borderColor: isActive ? accentHex : '#e2e8f0',
                    }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div
                          className="text-[12.5px] font-semibold mb-1"
                          style={{ color: isActive ? accentHex : '#64748b' }}
                        >
                          {office.role}
                        </div>
                        <div className="text-[19px] font-semibold text-[#0f172a]">
                          {office.city}
                        </div>
                      </div>
                      <div className="text-right tabular-nums">
                        <div className="text-[15px] font-semibold text-[#0f172a]">
                          {office.phone}
                        </div>
                        <div className="text-[12.5px] text-slate-500">
                          {office.postcode}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Branch Detail */}
            <div className="pointer-card lg:col-span-7 p-7 md:p-9 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-200">
                <div>
                  <p className="text-[13px] text-slate-500 mb-1">
                    {activeOffice.role} · {activeOffice.coverage}
                  </p>
                  <h3 className="text-[26px] font-semibold text-[#0f172a] tracking-[-0.015em]">
                    Clarkson Hirst — {activeOffice.city}
                  </h3>
                </div>
                <a
                  href={activeOffice.phoneHref}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full text-white text-[14.5px] font-semibold whitespace-nowrap shrink-0 tabular-nums transition-opacity hover:opacity-90"
                  style={{ backgroundColor: accentHex }}
                >
                  <Phone className="w-4 h-4" />
                  <span>{activeOffice.phone}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-slate-200">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 shrink-0 mt-1"
                    style={{ color: accentHex }}
                  />
                  <div className="text-[14.5px] text-slate-600 leading-relaxed">
                    <div className="text-[#0f172a] font-semibold">Address</div>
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
                  <div className="text-[14.5px] text-slate-600 leading-relaxed">
                    <div className="text-[#0f172a] font-semibold">Opening Hours</div>
                    <div className="tabular-nums">{activeOffice.hours}</div>
                    <div className="text-slate-500 text-[13px]">
                      24-hour police station defence representation
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <p className="text-[13px] font-semibold text-[#0f172a] mb-3">
                  Office Overview
                </p>
                <ul className="space-y-2.5">
                  {activeOffice.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14.5px] text-slate-600"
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

      {/* Direct Legal Enquiry / 24-Hour Callback Form */}
      <section
        id="callback"
        className="relative bg-white py-20 md:py-28 border-t border-slate-200"
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p
                className="text-[13px] font-semibold tracking-[0.04em] mb-3 transition-colors duration-500"
                style={{ color: accentHex }}
              >
                Direct Legal Enquiry
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.015em] text-[#0f172a] text-balance mb-5">
                Guaranteed callback within 24 working hours
              </h2>
              <p className="text-[16px] leading-[1.65] text-slate-600 mb-8">
                Speak directly with the relevant department in Lancaster, Kendal,
                Barrow-in-Furness, or Blackpool. Submit your enquiry below or email
                our central team directly.
              </p>

              <div className="space-y-4 pt-6 border-t border-slate-200 text-[15px]">
                <a
                  href="mailto:info@clarksonhirst.com"
                  className="flex items-center gap-3 text-[#0f172a] font-medium hover:opacity-75 transition-opacity"
                >
                  <Mail className="w-4 h-4" style={{ color: accentHex }} />
                  <span>info@clarksonhirst.com</span>
                </a>
                <a
                  href="mailto:mattheww@clarksonhirst.com"
                  className="flex items-center gap-3 text-slate-600 hover:text-[#0f172a] transition-colors"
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
                  className="p-8 md:p-10 rounded-2xl bg-[#f8fafc] border border-slate-200 shadow-sm"
                >
                  <p
                    className="text-[13px] font-semibold mb-2"
                    style={{ color: accentHex }}
                  >
                    Callback Request Logged
                  </p>
                  <h3 className="text-[24px] font-semibold text-[#0f172a] mb-3">
                    Thank you, {form.fullName}
                  </h3>
                  <p className="text-[15.5px] leading-[1.6] text-slate-600 mb-6">
                    Your enquiry regarding{' '}
                    <span className="text-[#0f172a] font-medium">
                      {form.category}
                    </span>{' '}
                    has been prepared for our{' '}
                    <span className="text-[#0f172a] font-medium">
                      {submittedOffice.city}
                    </span>{' '}
                    office. A specialist solicitor or department adviser will
                    contact you at{' '}
                    <span className="text-[#0f172a] font-medium tabular-nums">
                      {form.phone}
                    </span>{' '}
                    within 24 working hours.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-slate-200">
                    <a
                      href={submittedOffice.phoneHref}
                      className="inline-flex items-center gap-2 h-11 px-6 rounded-full text-white text-[14.5px] font-semibold tabular-nums"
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
                      className="h-11 px-4 text-[14.5px] font-medium text-slate-600 hover:text-[#0f172a] transition-colors"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-7 md:p-9 rounded-2xl bg-[#f8fafc] border border-slate-200 space-y-5 shadow-sm"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="ch-name"
                        className="block text-[13px] font-semibold text-slate-700 mb-2"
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
                        className="w-full h-11 px-4 rounded-lg bg-white border border-slate-300 text-[15px] text-[#0f172a] placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ch-email"
                        className="block text-[13px] font-semibold text-slate-700 mb-2"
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
                        className="w-full h-11 px-4 rounded-lg bg-white border border-slate-300 text-[15px] text-[#0f172a] placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="ch-phone"
                        className="block text-[13px] font-semibold text-slate-700 mb-2"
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
                        className="w-full h-11 px-4 rounded-lg bg-white border border-slate-300 text-[15px] text-[#0f172a] placeholder:text-slate-400 tabular-nums focus:outline-none focus:border-slate-900"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ch-office"
                        className="block text-[13px] font-semibold text-slate-700 mb-2"
                      >
                        Preferred Office
                      </label>
                      <select
                        id="ch-office"
                        value={form.officeId}
                        onChange={(e) =>
                          setForm({ ...form, officeId: e.target.value })
                        }
                        className="w-full h-11 px-4 rounded-lg bg-white border border-slate-300 text-[15px] text-[#0f172a] focus:outline-none focus:border-slate-900"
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
                      className="block text-[13px] font-semibold text-slate-700 mb-2"
                    >
                      Legal Category
                    </label>
                    <select
                      id="ch-category"
                      value={form.category}
                      onChange={(e) =>
                        setForm({ ...form, category: e.target.value })
                      }
                      className="w-full h-11 px-4 rounded-lg bg-white border border-slate-300 text-[15px] text-[#0f172a] focus:outline-none focus:border-slate-900"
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
                      className="block text-[13px] font-semibold text-slate-700 mb-2"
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
                      className="w-full p-4 rounded-lg bg-white border border-slate-300 text-[15px] text-[#0f172a] placeholder:text-slate-400 focus:outline-none focus:border-slate-900 resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-[14px] text-red-600 font-medium">
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-[12.5px] text-slate-500">
                      Confidential enquiry · SRA Regulated (ID 543248)
                    </p>
                    <button
                      type="submit"
                      className="h-12 px-8 rounded-full text-white text-[15px] font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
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
