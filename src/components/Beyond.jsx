import { motion } from 'framer-motion';
import { Heart, Compass, BookOpen, Palette, Users2, Star } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { beyond } from '../data/portfolioData';

const icons = [Heart, Compass, BookOpen, Palette, Users2, Star];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Beyond() {
  return (
    <section id="beyond" className="py-24 md:py-32 bg-beige/60">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="V" eyebrow="Beyond the Screen" heading="More Than Just Code." />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {beyond.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="bg-white rounded-xl2 border border-beige-border shadow-soft hover:shadow-lift p-7 transition-shadow duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-beige flex items-center justify-center mb-4">
                  <Icon size={16} className="text-champagne" />
                </div>
                <p className="font-display text-lg text-ink mb-2">{item.title}</p>
                <p className="text-[14px] leading-relaxed text-ink-soft">{item.text}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
