import { Mail } from 'lucide-react';
import { LEADERSHIP_TEAM } from '../data/clarksonHirstData';

interface PeopleSectionProps {
  accentHex: string;
}

export default function PeopleSection({ accentHex }: PeopleSectionProps) {
  return (
    <section
      id="people"
      className="relative bg-[#f8fafc] py-20 md:py-28 border-t border-slate-200"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p
              className="text-[13px] font-semibold tracking-[0.04em] mb-3 transition-colors duration-500"
              style={{ color: accentHex }}
            >
              03 · Our People
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.015em] text-[#0f172a] text-balance">
              Leadership &amp; Departmental Specialists
            </h2>
          </div>
          <p className="text-[15px] text-slate-600 max-w-md">
            Experienced directors leading dedicated teams across Family,
            Conveyancing, Criminal Defence, Wills &amp; Probate, Personal Injury,
            and Employment Law.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEADERSHIP_TEAM.map((member) => (
            <article
              key={member.name}
              className="pointer-card p-7 md:p-8 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between shadow-sm"
            >
              <div>
                <p
                  className="text-[12.5px] font-semibold mb-2.5 transition-colors duration-500"
                  style={{ color: accentHex }}
                >
                  {member.department}
                </p>
                <h3 className="text-[21px] font-semibold text-[#0f172a] mb-1">
                  {member.name}
                </h3>
                <p className="text-[14px] text-slate-700 font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-[14.5px] leading-[1.65] text-slate-600">
                  {member.bio}
                </p>
              </div>

              {member.email && (
                <div className="mt-6 pt-4 border-t border-slate-200">
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#0f172a] hover:opacity-75 transition-opacity"
                  >
                    <Mail className="w-4 h-4" style={{ color: accentHex }} />
                    <span>{member.email}</span>
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
