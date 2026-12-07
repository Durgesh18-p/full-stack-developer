import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export default function Experience() {
  const experiences = [
    {
      company: 'Proplus Data',
      role: 'Software Developer',
      period: 'June 2026 - Present',
      current: true,
      details: [
        {
          lead: 'Architecture & Performance:',
          text: 'Improved Nexora performance using MVC architecture, Redis caching and MongoDB query optimisation across 2.5M+ records.',
        },
        {
          lead: 'Database & Cloud:',
          text: 'Optimised database indexing and aggregation pipelines; managed AWS EC2 infrastructure and deployments.',
        },
        {
          lead: 'UI/UX & Development:',
          text: 'Designed, developed and deployed 3 websites end-to-end, including responsive UI and frontend architecture.',
        },
        {
          lead: 'Backend & Integration:',
          text: 'Developed REST APIs, managed database operations and integrated ICICI Payment Gateway with transaction verification and receipt generation.',
        },
        {
          lead: 'SEO & Organic Growth:',
          text: 'Implemented technical SEO, metadata optimisation, structured data, Google indexing and organic search improvements.',
        },
        {
          lead: 'Deployment & Support:',
          text: 'Managed AWS and GoDaddy deployments, production debugging, performance optimisation and ongoing maintenance.',
        },
      ],
    },
    {
      company: 'SiGa Systems',
      role: 'Software Developer',
      period: '2025 - June 2026',
      current: false,
      details: [
        {
          lead: 'Full-Stack SaaS:',
          text: 'Built a Full-Stack SaaS Application from scratch to digitize seafood B2B negotiation workflows.',
        },
        {
          lead: 'Backend & Schema Design:',
          text: 'Developed backend services, including REST API Design, Database Schema Design, and Business Logic Implementation.',
        },
        {
          lead: 'Security & RBAC:',
          text: 'Implemented Role-Based Access Control (RBAC) for user authentication, authorization, roles, and permissions.',
        },
        {
          lead: 'Multi-Tenant Architecture:',
          text: 'Designed and maintained Multi-Tenant Architecture to ensure secure data management across multiple clients.',
        },
        {
          lead: 'Debugging & Performance:',
          text: 'Performed Production Debugging, Performance Optimization, and Issue Resolution to improve application stability.',
        },
        {
          lead: 'End-to-End Delivery:',
          text: 'Delivered end-to-end features across Frontend Development and Backend Development.',
        },
      ],
    },
    {
      company: 'TechNeutron',
      role: 'Software Developer',
      period: '2024 - 2025',
      current: false,
      details: [
        {
          lead: 'Backend Development:',
          text: 'Developed backend features and REST APIs for client web applications using Node.js.',
        },
        {
          lead: 'API Integration:',
          text: 'Implemented backend functionality and integrated APIs to support frontend application requirements.',
        },
        {
          lead: 'Performance Optimization:',
          text: 'Improved application response times through code optimization and database query tuning.',
        },
        {
          lead: 'Production Debugging:',
          text: 'Identified, debugged, and resolved production issues to improve application stability and reliability.',
        },
        {
          lead: 'Code Quality:',
          text: 'Focused on writing maintainable backend code and improving overall application performance.',
        },
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f6f9fc]"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollReveal direction="up" className="text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ecfeff] border border-[#0e7490]/30 text-[#0e7490] text-xs font-bold uppercase tracking-wider mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            Career Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1221] tracking-tight">
            Professional Experience
          </h2>
          <p className="mt-3 text-[#526075] max-w-2xl mx-auto">
            Building production SaaS platforms, optimizing cloud infrastructure, and delivering measurable performance gains.
          </p>
        </ScrollReveal>

        <div className="relative space-y-8 before:hidden md:before:block before:absolute before:left-8 before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-[#0e7490] before:via-slate-200 before:to-transparent">
          {experiences.map((exp, index) => (
            <ScrollReveal
              key={exp.company}
              direction="up"
              delay={index * 110}
              duration={650}
            >
              <div className="relative md:pl-20 group">
                {/* Timeline node on desktop */}
                <div
                  aria-hidden="true"
                  className={`hidden md:flex absolute left-[22px] top-7 w-5 h-5 rounded-full border-4 border-[#f6f9fc] items-center justify-center transition-transform duration-300 group-hover:scale-125 ${
                    exp.current ? 'bg-[#0e7490] shadow-[0_0_0_4px_rgba(14,116,144,0.2)]' : 'bg-[#1d2b53]'
                  }`}
                />

                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-[0_4px_20px_rgba(11,18,33,0.04)] hover:shadow-[0_14px_36px_rgba(14,116,144,0.12)] hover:border-[#0e7490]/45 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#0b1221] group-hover:text-[#0e7490] transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-base font-semibold text-[#1d2b53] mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 self-start sm:self-center text-xs sm:text-sm font-semibold text-[#0e7490] bg-[#ecfeff] border border-[#0e7490]/25 px-3.5 py-1.5 rounded-full">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {exp.details.map((detail, detailIndex) => (
                      <li
                        key={detailIndex}
                        className="text-sm sm:text-[15px] text-[#334155] flex items-start gap-2.5 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0e7490] shrink-0 mt-1" />
                        <span>
                          {typeof detail === 'string' ? (
                            detail
                          ) : (
                            <>
                              <strong className="font-semibold text-[#0b1221]">
                                {detail.lead}
                              </strong>{' '}
                              {detail.text}
                            </>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
