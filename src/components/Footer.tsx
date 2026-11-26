import { BrandMark } from './Navbar';
import { OFFICE_LOCATIONS } from '../data/clarksonHirstData';

export default function Footer() {
  return (
    <footer className="bg-[#f8fafc] border-t border-slate-200 py-14 text-slate-500">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3 text-[#0f172a] mb-4"
            >
              <BrandMark className="w-5 h-8" />
              <span className="text-[17px] font-semibold">
                Clarkson Hirst Solicitors
              </span>
            </a>
            <p className="text-[14px] leading-[1.6] text-slate-600 max-w-md">
              Clarkson Hirst Solicitors Limited is authorised and regulated by the
              Solicitors Regulation Authority (SRA ID: 543248). Accredited under
              Lexcel, Conveyancing Quality Scheme (CQS), Family Law, Criminal
              Litigation, and Cyber Essentials.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[13px] font-semibold text-[#0f172a] mb-3.5">
              Navigation
            </p>
            <ul className="space-y-2 text-[14px]">
              <li>
                <a href="#top" className="hover:text-[#0f172a] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#0f172a] transition-colors">
                  About Us &amp; Charter
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#0f172a] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#people" className="hover:text-[#0f172a] transition-colors">
                  Our People
                </a>
              </li>
              <li>
                <a href="#costs" className="hover:text-[#0f172a] transition-colors">
                  Costs &amp; Legal Aid
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#0f172a] transition-colors">
                  Contact &amp; Offices
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[13px] font-semibold text-[#0f172a] mb-3.5">
              Direct Office Telephone
            </p>
            <ul className="space-y-2 text-[14px] tabular-nums">
              {OFFICE_LOCATIONS.map((office) => (
                <li
                  key={office.id}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-slate-600">{office.city}</span>
                  <a
                    href={office.phoneHref}
                    className="text-[#0f172a] font-medium hover:opacity-75 transition-opacity"
                  >
                    {office.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} Clarkson Hirst Solicitors Limited. All
            rights reserved.
          </p>
          <p className="tabular-nums">
            SRA Regulated · ID 543248 · info@clarksonhirst.com
          </p>
        </div>
      </div>
    </footer>
  );
}
