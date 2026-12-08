import { ExternalLink, Layers, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { TechIcon } from './TechIcons';

const marqueeTechs = [
  'Next.js',
  'React.js',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'MongoDB',
  'Redis',
  'Prisma',
  'GraphQL',
  'Tailwind CSS',
  'AWS',
  'Stripe',
  'GitHub',
];

const heroStackNodes = [
  { name: 'Next.js', label: 'Next.js', role: 'App Router & SSR' },
  { name: 'React.js', label: 'React.js', role: 'UI Architecture' },
  { name: 'TypeScript', label: 'TypeScript', role: 'Type-Safe Code' },
  { name: 'Node.js', label: 'Node.js', role: 'REST & Services' },
  { name: 'PostgreSQL', label: 'PostgreSQL', role: 'Relational Data' },
  { name: 'MongoDB', label: 'MongoDB', role: '2.5M+ Records' },
  { name: 'AWS', label: 'AWS EC2', role: 'Cloud Hosting' },
  { name: 'Stripe', label: 'Stripe', role: 'Payments & SaaS' },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-0 overflow-hidden bg-white"
    >
      {/* Subtle 6sense-style dot grid + soft ambient turquoise/indigo glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-dot-grid opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#00b5d8]/10 blur-3xl animate-float-slow pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-40 -left-24 w-[380px] h-[380px] rounded-full bg-[#4f46e5]/8 blur-3xl animate-float-reverse pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Core Narrative */}
          <div className="lg:col-span-7 text-left">
            <ScrollReveal direction="down" duration={550}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ecfeff] border border-[#0e7490]/30 text-[#0e7490] text-xs sm:text-sm font-semibold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0e7490] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0e7490]" />
                </span>
                Full-Stack Developer
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={80} duration={650}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0b1221] leading-[1.1] mb-6">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-[#0e7490] via-[#0369a1] to-[#1d2b53] bg-clip-text text-transparent">
                  Durgesh Suryawanshi
                </span>
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={160} duration={650}>
              <div className="mb-8 max-w-2xl space-y-4">
                <p className="text-lg sm:text-[19px] text-[#334155] leading-[1.75] font-normal">
                  I engineer fast, scalable SaaS applications with{' '}
                  <span className="font-semibold text-[#0b1221]">
                    Next.js, React.js, Node.js, and TypeScript
                  </span>
                  —focused on clean architecture, low-latency{' '}
                  <span className="font-semibold text-[#0b1221]">
                    Query Optimization
                  </span>
                  , and reliable{' '}
                  <span className="font-semibold text-[#0b1221]">AWS</span>{' '}
                  deployments.
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    'AWS & Cloud Hosting',
                    'Query & DB Optimization',
                    'PostgreSQL & MongoDB',
                    'Multi-Tenant & RBAC',
                    'REST APIs & Stripe',
                    'Performance & SEO',
                  ].map((focus) => (
                    <span
                      key={focus}
                      className="inline-flex items-center px-3 py-1 rounded-full bg-[#f6f9fc] border border-slate-200/90 text-xs sm:text-[13px] font-medium text-[#334155]"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={240} duration={650}>
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#0e7490] hover:bg-[#155e75] text-white font-semibold shadow-md shadow-[#0e7490]/20 hover:shadow-lg hover:shadow-[#0e7490]/30 transition-all duration-300 hover:-translate-y-0.5"
                >
                  Get In Touch
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white border border-slate-300 hover:border-[#0e7490] text-[#0b1221] hover:text-[#0e7490] font-semibold shadow-xs transition-all duration-300 hover:-translate-y-0.5"
                >
                  View Projects
                </a>
                <a
                  href="https://github.com/durgeshsuryawanshi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-300 hover:border-[#0b1221] text-[#0b1221] font-semibold shadow-xs transition-all duration-300 hover:-translate-y-0.5"
                >
                  <TechIcon name="GitHub" className="w-4 h-4" />
                  GitHub
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </ScrollReveal>

            {/* 6sense-style Metric Strip */}
            <ScrollReveal direction="up" delay={320} duration={650}>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 max-w-xl">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0b1221]">3+</div>
                  <div className="text-xs sm:text-sm text-[#526075] font-medium">Years Building SaaS</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0e7490]">2.5M+</div>
                  <div className="text-xs sm:text-sm text-[#526075] font-medium">Records Optimized</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#0b1221]">7+</div>
                  <div className="text-xs sm:text-sm text-[#526075] font-medium">Production Apps</div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Interactive-feel Tech & Architecture Card */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="left" delay={180} duration={750}>
              <div className="relative rounded-2xl bg-white border border-slate-200/90 shadow-[0_20px_50px_rgba(11,18,33,0.08)] p-6">
                {/* Top window bar */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff6b6b]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#fbbf24]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00b5d8]" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#526075] bg-[#f6f9fc] px-2.5 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-[#0e7490]" />
                    Core Engineering Stack
                  </span>
                </div>

                {/* Tech Nodes Grid */}
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {heroStackNodes.map((tech) => (
                    <div
                      key={tech.name}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#f6f9fc] hover:bg-white border border-transparent hover:border-[#0e7490]/45 hover:shadow-sm transition-all duration-300 group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <TechIcon name={tech.name} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#0b1221] truncate">
                          {tech.label}
                        </div>
                        <div className="text-[11px] text-[#526075] truncate">
                          {tech.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Architecture Pill Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-slate-100 text-xs font-medium text-[#526075]">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#0e7490]" />
                    Multi-Tenant
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0e7490]" />
                    RBAC Security
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#0e7490]" />
                    SEO &amp; Speed
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Infinite Scrolling Technology Marquee */}
      <div className="relative border-y border-slate-200/80 bg-[#f6f9fc] py-5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-4">
          {[...marqueeTechs, ...marqueeTechs].map((tech, idx) => (
            <div
              key={`${tech}-${idx}`}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-slate-200/90 shadow-2xs text-sm font-semibold text-[#0b1221] shrink-0 hover:border-[#0e7490]/50 transition-colors"
            >
              <TechIcon name={tech} className="w-4 h-4 shrink-0" />
              <span>{tech}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
