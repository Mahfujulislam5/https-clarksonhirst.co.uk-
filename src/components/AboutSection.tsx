import { CLIENT_CHARTER, CLIENT_FEEDBACK } from '../data/clarksonHirstData';

interface AboutSectionProps {
  accentHex: string;
}

export default function AboutSection({ accentHex }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative bg-gradient-to-b from-[#080d18] to-[#0c1426] py-20 md:py-28 border-t border-white/[0.08]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[75px]">
        {/* 01. About Us & Lancaster Heritage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch mb-16">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p
                className="text-[13px] font-medium tracking-[0.04em] mb-3 transition-colors duration-500"
                style={{ color: accentHex }}
              >
                01 · About Clarkson Hirst
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.15] font-normal tracking-[-0.015em] text-[#f8fafc] text-balance mb-6">
                Three decades of grounded, face-to-face legal advice in the North West
              </h2>
              <p className="text-[16px] leading-[1.65] text-[#b4bccb] mb-5">
                Clarkson Hirst Solicitors Limited has served individuals, families,
                and businesses across Lancashire and Cumbria for over 30 years.
                From our Church Street head office in Lancaster to our branches in
                Kendal, Barrow-in-Furness, and Blackpool, we blend personal
                accessibility with modern legal efficiency.
              </p>
              <p className="text-[16px] leading-[1.65] text-[#b4bccb]">
                Authorised and regulated by the Solicitors Regulation Authority
                (SRA ID: 543248), our firm holds Law Society accreditations in
                Lexcel Practice Management, Conveyancing Quality Scheme (CQS),
                Family Law, and Criminal Litigation, alongside Cyber Essentials
                certification.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 mt-10 border-t border-white/[0.1]">
              <div>
                <div className="text-[28px] md:text-[32px] font-normal text-[#f8fafc] tabular-nums">
                  30+ yrs
                </div>
                <div className="text-[13px] text-[#96a0b3] mt-1">
                  Regional practice
                </div>
              </div>
              <div>
                <div className="text-[28px] md:text-[32px] font-normal text-[#f8fafc] tabular-nums">
                  4 Offices
                </div>
                <div className="text-[13px] text-[#96a0b3] mt-1">
                  Lancashire &amp; Cumbria
                </div>
              </div>
              <div>
                <div className="text-[28px] md:text-[32px] font-normal text-[#f8fafc] tabular-nums">
                  24 hr
                </div>
                <div className="text-[13px] text-[#96a0b3] mt-1">
                  Callback commitment
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] rounded-2xl overflow-hidden border border-white/[0.14] bg-[#0e1628] shadow-2xl">
              <img
                src="/src/assets/images/office_lancaster_heritage_1795717097940.jpg"
                alt="Historic Georgian stone facade of Clarkson Hirst Solicitors Head Office on Church Street, Lancaster"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080d18] via-[#080d18]/78 to-transparent p-6 md:p-7">
                <p className="text-[14.5px] font-medium text-[#f8fafc]">
                  Lancaster Head Office · 73 Church Street, LA1 1ET
                </p>
                <p className="text-[13px] text-[#cbd2de] mt-0.5">
                  Serving North Lancashire &amp; South Cumbria since establishment
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values & Client Charter */}
        <div id="charter" className="border-t border-white/[0.1] pt-14 mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <p
                className="text-[13px] font-medium mb-2 transition-colors duration-500"
                style={{ color: accentHex }}
              >
                Our Values &amp; Client Charter
              </p>
              <h3 className="text-[24px] md:text-[28px] font-normal text-[#f8fafc] tracking-[-0.01em]">
                Standards we uphold for every client
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_CHARTER.map((pillar) => (
              <div
                key={pillar.number}
                className="pointer-card p-7 rounded-2xl bg-[#0e1628]/75 border border-white/[0.1] border-t-white/[0.18]"
              >
                <div
                  className="text-[13px] font-medium tabular-nums mb-3"
                  style={{ color: accentHex }}
                >
                  {pillar.number}
                </div>
                <h4 className="text-[19px] font-medium text-[#f8fafc] mb-2.5">
                  {pillar.title}
                </h4>
                <p className="text-[14.5px] leading-[1.6] text-[#b4bccb]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Client Feedback */}
        <div id="feedback" className="border-t border-white/[0.1] pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p
                className="text-[13px] font-medium mb-2 transition-colors duration-500"
                style={{ color: accentHex }}
              >
                Client Feedback
              </p>
              <h3 className="text-[24px] md:text-[28px] font-normal text-[#f8fafc] tracking-[-0.01em]">
                Verified client questionnaire reflections
              </h3>
            </div>
            <p className="text-[13.5px] text-[#96a0b3]">
              Collected via ReviewSolicitors &amp; post-matter client surveys
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLIENT_FEEDBACK.map((item) => (
              <blockquote
                key={item.matter}
                className="pointer-card p-7 rounded-2xl bg-[#0e1628]/60 border border-white/[0.1]"
              >
                <p className="text-[16px] leading-[1.65] text-[#e2e8f0] mb-5">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="flex items-center gap-2 text-[13px] text-[#96a0b3]">
                  <span style={{ color: accentHex }}>{item.matter}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.office}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
