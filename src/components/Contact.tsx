'use client';

import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { TechIcon } from './TechIcons';

export default function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const contactInfo = {
    location: 'Pune, Maharashtra',
    phone: '9405807468',
    email: 'suryadurgesh18@gmail.com',
    linkedin: 'https://linkedin.com/in/durgesh-suryawanshi',
    github: 'https://github.com/durgeshsuryawanshi',
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable; ignore silently
    }
  };

  return (
    <section
      id="contact"
      className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#f6f9fc] border-t border-slate-200/80"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollReveal direction="up" className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ecfeff] border border-[#0e7490]/30 text-[#0e7490] text-xs font-bold uppercase tracking-wider mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            Let&apos;s Connect
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b1221] tracking-tight">
            Get In Touch
          </h2>
          <p className="mt-3 text-[#526075] max-w-xl mx-auto">
            Open to full-stack engineering roles, SaaS architecture consulting, and impactful product collaborations.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <ScrollReveal direction="up" delay={0}>
            <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-[0_4px_20px_rgba(11,18,33,0.03)] hover:shadow-[0_14px_34px_rgba(14,116,144,0.12)] hover:border-[#0e7490]/45 transition-all duration-300 hover:-translate-y-1">
              <div className="w-11 h-11 rounded-xl bg-[#ecfeff] text-[#0e7490] flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#526075] mb-1">
                Location
              </h3>
              <p className="text-lg font-bold text-[#0b1221]">
                {contactInfo.location}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={90}>
            <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-[0_4px_20px_rgba(11,18,33,0.03)] hover:shadow-[0_14px_34px_rgba(14,116,144,0.12)] hover:border-[#0e7490]/45 transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#ecfeff] text-[#0e7490] flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(contactInfo.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#526075] hover:text-[#0e7490] px-2.5 py-1 rounded-full bg-[#f6f9fc] transition-colors"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#526075] mb-1">
                Phone
              </h3>
              <a
                href={`tel:${contactInfo.phone}`}
                className="text-lg font-bold text-[#0b1221] hover:text-[#0e7490] transition-colors"
              >
                {contactInfo.phone}
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={180}>
            <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/90 shadow-[0_4px_20px_rgba(11,18,33,0.03)] hover:shadow-[0_14px_34px_rgba(14,116,144,0.12)] hover:border-[#0e7490]/45 transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#ecfeff] text-[#0e7490] flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(contactInfo.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#526075] hover:text-[#0e7490] px-2.5 py-1 rounded-full bg-[#f6f9fc] transition-colors"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#526075] mb-1">
                Email
              </h3>
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-base sm:text-lg font-bold text-[#0e7490] hover:underline break-all"
              >
                {contactInfo.email}
              </a>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="up" delay={240}>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0e7490] hover:bg-[#155e75] text-white font-semibold shadow-md shadow-[#0e7490]/20 hover:shadow-lg hover:shadow-[#0e7490]/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              LinkedIn
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={contactInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-slate-300 hover:border-[#0b1221] text-[#0b1221] font-semibold shadow-xs transition-all duration-300 hover:-translate-y-0.5"
            >
              <TechIcon name="GitHub" className="w-4 h-4" />
              GitHub
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
