import { ArrowRight, Code2, Cpu, Globe, Layers, ShieldCheck, Terminal } from 'lucide-react';
import { COMPANY } from '../data/siteContent';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0B1220] bg-tech-grid pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Ambient background radial glows */}
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#3B82F6]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#22D3EE]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Copy & CTAs */}
        <div className="lg:col-span-7">
          <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-[#3B82F6]/30 bg-[#111C30]/90 px-4 py-1.5 text-xs font-semibold tracking-widest text-[#22D3EE] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden="true" />
            <span>{COMPANY.heroEyebrow}</span>
          </div>

          <h1 className="animate-fade-up-delay-1 mt-6 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
            Building Digital Solutions for a{' '}
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#22D3EE] to-[#67E8F9] bg-clip-text text-transparent">
              Smarter Tomorrow.
            </span>
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 max-w-2xl text-base leading-relaxed text-[#A8B3C7] sm:text-lg">
            {COMPANY.heroDescription}
          </p>

          <div className="animate-fade-up-delay-3 mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] px-7 py-3.5 text-base font-semibold text-[#0B1220] shadow-glow transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#111C30]/80 px-7 py-3.5 text-base font-semibold text-[#F8FAFC] transition-all duration-200 hover:border-[#3B82F6]/60 hover:bg-[#111C30] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Right Column: Pure CSS + SVG Abstract Technology Visual */}
        <div className="lg:col-span-5">
          <div className="animate-fade-up-delay-2 relative mx-auto max-w-md lg:max-w-none">
            {/* Outer glowing halo */}
            <div
              className="animate-pulse-ring absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#3B82F6]/20 via-[#22D3EE]/10 to-transparent blur-2xl"
              aria-hidden="true"
            />

            {/* Main Glassmorphic Architecture Card */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#111C30]/95 to-[#0B1220]/95 p-6 shadow-card backdrop-blur-xl sm:p-7">
              {/* Top Window Controls */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#22D3EE]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                </div>
                <span className="rounded-md bg-[#0B1220] px-2.5 py-1 font-mono text-[11px] text-[#22D3EE] border border-white/5">
                  architecture.config
                </span>
              </div>

              {/* Abstract Connected Nodes & Code Visual */}
              <div className="mt-6 space-y-4">
                {/* Simulated clean interface layers */}
                <div className="rounded-2xl border border-[#3B82F6]/25 bg-[#0B1220]/80 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#3B82F6]/15 text-[#3B82F6]">
                        <Globe className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#F8FAFC]">Web &amp; Digital Presence</p>
                        <p className="text-xs text-[#A8B3C7]">Responsive • Fast • Accessible</p>
                      </div>
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#22D3EE]" />
                  </div>
                </div>

                {/* Middle Grid Modules */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="animate-float-slow rounded-2xl border border-white/10 bg-[#111C30] p-4">
                    <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-[#22D3EE]/15 text-[#22D3EE]">
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-semibold text-[#F8FAFC]">Clean Software</p>
                    <div className="mt-2.5 space-y-1.5">
                      <div className="h-1.5 w-4/5 rounded-full bg-[#3B82F6]/40" />
                      <div className="h-1.5 w-3/5 rounded-full bg-white/15" />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#111C30] p-4">
                    <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-[#3B82F6]/15 text-[#3B82F6]">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-semibold text-[#F8FAFC]">UI/UX Systems</p>
                    <div className="mt-2.5 space-y-1.5">
                      <div className="h-1.5 w-3/4 rounded-full bg-[#22D3EE]/45" />
                      <div className="h-1.5 w-1/2 rounded-full bg-white/15" />
                    </div>
                  </div>
                </div>

                {/* Bottom Pipeline Visual */}
                <div className="rounded-2xl border border-white/10 bg-[#0B1220]/90 p-4">
                  <div className="flex items-center justify-between text-xs text-[#A8B3C7]">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC]">
                      <Terminal className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                      Solution Pipeline
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#22D3EE]">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Ready
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <span className="h-2 flex-1 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#22D3EE]" />
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#22D3EE]/40 bg-[#111C30] text-[#22D3EE]">
                      <Cpu className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
