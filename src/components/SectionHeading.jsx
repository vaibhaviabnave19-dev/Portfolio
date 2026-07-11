import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Editorial section heading used across the page.
 * `index` is the roman-numeral marker (e.g. "I", "II") that encodes
 * the section's place in the reading order of the page — a real sequence.
 */
export default function SectionHeading({ index, eyebrow, heading, align = 'left' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={fadeUp}
      className={`mb-14 md:mb-20 ${align === 'center' ? 'text-center mx-auto' : ''}`}
    >
      <div className={`flex items-baseline gap-3 mb-4 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="font-display italic text-champagne text-lg">{index}</span>
        <span className="section-label">{eyebrow}</span>
      </div>
      <h2 className="font-display text-[2.25rem] leading-[1.15] md:text-5xl lg:text-[3.25rem] text-ink max-w-3xl">
        {heading}
      </h2>
    </motion.div>
  );
}
