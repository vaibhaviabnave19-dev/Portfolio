import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, MapPin, Send, Check } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { contact } from '../data/portfolioData';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const details = [
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: Phone, label: 'Phone', value: contact.phone, href: `tel:${contact.phone}` },
  { icon: Linkedin, label: 'LinkedIn', value: contact.linkedin, href: contact.linkedin },
  { icon: Github, label: 'GitHub', value: contact.github, href: contact.github },
  { icon: MapPin, label: 'Location', value: contact.location, href: undefined },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Wire this up to your form handler of choice (e.g. Formspree, EmailJS, a backend endpoint).
    setSubmitted(true);
  };

  return (
    <section id="connect" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="VI" eyebrow={contact.eyebrow} heading={contact.heading} />
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          variants={fadeUp}
          className="text-[17px] text-ink-soft max-w-xl -mt-10 mb-16"
        >
          {contact.subheading}
        </motion.p>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="space-y-3"
          >
            {details.map((d) => (
              <a
                key={d.label}
                href={d.href}
className="flex items-center gap-4 bg-white rounded-xl2 border border-beige-border shadow-soft p-5 hover:border-champagne hover:-translate-y-0.5 transition-all"
              >
                <div className="w-11 h-11 rounded-full bg-beige flex items-center justify-center shrink-0">
                  <d.icon size={17} className="text-champagne" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-widest2 text-ink-soft">{d.label}</p>
                  <p className="text-sm text-ink truncate">{d.value}</p>
                </div>
              </a>
            ))}
          </motion.div>

          <motion.form
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            onSubmit={handleSubmit}
            className="bg-white rounded-xl3 border border-beige-border shadow-soft p-8 md:p-10"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="text-[12px] font-medium text-ink-soft">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Your name"
className="mt-2 w-full rounded-xl border border-beige-border bg-beige/40 px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-champagne focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-[12px] font-medium text-ink-soft">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@example.com"
className="mt-2 w-full rounded-xl border border-beige-border bg-beige/40 px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-champagne focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="subject" className="text-[12px] font-medium text-ink-soft">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                placeholder="What's this about?"
                className="mt-2 w-full rounded-xl border border-beige-border bg-beige/40 px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-champagne focus:bg-white transition-colors"
              />
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="text-[12px] font-medium text-ink-soft">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                placeholder="Tell me a little about the opportunity or idea..."
                className="mt-2 w-full rounded-xl border border-beige-border bg-beige/40 px-4 py-3 text-sm text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-champagne focus:bg-white transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate text-ivory text-sm font-medium px-7 py-3.5 hover:bg-slate-dark transition-colors shadow-soft disabled:opacity-70"
              disabled={submitted}
            >
              {submitted ? (
                <>
                  <Check size={15} /> Message sent
                </>
              ) : (
                <>
                  Send Message <Send size={15} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
