import {
  CheckCircle2,
  Cloud,
  CreditCard,
  ExternalLink,
  FolderGit2,
  Globe,
  Layers,
  Search,
  Zap,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { TechIcon } from './TechIcons';

export default function Projects() {
  const projects = [
    {
      title: 'Nexora',
      subtitle: 'Product',
      liveUrl: 'https://nexora.proplusdata.co/',
      accent: 'from-[#0e7490] to-[#059669]',
      highlights: [
        { label: 'AWS EC2 Deployment', icon: Cloud },
        { label: 'Query Optimization', icon: Zap },
        { label: 'MVC & Redis Caching', icon: Layers },
      ],
      techs: ['MongoDB', 'Redis', 'AWS EC2', 'Next.js', 'TypeScript'],
      details: [
        {
          lead: 'Project Architecture:',
          text: 'Implemented the MVC pattern and integrated Redis caching to reduce expensive read operations across 2.5M+ records.',
        },
        {
          lead: 'Query Optimization & Indexing:',
          text: 'Optimized MongoDB indexing and aggregation pipelines across 2.5M+ company records to cut query latency.',
        },
        {
          lead: 'Cloud Deployment:',
          text: 'Managed AWS EC2 instances, cloud hosting, and production application deployment.',
        },
        {
          lead: 'UI/UX & Frontend:',
          text: 'Improved product usability through UI/UX enhancements and responsive frontend improvements.',
        },
      ],
    },
    {
      title: 'Digital Negotiation Book',
      subtitle: 'SaaS Application',
      accent: 'from-[#4f46e5] to-[#0e7490]',
      highlights: [
        { label: 'Full-Stack SaaS', icon: Layers },
        { label: 'Stripe Payments', icon: CreditCard },
        { label: 'Database Architecture', icon: Zap },
      ],
      techs: ['Next.js', 'PostgreSQL', 'Supabase', 'Prisma', 'Stripe'],
      details: [
        {
          lead: 'SaaS Architecture:',
          text: 'Built a full-stack SaaS platform with Next.js, PostgreSQL, Supabase, and Prisma ORM to digitize B2B negotiation workflows.',
        },
        {
          lead: 'Relational Schema Design:',
          text: 'Designed and implemented relational database schemas with Prisma for complex multi-step business workflows.',
        },
        {
          lead: 'Auth & Stripe Integration:',
          text: 'Implemented authentication, authorization, and Stripe payment gateway integration for subscription management.',
        },
        {
          lead: 'Reusable UI & Logic:',
          text: 'Developed reusable React components and scalable backend business logic.',
        },
      ],
    },
    {
      title: 'Guidesly',
      subtitle: 'Web Application',
      liveUrl: 'https://guidesly.com/',
      accent: 'from-[#0e7490] to-[#1d2b53]',
      highlights: [
        { label: 'Technical SEO', icon: Search },
        { label: 'GraphQL APIs', icon: Globe },
        { label: 'Performance Optimization', icon: Zap },
      ],
      techs: ['React.js', 'Tailwind CSS', 'GraphQL', 'JavaScript'],
      details: [
        {
          lead: 'Technical SEO & Indexing:',
          text: 'Improved technical SEO, structured metadata optimization, and search engine indexing.',
        },
        {
          lead: 'GraphQL Integration:',
          text: 'Integrated GraphQL APIs for efficient frontend-backend data communication.',
        },
        {
          lead: 'Performance & Stability:',
          text: 'Performed production bug fixing and performance optimization to boost responsiveness and user experience.',
        },
        {
          lead: 'Component System:',
          text: 'Built reusable, maintainable React.js UI components with Tailwind CSS.',
        },
      ],
    },
    {
      title: 'Frontline Education',
      subtitle: 'Web Application',
      accent: 'from-[#059669] to-[#0e7490]',
      highlights: [
        { label: 'Frontend Performance', icon: Zap },
        { label: 'Custom React Hooks', icon: Layers },
        { label: 'API Integration', icon: Globe },
      ],
      techs: ['Next.js', 'React.js', 'TypeScript'],
      details: [
        {
          lead: 'Feature Engineering:',
          text: 'Developed frontend features using Next.js and React.js for a large-scale education platform.',
        },
        {
          lead: 'Frontend Optimization:',
          text: 'Improved frontend performance and overall application responsiveness.',
        },
        {
          lead: 'Reusable Architecture:',
          text: 'Built reusable React components and custom hooks while integrating backend APIs and participating in code reviews.',
        },
      ],
    },
    {
      title: 'Amader Barir Pujo',
      subtitle: 'Full-Stack Event & Booking Platform',
      liveUrl: 'https://abp.proplusdatafoundation.com/',
      accent: 'from-[#0e7490] to-[#4f46e5]',
      highlights: [
        { label: 'ICICI Payment Gateway', icon: CreditCard },
        { label: 'VPS Deploy (Nginx & PM2)', icon: Cloud },
        { label: 'Full-Stack Booking APIs', icon: Layers },
      ],
      techs: ['React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
      details: [
        {
          lead: 'UI/UX & Frontend:',
          text: 'Architected the complete event platform with React, TypeScript, and Tailwind CSS for event info, Anudan, and Bhog booking workflows.',
        },
        {
          lead: 'Backend & Validation:',
          text: 'Engineered Node.js, Express.js, and MongoDB APIs for booking management, data validation, and transaction processing.',
        },
        {
          lead: 'ICICI Payment Integration:',
          text: 'Integrated ICICI Payment Gateway with payment verification, transaction reconciliation, and automated receipt generation.',
        },
        {
          lead: 'VPS Deployment & SEO:',
          text: 'Managed production deployment on GoDaddy VPS (Ubuntu, Nginx, PM2), database management, SEO improvements, and ongoing support.',
        },
      ],
    },
    {
      title: 'RevenueGTM',
      subtitle: 'Website & Organic SEO',
      liveUrl: 'https://revenuegtm.co/',
      accent: 'from-[#059669] to-[#0e7490]',
      highlights: [
        { label: 'Technical & On-Page SEO', icon: Search },
        { label: 'Campaign Landing Pages', icon: Globe },
        { label: 'Google Indexing', icon: Zap },
      ],
      techs: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS'],
      details: [
        {
          lead: 'Design & Architecture:',
          text: 'Conceptualised layouts, page structures, and landing pages with Next.js, React, TypeScript, and Tailwind CSS.',
        },
        {
          lead: 'Technical & On-Page SEO:',
          text: 'Executed metadata optimization, structured data, sitemap configuration, and robots.txt management.',
        },
        {
          lead: 'Campaign Landing Pages:',
          text: 'Created dedicated landing pages for external marketing campaigns focused on keyword relevance and organic reach.',
        },
        {
          lead: 'Deployment & Rankings:',
          text: 'Managed production deployment, Google indexing, performance improvements, and ongoing SEO to strengthen organic rankings.',
        },
      ],
    },
    {
      title: 'ProPlus Data',
      subtitle: 'Corporate Redesign & SEO',
      liveUrl: 'https://proplusdata.co/',
      accent: 'from-[#1d2b53] to-[#0e7490]',
      highlights: [
        { label: 'Corporate UI/UX Redesign', icon: Layers },
        { label: 'Technical & Blog SEO', icon: Search },
        { label: 'GoDaddy cPanel Deploy', icon: Cloud },
      ],
      techs: ['React.js', 'JavaScript', 'Bootstrap'],
      details: [
        {
          lead: 'Redesign & Refactoring:',
          text: 'Led website redesign planning, UI/UX improvements, and frontend refactoring using React.js, JavaScript, CSS, and Bootstrap.',
        },
        {
          lead: 'On-Page & Technical SEO:',
          text: 'Implemented metadata, heading hierarchy, internal linking, structured data, and Google indexing.',
        },
        {
          lead: 'SEO Blog & Content:',
          text: 'Strengthened organic visibility through SEO-focused blog development, content optimization, and keyword-targeted pages.',
        },
        {
          lead: 'cPanel Deployment:',
          text: 'Deployed via GoDaddy cPanel and handled post-launch responsiveness, performance optimization, and ongoing maintenance.',
        },
      ],
    },
  ];

  return (
    <section id="projects" className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal direction="up" className="text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ecfeff] border border-[#0e7490]/30 text-[#0e7490] text-xs font-bold uppercase tracking-wider mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            Featured Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1221] tracking-tight">
            Technical Projects
          </h2>
          <p className="mt-3 text-[#526075] max-w-2xl mx-auto">
            Production SaaS products and live web applications engineered for cloud deployment, query optimization, and scale.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {projects.map((project, index) => {
            const isLastOdd =
              projects.length % 2 !== 0 && index === projects.length - 1;
            return (
              <ScrollReveal
                key={project.title}
                direction="up"
                delay={index * 100}
                duration={650}
                className={
                  isLastOdd
                    ? 'md:col-span-2 md:w-full md:max-w-[calc(50%-0.875rem)] md:mx-auto'
                    : ''
                }
              >
              <div className="h-full flex flex-col bg-[#f6f9fc] hover:bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-[0_4px_20px_rgba(11,18,33,0.03)] hover:shadow-[0_18px_40px_rgba(14,116,144,0.12)] hover:border-[#0e7490]/45 transition-all duration-300 hover:-translate-y-1.5 group">
                {/* Top 6sense-style gradient accent bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${project.accent}`} />

                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0e7490] bg-[#ecfeff] px-3 py-1 rounded-full mb-2.5">
                        {project.subtitle}
                      </span>
                      <h3 className="text-2xl font-bold text-[#0b1221] group-hover:text-[#0e7490] transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0e7490] hover:bg-[#155e75] text-white text-xs font-semibold shadow-xs hover:shadow-md transition-all duration-200 shrink-0"
                      >
                        Watch It Live
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {/* Highlighted Key Engineering Areas */}
                  <div className="flex flex-wrap gap-2 mb-4 p-3 rounded-xl bg-[#ecfeff]/70 border border-[#0e7490]/20">
                    {project.highlights.map((item) => {
                      const HighlightIcon = item.icon;
                      return (
                        <span
                          key={item.label}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white text-[#0e7490] border border-[#0e7490]/20 text-xs font-bold shadow-2xs"
                        >
                          <HighlightIcon className="w-3.5 h-3.5 shrink-0" />
                          {item.label}
                        </span>
                      );
                    })}
                  </div>

                  {/* Tech Stack Icons Row */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.techs.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200/90 text-xs font-semibold text-[#0b1221] shadow-2xs"
                      >
                        <TechIcon name={tech} className="w-3.5 h-3.5 shrink-0" />
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-2.5">
                    {project.details.map((detail, detailIndex) => (
                      <li
                        key={detailIndex}
                        className="text-sm text-[#334155] flex items-start gap-2.5 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0e7490] shrink-0 mt-0.5" />
                        <span>
                          <strong className="font-semibold text-[#0b1221]">
                            {detail.lead}
                          </strong>{' '}
                          {detail.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
