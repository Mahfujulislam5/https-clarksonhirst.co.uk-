import { Mail } from 'lucide-react';
import { LEADERSHIP_TEAM } from '../data/clarksonHirstData';

interface PeopleSectionProps {
  accentHex: string;
}

export default function PeopleSection({ accentHex }: PeopleSectionProps) {
  return (
    <section
      id="people"
      className="relative bg-gradient-to-b from-[#080d18] to-[#0b1222] py-20 md:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p
              className="text-[13px] font-medium tracking-[0.04em] mb-3 transition-colors duration-500"
              style={{ color: accentHex }}
            >
              03 · Our People
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15] font-normal tracking-[-0.015em] text-[#f8fafc] text-balance">
              Leadership &amp; Departmental Specialists
            </h2>
          </div>
          <p className="text-[15px] text-[#b4bccb] max-w-md">
            Experienced directors leading dedicated teams across Family,
            Conveyancing, Criminal Defence, Wills &amp; Probate, Personal Injury,
            and Employment Law.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEADERSHIP_TEAM.map((member) => (
            <article
              key={member.name}
              className="pointer-card p-7 md:p-8 rounded-2xl bg-[#0e1628]/85 border border-white/[0.11] border-t-white/[0.18] flex flex-col justify-between shadow-xl"
            >
              <div>
                <p
                  className="text-[12.5px] font-medium mb-2.5 transition-colors duration-500"
                  style={{ color: accentHex }}
                >
                  {member.department}
                </p>
                <h3 className="text-[21px] font-medium text-[#f8fafc] mb-1">
                  {member.name}
                </h3>
                <p className="text-[14px] text-[#cbd2de] mb-4">{member.role}</p>
                <p className="text-[14.5px] leading-[1.65] text-[#b4bccb]">
                  {member.bio}
                </p>
              </div>

              {member.email && (
                <div className="mt-6 pt-4 border-t border-white/[0.08]">
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center gap-2 text-[13.5px] text-[#f8fafc] hover:opacity-80 transition-opacity"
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
