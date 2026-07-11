import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { journey } from '../data/portfolioData';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Journey() {
  return (
    <section id="journey" className="py-24 md:py-32 bg-beige/60">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="I" eyebrow={journey.eyebrow} heading={journey.heading} />

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-14 lg:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            className="space-y-6"
          >
            {journey.paragraphs.map((p, i) => (
              <p key={i} className="text-[17px] leading-[1.9] text-ink-soft max-w-2xl">
                {p}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeUp}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl2 border border-beige-border shadow-soft p-7">
              <p className="section-label mb-2">{journey.sideNote.label}</p>
              <p className="text-[15px] leading-relaxed text-ink">{journey.sideNote.text}</p>
            </div>

            <div className="bg-white rounded-xl2 border border-beige-border shadow-soft p-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-beige flex items-center justify-center">
                  <GraduationCap size={17} className="text-champagne" />
                </div>
                <p className="section-label">Education</p>
              </div>
              <p className="font-display text-lg text-ink">{journey.education.university}</p>
              <p className="text-sm text-ink-soft mt-1">{journey.education.degree}</p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-beige-border">
                <span className="text-xs text-ink-soft">{journey.education.duration}</span>
                <span className="text-xs font-medium text-champagne">CGPA {journey.education.cgpa}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
