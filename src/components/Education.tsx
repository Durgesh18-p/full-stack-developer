import { Calendar, GraduationCap } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export default function Education() {
  const education = [
    {
      institution: "MGM's College of CS and IT, Nanded",
      degree: 'BSc in Computer Science',
      period: '2020 - 2023',
    },
  ];

  return (
    <section id="education" className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal direction="up" className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ecfeff] border border-[#0e7490]/30 text-[#0e7490] text-xs font-bold uppercase tracking-wider mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            Academic Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1221] tracking-tight">
            Education
          </h2>
        </ScrollReveal>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <ScrollReveal
              key={edu.institution}
              direction="scale"
              delay={index * 100}
              duration={650}
            >
              <div className="bg-[#f6f9fc] hover:bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-[0_4px_20px_rgba(11,18,33,0.03)] hover:shadow-[0_16px_36px_rgba(14,116,144,0.12)] hover:border-[#0e7490]/45 transition-all duration-300 hover:-translate-y-1 max-w-2xl mx-auto flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-[#ecfeff] border border-[#0e7490]/25 text-[#0e7490] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#0b1221]">
                      {edu.degree}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0e7490] bg-[#ecfeff] px-3 py-1 rounded-full">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-base sm:text-lg text-[#526075] font-medium">
                    {edu.institution}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
