import { BrandMark } from './Navbar';
import { OFFICE_LOCATIONS } from '../data/clarksonHirstData';

export default function Footer() {
  return (
    <footer className="bg-[#040610] border-t border-white/[0.08] py-14 text-[#94a3b8]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3 text-[#f8fafc] mb-4"
            >
              <BrandMark className="w-5 h-8" />
              <span className="text-[17px] font-semibold">
                Clarkson Hirst Solicitors
              </span>
            </a>
            <p className="text-[14px] leading-[1.6] text-[#94a3b8] max-w-md">
              Clarkson Hirst Solicitors Limited is authorised and regulated by the
              Solicitors Regulation Authority (SRA ID: 543248). Accredited under
              Lexcel, Conveyancing Quality Scheme (CQS), Family Law, Criminal
              Litigation, and Cyber Essentials.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[13px] font-semibold text-[#f8fafc] mb-3.5">
              Navigation
            </p>
            <ul className="space-y-2 text-[14px]">
              <li>
                <a href="#top" className="hover:text-[#f8fafc] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#f8fafc] transition-colors">
                  About Us &amp; Charter
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#f8fafc] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#people" className="hover:text-[#f8fafc] transition-colors">
                  Our People
                </a>
              </li>
              <li>
                <a href="#costs" className="hover:text-[#f8fafc] transition-colors">
                  Costs &amp; Legal Aid
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#f8fafc] transition-colors">
                  Contact &amp; Offices
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[13px] font-semibold text-[#f8fafc] mb-3.5">
              Direct Office Telephone
            </p>
            <ul className="space-y-2 text-[14px] tabular-nums">
              {OFFICE_LOCATIONS.map((office) => (
                <li
                  key={office.id}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-[#94a3b8]">{office.city}</span>
                  <a
                    href={office.phoneHref}
                    className="text-[#f8fafc] font-medium hover:opacity-80 transition-opacity"
                  >
                    {office.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#64748b]">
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
