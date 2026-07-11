import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, Sparkles, Code2, Brain, Trophy, Rocket, GraduationCap } from 'lucide-react';
import { hero } from '../data/portfolioData';

const icons = [Brain, Code2, Sparkles, Trophy, Rocket, GraduationCap];

const rotations = [-6, 4, -3, 6, -4, 3];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section id="top" className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-cream-radial pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-[1.05fr_0.95fr] gap-16 lg:gap-10 items-center">
        {/* LEFT */}
        <motion.div initial="hidden" animate="visible" variants={container}>
          <motion.p variants={fadeUp} className="section-label mb-6">
            {hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-display text-[2.75rem] leading-[1.08] sm:text-6xl lg:text-[4rem] text-ink"
          >
            {hero.name}
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-4 font-display italic text-xl md:text-2xl text-champagne">
            {hero.title}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-2.5 mt-7">
            {hero.badges.map((badge) => (
              <span
                key={badge}
                className="text-[12px] font-medium tracking-wide text-ink-soft bg-white border border-beige-border rounded-full px-4 py-1.5 shadow-soft"
              >
                {badge}
              </span>
            ))}
          </motion.div>

          <motion.p variants={fadeUp} className="mt-8 text-[17px] leading-relaxed text-ink-soft max-w-xl">
            {hero.intro}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 mt-10">
            <a
              href={hero.ctaPrimary.href}
className="inline-flex items-center gap-2 rounded-full bg-slate text-ivory text-sm font-medium px-7 py-3.5 hover:bg-slate-dark hover:-translate-y-0.5 transition-all shadow-soft"
            >
              {hero.ctaPrimary.label}
              <ArrowDown size={15} className="rotate-[-45deg]" />
            </a>
            <a
              href={hero.ctaSecondary.href}
              className="inline-flex items-center gap-2 rounded-full border border-beige-border bg-white text-ink text-sm font-medium px-7 py-3.5 hover:border-champagne hover:-translate-y-0.5 transition-all"
            >
              {hero.ctaSecondary.label}
              <Download size={15} />
            </a>
            <a
              href={hero.ctaTertiary.href}
className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-champagne transition-colors px-2 py-3.5"
            >
              {hero.ctaTertiary.label}
              <Mail size={15} />
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="grid grid-cols-3 gap-6 mt-14 max-w-md">
            {hero.stats.map((stat, i) => (
              <div key={i} className={`${i !== 0 ? 'pl-6 border-l border-beige-border' : ''}`}>
                <p className="font-display text-3xl text-ink">{stat.value}</p>
                <p className="text-[12px] text-ink-soft mt-1 leading-snug">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT — floating editorial cards */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="relative h-[440px] sm:h-[520px] lg:h-[560px]"
        >
          {hero.floatingCards.map((card, i) => {
            const Icon = icons[i % icons.length];
            const positions = [
              'top-0 left-2 sm:left-8',
              'top-6 right-0 sm:right-4',
              'top-[190px] left-0 sm:left-0',
              'top-[210px] right-2 sm:right-10',
              'bottom-16 left-10 sm:left-16',
              'bottom-0 right-6 sm:right-2',
            ];
            return (
              <motion.div
                key={card.title}
                variants={fadeUp}
                whileHover={{ y: -8, rotate: 0 }}
                style={{ rotate: `${rotations[i % rotations.length]}deg` }}
                className={`absolute ${positions[i]} w-[190px] sm:w-[210px] bg-white rounded-xl2 border border-beige-border shadow-card p-5 transition-transform duration-300`}
              >
                <div className="w-9 h-9 rounded-full bg-beige flex items-center justify-center mb-3">
                  <Icon size={16} className="text-champagne" />
                </div>
                <p className="font-display text-[15px] text-ink leading-snug">{card.title}</p>
                <p className="text-[11.5px] text-ink-soft mt-1.5 leading-snug">{card.caption}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="relative max-w-7xl mx-auto px-6 md:px-10 mt-20 font-display italic text-2xl md:text-3xl text-ink/80"
      >
        “{hero.quote}”
      </motion.p>
    </section>
  );
}
