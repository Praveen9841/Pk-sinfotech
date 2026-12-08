import { Compass, Map, Terminal, Rocket } from 'lucide-react';
import { WORK_PROCESS } from '../data/siteContent';
import RevealOnScroll from './RevealOnScroll';

const STEP_ICONS = {
  Compass,
  Map,
  Terminal,
  Rocket,
};

export default function WorkProcess() {
  return (
    <section id="process" className="relative bg-[#0B1220] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
            Our Work Process
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            From Concept to Launch
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A8B3C7]">
            A structured, transparent four-step workflow designed to turn your ideas into
            polished digital products.
          </p>
        </RevealOnScroll>

        <div className="relative mt-14">
          {/* Desktop horizontal connector line */}
          <div
            className="pointer-events-none absolute top-12 left-[12%] right-[12%] hidden h-0.5 bg-gradient-to-r from-[#3B82F6]/30 via-[#22D3EE]/50 to-[#3B82F6]/30 lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORK_PROCESS.map((item, index) => {
              const Icon = STEP_ICONS[item.icon];
              return (
                <RevealOnScroll key={item.step} delay={index * 90}>
                  <div className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-[#111C30]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#3B82F6]/50 hover:bg-[#111C30]">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#22D3EE] text-[#0B1220] shadow-glow transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-2xl font-extrabold text-white/15 transition-colors group-hover:text-[#22D3EE]/40">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A8B3C7]">
                      {item.description}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
