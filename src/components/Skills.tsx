import {
  Cloud,
  Code2,
  Cpu,
  CreditCard,
  Database,
  LayoutGrid,
  Server,
  Shield,
  Zap,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { TechIcon } from './TechIcons';

export default function Skills() {
  const skillCategories = [
    {
      category: 'Programming Languages',
      icon: Code2,
      skills: ['JavaScript', 'TypeScript', 'Java', 'Core Java', 'SQL', 'CSS'],
    },
    {
      category: 'Frontend Development',
      icon: LayoutGrid,
      skills: [
        'React.js',
        'Next.js',
        'Tailwind CSS',
        'Bootstrap',
        'Custom Hooks',
        'Reusable Components',
        'Responsive Design',
        'UI/UX Enhancements',
      ],
    },
    {
      category: 'Backend Development',
      icon: Server,
      skills: [
        'Node.js',
        'Express.js',
        'REST API Development',
        'GraphQL',
        'Prisma ORM',
        'Zod',
        'Business Logic',
        'Data Validation',
      ],
    },
    {
      category: 'Databases & Caching',
      icon: Database,
      skills: [
        'PostgreSQL',
        'MongoDB',
        'Redis',
        'Supabase',
        'Relational Database Design',
        'Database Indexing',
        'Aggregation Pipelines',
        'Query Optimization',
      ],
    },
    {
      category: 'Cloud, VPS & DevOps',
      icon: Cloud,
      skills: [
        'AWS',
        'Amazon EC2',
        'Ubuntu',
        'Nginx',
        'PM2',
        'GoDaddy VPS',
        'GoDaddy cPanel',
        'Application Deployment',
        'CI/CD',
        'Git',
        'GitHub',
      ],
    },
    {
      category: 'Architecture & Security',
      icon: Shield,
      skills: [
        'SaaS Development',
        'MVC Pattern',
        'Multi-Tenant Architecture',
        'Role-Based Access Control (RBAC)',
        'Authentication',
        'Authorization',
        'System Design',
      ],
    },
    {
      category: 'Performance & SEO',
      icon: Zap,
      skills: [
        'Performance Optimization',
        'API Latency Reduction',
        'Frontend Optimization',
        'Technical SEO',
        'On-Page SEO',
        'Metadata Optimization',
        'Structured Data',
        'Sitemap & robots.txt',
        'Google Indexing',
      ],
    },
    {
      category: 'Payments & Integrations',
      icon: CreditCard,
      skills: [
        'Stripe',
        'ICICI Payment Gateway',
        'Payment Verification',
        'Transaction Reconciliation',
        'Automated Receipts',
      ],
    },
  ];

  return (
    <section id="skills" className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f6f9fc]">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal direction="up" className="text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ecfeff] border border-[#0e7490]/30 text-[#0e7490] text-xs font-bold uppercase tracking-wider mb-4">
            <Cpu className="w-3.5 h-3.5" />
            Capabilities &amp; Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1221] tracking-tight">
            Technical Skills
          </h2>
          <p className="mt-3 text-[#526075] max-w-2xl mx-auto">
            A comprehensive full-stack toolkit organized by domain—from frontend frameworks and backend APIs to query optimization, cloud/VPS deployment, and payment gateways.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon;
            return (
              <ScrollReveal
                key={category.category}
                direction="up"
                delay={index * 70}
                duration={600}
              >
                <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-[0_4px_20px_rgba(11,18,33,0.03)] hover:shadow-[0_14px_34px_rgba(14,116,144,0.12)] hover:border-[#0e7490]/45 transition-all duration-300 hover:-translate-y-1 group">
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-[#ecfeff] text-[#0e7490] flex items-center justify-center shrink-0 group-hover:bg-[#0e7490] group-hover:text-white transition-colors duration-300">
                        <CategoryIcon className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-[#0b1221] leading-snug">
                        {category.category}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-[#0e7490] bg-[#ecfeff] px-2 py-0.5 rounded-full shrink-0">
                      {category.skills.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#f6f9fc] hover:bg-[#ecfeff] border border-slate-200/80 hover:border-[#0e7490]/40 text-[#0b1221] text-xs font-semibold rounded-lg transition-all duration-200"
                      >
                        <TechIcon name={skill} className="w-3.5 h-3.5 shrink-0" />
                        <span>{skill}</span>
                      </span>
                    ))}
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
