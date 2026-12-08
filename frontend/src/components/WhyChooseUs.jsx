import {
  Cpu,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  MessageSquare,
  HeartHandshake,
} from 'lucide-react';
import { WHY_CHOOSE_US, COMPANY } from '../data/siteContent';
import RevealOnScroll from './RevealOnScroll';

const BENEFIT_ICONS = {
  Cpu,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  MessageSquare,
  HeartHandshake,
};

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="relative border-t border-white/5 bg-[#111C30]/40 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Why Partner with {COMPANY.name}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A8B3C7]">
            We combine modern engineering with clear, human-first collaboration so your business
            gets dependable results without unnecessary complexity.
          </p>
        </RevealOnScroll>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((benefit, index) => {
            const Icon = BENEFIT_ICONS[benefit.icon];
            return (
              <RevealOnScroll key={benefit.id} delay={index * 70}>
                <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#0B1220]/85 p-6 transition-all duration-300 hover:border-[#22D3EE]/45 hover:bg-[#0B1220] sm:p-7">
                  <div className="mb-4 flex items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/25 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      {benefit.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#A8B3C7]">
                    {benefit.description}
                  </p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
