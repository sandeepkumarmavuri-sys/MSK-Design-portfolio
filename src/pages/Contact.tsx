import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Send } from 'lucide-react';
import { FAQS, SITE } from '../data/portfolio';
import { Eyebrow, Reveal, Sprinkles } from '../components/MotionPrimitives';

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export default function Contact() {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const copyMsgTimerRef = useRef<number | null>(null);
  const [lastSent, setLastSent] = useState<{
    subject: string;
    body: string;
    mailto: string;
  } | null>(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    inquiryType: 'Full-time role',
    message: '',
  });

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (copyMsgTimerRef.current !== null) window.clearTimeout(copyMsgTimerRef.current);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeHeaderValue(form.name);
    const cleanEmail = sanitizeHeaderValue(form.email);
    const cleanCompany = sanitizeHeaderValue(form.company);
    const cleanTopic = sanitizeHeaderValue(form.inquiryType);
    const cleanMessage = form.message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) return;

    const subject = `New Portfolio Inquiry — ${cleanTopic} from ${cleanName}`;
    const body = [
      `Your name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Company: ${cleanCompany || 'Not provided'}`,
      `Topic: ${cleanTopic}`,
      '',
      'Message:',
      cleanMessage,
    ].join('\n');
    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setLastSent({ subject, body, mailto });
    setSubmitted(true);

    // Open the user's default mail client with the exact structured message pre-filled
    window.location.href = mailto;

    setForm({
      name: '',
      email: '',
      company: '',
      inquiryType: 'Full-time role',
      message: '',
    });
  };

  const copyStructuredMessage = () => {
    if (!lastSent || !navigator.clipboard?.writeText) return;
    navigator.clipboard
      .writeText(`Subject: ${lastSent.subject}\n\n${lastSent.body}`)
      .then(() => {
        setCopiedMsg(true);
        if (copyMsgTimerRef.current !== null) window.clearTimeout(copyMsgTimerRef.current);
        copyMsgTimerRef.current = window.setTimeout(() => {
          setCopiedMsg(false);
          copyMsgTimerRef.current = null;
        }, 2000);
      })
      .catch(() => {});
  };

  const copyEmail = () => {
    if (!navigator.clipboard?.writeText) return;
    navigator.clipboard
      .writeText(SITE.email)
      .then(() => {
        setCopied(true);
        if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => {
          setCopied(false);
          copyTimerRef.current = null;
        }, 2000);
      })
      .catch(() => {});
  };

  return (
    <div>
      <section data-cursor-theme="orange" className="w-full overflow-x-clip bg-[#FF5C00] px-5 pt-28 pb-16 text-[#141413] sm:px-6 md:px-10 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-[1280px]">
          <Eyebrow onOrange>Contact</Eyebrow>
          <Reveal className="mt-4">
            <h1 className="font-display text-5xl sm:text-7xl md:text-8xl">Let&apos;s talk</h1>
          </Reveal>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#141413]/85 md:text-lg">
            Share a note about your product, role, or workflow problem. I reply within two working
            days.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={copyEmail}
              className="cursor-pointer rounded-full bg-[#FAF9F6] px-5 py-2.5 text-sm font-medium text-[#111110] transition-colors hover:bg-[#141413] hover:text-white"
            >
              {copied ? 'Email copied' : SITE.email}
            </button>
          </div>
        </div>
      </section>

      <section className="w-full overflow-x-clip bg-[#FAF9F6] px-5 py-16 transition-colors dark:bg-[#0F0F0E] sm:px-6 sm:py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Start a conversation</Eyebrow>
            <h2 className="font-display mt-3 text-4xl text-[#111110] dark:text-[#F5F4F0] sm:text-5xl">
              Tell me what you&apos;re building
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4A4945] dark:text-[#B8B6AF] md:text-base">
              Open to full-time roles, AI workflow redesigns, and Framer builds.
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl border border-emerald-600/25 bg-white p-10 text-center dark:border-emerald-400/30 dark:bg-[#1C1C1A]">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-4 text-3xl text-[#111110] dark:text-[#F5F4F0]">
                  Ready to send
                </h3>
                <p className="mt-2 text-sm text-[#4A4945] dark:text-[#B8B6AF]">
                  Your email app should open with this structured message addressed to{' '}
                  <span className="font-medium text-[#111110] dark:text-[#F5F4F0]">
                    {SITE.email}
                  </span>
                  . Just hit send there—or copy it below.
                </p>

                {lastSent && (
                  <pre className="mt-5 whitespace-pre-wrap rounded-xl border border-[#111110]/10 bg-[#FAF9F6] p-4 text-left font-mono text-xs leading-relaxed text-[#4A4945] dark:border-white/10 dark:bg-[#141413] dark:text-[#B8B6AF]">
                    {`To: ${SITE.email}\nSubject: ${lastSent.subject}\n\n${lastSent.body}`}
                  </pre>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {lastSent && (
                    <a
                      href={lastSent.mailto}
                      className="cursor-pointer rounded-full bg-[#FF5C00] px-5 py-2.5 text-sm font-medium text-[#141413] transition-opacity hover:opacity-90"
                    >
                      Open email app
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={copyStructuredMessage}
                    className="cursor-pointer rounded-full border border-[#111110]/15 px-5 py-2.5 text-sm font-medium text-[#111110] transition-colors hover:border-[#FF5C00] dark:border-white/20 dark:text-[#F5F4F0]"
                  >
                    {copiedMsg ? 'Message copied' : 'Copy message'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="cursor-pointer rounded-full bg-[#111110] px-5 py-2.5 text-sm font-medium text-white dark:bg-[#F5F4F0] dark:text-[#111110]"
                  >
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-[#4A4945] dark:text-[#B8B6AF]"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Rohan Verma"
                      className="w-full rounded-xl border border-[#111110]/15 bg-white px-4 py-3 text-sm text-[#111110] outline-none transition-colors placeholder:text-[#6E6C66] focus:border-[#FF5C00] dark:border-white/15 dark:bg-[#1C1C1A] dark:text-[#F5F4F0] dark:placeholder:text-[#8C8A82]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-[#4A4945] dark:text-[#B8B6AF]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="rohan@company.com"
                      className="w-full rounded-xl border border-[#111110]/15 bg-white px-4 py-3 text-sm text-[#111110] outline-none transition-colors placeholder:text-[#6E6C66] focus:border-[#FF5C00] dark:border-white/15 dark:bg-[#1C1C1A] dark:text-[#F5F4F0] dark:placeholder:text-[#8C8A82]"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="mb-1.5 block text-xs font-medium text-[#4A4945] dark:text-[#B8B6AF]"
                    >
                      Company
                    </label>
                    <input
                      id="contact-company"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Company name"
                      className="w-full rounded-xl border border-[#111110]/15 bg-white px-4 py-3 text-sm text-[#111110] outline-none transition-colors placeholder:text-[#6E6C66] focus:border-[#FF5C00] dark:border-white/15 dark:bg-[#1C1C1A] dark:text-[#F5F4F0] dark:placeholder:text-[#8C8A82]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="mb-1.5 block text-xs font-medium text-[#4A4945] dark:text-[#B8B6AF]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={form.inquiryType}
                      onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                      className="w-full rounded-xl border border-[#111110]/15 bg-white px-4 py-3 text-sm text-[#111110] outline-none transition-colors focus:border-[#FF5C00] dark:border-white/15 dark:bg-[#1C1C1A] dark:text-[#F5F4F0]"
                    >
                      <option>Full-time role</option>
                      <option>Freelance UX/UI project</option>
                      <option>Framer website build</option>
                      <option>Just saying hello</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[#4A4945] dark:text-[#B8B6AF]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share a quick note about the role, project, or timeline"
                    className="w-full rounded-xl border border-[#111110]/15 bg-white px-4 py-3 text-sm text-[#111110] outline-none transition-colors placeholder:text-[#6E6C66] focus:border-[#FF5C00] dark:border-white/15 dark:bg-[#1C1C1A] dark:text-[#F5F4F0] dark:placeholder:text-[#8C8A82]"
                  />
                </div>

                <span className="btn-sprinkle-wrap">
                  <Sprinkles />
                  <button
                    type="submit"
                    className="btn-water inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#111110] px-6 py-3.5 text-sm font-medium text-white transition-colors dark:bg-[#F5F4F0] dark:text-[#111110]"
                  >
                    <span className="relative z-10">Send message</span>
                    <Send className="relative z-10 h-4 w-4" strokeWidth={1.6} />
                  </button>
                </span>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="w-full overflow-x-clip border-t border-[#111110]/10 bg-[#F2F0EC] px-5 py-16 transition-colors dark:border-white/10 dark:bg-[#1A1A18] sm:px-6 sm:py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-[920px]">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="font-display mt-3 text-4xl text-[#111110] dark:text-[#F5F4F0] sm:text-5xl">
            Asked before
          </h2>

          <div className="mt-10 divide-y divide-[#111110]/10 border-t border-[#111110]/10 dark:divide-white/10 dark:border-white/10">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base font-medium text-[#111110] dark:text-[#F5F4F0] md:text-lg">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#FF5C00] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${idx}`}
                        role="region"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.22 }}
                      >
                        <p className="pt-3 text-sm leading-relaxed text-[#4A4945] dark:text-[#B8B6AF] md:text-base">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
