import { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { COMPANY } from '../data/siteContent';
import RevealOnScroll from './RevealOnScroll';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [preparedMailto, setPreparedMailto] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (formData.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please enter a subject.';
    } else if (formData.subject.trim().length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Please enter a message describing your inquiry.';
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setPreparedMailto('');
      return;
    }

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim();
    const cleanSubject = formData.subject.trim();
    const cleanMessage = formData.message.trim();

    const bodyLines = [
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Subject: ${cleanSubject}`,
      '',
      'Message:',
      cleanMessage,
    ].join('\n');

    const mailtoUrl = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      `[Website Inquiry] ${cleanSubject}`
    )}&body=${encodeURIComponent(bodyLines)}`;

    setPreparedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains available
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-white/5 bg-[#111C30]/40 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Info Column */}
          <RevealOnScroll className="lg:col-span-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
              Contact Us
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Let&apos;s Start a Conversation
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A8B3C7]">
              Ready to discuss a new website, custom software, or digital solution? Fill out the
              form to prepare an email directly to our team.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#0B1220]/85 p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#22D3EE] border border-[#3B82F6]/25">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A8B3C7]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="mt-1 block truncate font-display text-base font-bold text-[#F8FAFC] transition-colors hover:text-[#22D3EE]"
                  >
                    {COMPANY.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#111C30] px-3 py-1.5 text-xs font-medium text-[#A8B3C7] transition-colors hover:border-[#3B82F6]/50 hover:text-[#F8FAFC]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy email address
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#A8B3C7]">
              Note: This is a static website. Submitting the form opens your default email client
              with your message pre-filled—nothing is stored or transmitted by a server.
            </p>
          </RevealOnScroll>

          {/* Right Form Column */}
          <RevealOnScroll delay={100} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/10 bg-[#0B1220]/90 p-6 shadow-card sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#F8FAFC]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`mt-2 w-full rounded-xl border bg-[#111C30]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A8B3C7]/60 transition-colors focus:outline-none focus:ring-2 ${
                      errors.name
                        ? 'border-rose-500/70 focus:ring-rose-500/40'
                        : 'border-white/10 focus:border-[#3B82F6] focus:ring-[#3B82F6]/30'
                    }`}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#F8FAFC]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`mt-2 w-full rounded-xl border bg-[#111C30]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A8B3C7]/60 transition-colors focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-rose-500/70 focus:ring-rose-500/40'
                        : 'border-white/10 focus:border-[#3B82F6] focus:ring-[#3B82F6]/30'
                    }`}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#F8FAFC]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Website project, software inquiry, or consulting"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`mt-2 w-full rounded-xl border bg-[#111C30]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A8B3C7]/60 transition-colors focus:outline-none focus:ring-2 ${
                    errors.subject
                      ? 'border-rose-500/70 focus:ring-rose-500/40'
                      : 'border-white/10 focus:border-[#3B82F6] focus:ring-[#3B82F6]/30'
                  }`}
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#F8FAFC]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your idea, goals, and timeline..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`mt-2 w-full resize-y rounded-xl border bg-[#111C30]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A8B3C7]/60 transition-colors focus:outline-none focus:ring-2 ${
                    errors.message
                      ? 'border-rose-500/70 focus:ring-rose-500/40'
                      : 'border-white/10 focus:border-[#3B82F6] focus:ring-[#3B82F6]/30'
                  }`}
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] px-7 py-3.5 text-base font-semibold text-[#0B1220] shadow-glow transition-all duration-200 hover:brightness-110 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Prepare Email
                </button>
              </div>

              {/* Confirmation Banner */}
              {preparedMailto && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-2xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 p-4 text-sm text-[#F8FAFC]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5">
                      <p className="font-semibold text-[#F8FAFC]">
                        Your email has been prepared for {COMPANY.email}.
                      </p>
                      <p className="text-xs leading-relaxed text-[#A8B3C7]">
                        Please complete and send the prepared email through your own email
                        application. Nothing has been stored or sent to a server. If your email app
                        did not open automatically,{' '}
                        <a
                          href={preparedMailto}
                          className="font-semibold text-[#22D3EE] underline underline-offset-2 hover:text-[#67E8F9]"
                        >
                          click here to open your email client
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
