import { ArrowRight } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

export default function CallToAction() {
  return (
    <section className="relative border-t border-white/5 bg-[#0B1220] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-3xl border border-[#3B82F6]/30 bg-gradient-to-br from-[#111C30] via-[#111C30] to-[#0B1220] px-6 py-12 text-center shadow-card sm:px-12 sm:py-16">
            {/* Subtle background accent */}
            <div
              className="pointer-events-none absolute -top-20 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-[#3B82F6]/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                Have an Idea? Let&apos;s Build Something Great.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A8B3C7] sm:text-lg">
                Tell us about your project or business goals, and let&apos;s explore how we can
                bring your digital vision to life.
              </p>
              <div className="mt-8 flex justify-center">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] px-8 py-4 text-base font-semibold text-[#0B1220] shadow-glow transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
