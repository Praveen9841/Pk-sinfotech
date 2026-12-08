import { Compass, Award, Users } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, COMPANY } from '../data/siteContent';
import RevealOnScroll from './RevealOnScroll';

const PILLAR_ICONS = {
  innovation: Compass,
  quality: Award,
  customer: Users,
};

export default function About() {
  return (
    <section id="about" className="relative border-t border-white/5 bg-[#111C30]/45 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: About Narrative */}
          <RevealOnScroll className="lg:col-span-6">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
              About {COMPANY.name}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Technology That Moves Your Ideas Forward.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#A8B3C7] sm:text-lg">
              {COMPANY.name} helps startups and small businesses establish a strong digital presence
              through modern websites, dependable software, and practical digital solutions.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#A8B3C7]">
              We believe technology should be clear, accessible, and purposeful—bridging the gap
              between ambitious ideas and reliable digital products that support everyday growth.
            </p>
          </RevealOnScroll>

          {/* Right: 3 Core Highlights */}
          <div className="grid gap-4 sm:gap-5 lg:col-span-6">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = PILLAR_ICONS[item.id];
              return (
                <RevealOnScroll key={item.id} delay={idx * 90}>
                  <div className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-[#0B1220]/80 p-5 transition-all duration-300 hover:border-[#3B82F6]/45 hover:bg-[#111C30] sm:p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#22D3EE]/15 text-[#22D3EE] border border-[#3B82F6]/25 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A8B3C7]">
                        {item.description}
                      </p>
                    </div>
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
