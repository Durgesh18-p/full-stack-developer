import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import { ScrollProgressBar } from '@/components/ScrollReveal';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#0b1221]">
      <ScrollProgressBar />
      <Navigation />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="bg-white border-t border-slate-200/80 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#526075]">
          <p className="font-medium">
            &copy; 2026 Durgesh Suryawanshi. All rights reserved.
          </p>
          <p className="text-xs sm:text-sm">
            Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
