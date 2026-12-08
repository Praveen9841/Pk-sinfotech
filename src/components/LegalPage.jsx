import { ArrowLeft, Shield, FileText, Mail } from 'lucide-react';
import { COMPANY } from '../data/siteContent';

const LEGAL_CONTENT = {
  privacy: {
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    icon: Shield,
    updated: '2026',
    intro: `${COMPANY.name} respects your privacy. This Privacy Policy explains how information is handled when you visit our static company website.`,
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'This website is a static informational landing page. We do not require user accounts, and we do not use a backend server or database to collect or store personal data from visitors.',
      },
      {
        heading: '2. Contact Form & Email Inquiries',
        body: `When you use our contact form, your entered details (Name, Email, Subject, and Message) are used solely in your browser to prepare an email addressed to ${COMPANY.email} via a mailto link. No form data is stored on or transmitted through a server by this website. Sending the email is entirely optional and handled through your own email application.`,
      },
      {
        heading: '3. Cookies & Third-Party Resources',
        body: 'We do not use advertising trackers or analytics cookies on this website. Standard web fonts (Inter and Manrope) may be loaded from Google Fonts to render typography consistently.',
      },
      {
        heading: '4. Your Choices & Contact',
        body: `If you contact us directly via email at ${COMPANY.email}, we will use your correspondence only to respond to your inquiry. You may request deletion of any email correspondence by writing to ${COMPANY.email}.`,
      },
    ],
  },
  terms: {
    eyebrow: 'Legal',
    title: 'Terms of Service',
    icon: FileText,
    updated: '2026',
    intro: `By accessing and using the ${COMPANY.name} website, you agree to the following terms and conditions.`,
    sections: [
      {
        heading: '1. Informational Purpose',
        body: `The content on this website is provided for general informational purposes about ${COMPANY.name} and our digital services, including website design, software development, UI/UX design, and consulting.`,
      },
      {
        heading: '2. Intellectual Property',
        body: `All original text, branding, layout, and visual elements on this site belong to ${COMPANY.name} unless otherwise noted. You may not reproduce, redistribute, or republish site content for commercial use without prior written permission.`,
      },
      {
        heading: '3. Project Engagements',
        body: 'Information presented on this landing page does not constitute a binding offer or service contract. Any formal project, scope, timeline, or deliverables will be governed by a separate written agreement between you and PK’s Info Tech.',
      },
      {
        heading: '4. Limitation of Liability',
        body: `This static website is provided "as is" without warranties of any kind. ${COMPANY.name} is not liable for any indirect or incidental damages arising from your use of, or inability to access, this website.`,
      },
      {
        heading: '5. Updates to These Terms',
        body: `We may update these Terms of Service from time to time. Continued use of the website after updates indicates acceptance of the revised terms. For questions, contact ${COMPANY.email}.`,
      },
    ],
  },
};

export default function LegalPage({ type, onNavigate }) {
  const content = LEGAL_CONTENT[type] || LEGAL_CONTENT.privacy;
  const Icon = content.icon;

  return (
    <section className="relative min-h-[75vh] bg-[#0B1220] bg-tech-grid py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#111C30]/80 px-4 py-2 text-sm font-medium text-[#A8B3C7] transition-colors hover:border-[#3B82F6]/50 hover:text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </button>

        <div className="mt-8 rounded-3xl border border-white/10 bg-[#111C30]/85 p-6 shadow-card backdrop-blur-xl sm:p-10">
          <div className="flex items-center gap-3.5">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#22D3EE]/15 text-[#22D3EE] border border-[#3B82F6]/25">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                {content.eyebrow}
              </span>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl">
                {content.title}
              </h1>
            </div>
          </div>

          <p className="mt-4 text-xs font-medium text-[#A8B3C7]">
            Last updated: {content.updated}
          </p>

          <p className="mt-6 text-base leading-relaxed text-[#CBD5E1]">{content.intro}</p>

          <div className="mt-8 space-y-6 border-t border-white/10 pt-8">
            {content.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                  {section.heading}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A8B3C7] sm:text-base">
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#0B1220]/80 p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
              <span className="text-sm text-[#A8B3C7]">
                Questions? Email{' '}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="font-semibold text-[#F8FAFC] hover:text-[#22D3EE]"
                >
                  {COMPANY.email}
                </a>
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/#contact')}
              className="rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] px-5 py-2.5 text-sm font-semibold text-[#0B1220] transition-all hover:brightness-110"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
