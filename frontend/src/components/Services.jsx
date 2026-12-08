import { Globe, Code2, Layers, Palette, Headset, Workflow } from 'lucide-react';
import { SERVICES } from '../data/siteContent';
import RevealOnScroll from './RevealOnScroll';

const SERVICE_ICONS = {
  Globe,
  Code2,
  Layers,
  Palette,
  Headset,
  Workflow,
};

export default function Services() {
  return (
    <section id="services" className="relative bg-[#0B1220] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
            Our Services
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Digital Capabilities Built for Growth
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A8B3C7]">
            From your first website to custom software and workflow automation, we provide
            practical digital services tailored for startups and small businesses.
          </p>
        </RevealOnScroll>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <RevealOnScroll key={service.id} delay={index * 70}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-[#111C30]/75 p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-[#3B82F6]/50 hover:bg-[#111C30] sm:p-7">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#22D3EE]/15 text-[#3B82F6] border border-[#3B82F6]/25 transition-colors duration-300 group-hover:text-[#22D3EE] group-hover:border-[#22D3EE]/40">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A8B3C7]">
                    {service.description}
                  </p>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
