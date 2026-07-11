import { motion } from 'framer-motion';
import { Briefcase, Trophy, Award, Users, BadgeCheck, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { timeline } from '../data/portfolioData';

const iconMap = {
  internship: Briefcase,
  hackathon: Trophy,
  achievement: Award,
  leadership: Users,
  certification: BadgeCheck,
  academic: GraduationCap,
};

const labelMap = {
  internship: 'Internship',
  hackathon: 'Hackathon',
  achievement: 'Achievement',
  leadership: 'Leadership',
  certification: 'Certification',
  academic: 'Academic Milestone',
};

const fadeSide = (i) => ({
  hidden: { opacity: 0, x: i % 2 === 0 ? -24 : 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
});

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="IV" eyebrow="Experience & Highlights" heading="Growing Through Every Opportunity." />

        <div className="relative">
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-beige-border md:-translate-x-1/2" />

          <div className="space-y-10">
            {timeline.map((item, i) => {
              const Icon = iconMap[item.type] ?? Award;
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                  variants={fadeSide(i)}
                  className={`relative flex md:items-center gap-6 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-white border border-beige-border shadow-soft flex items-center justify-center z-10">
                    <Icon size={16} className="text-champagne" />
                  </div>

                  <div className="hidden md:block md:w-[calc(50%-2.5rem)]" />

                  <div className="pl-16 md:pl-0 md:w-[calc(50%-2.5rem)]">
                    <div className="bg-white rounded-xl2 border border-beige-border shadow-soft p-6 hover:shadow-lift transition-shadow duration-300">
                      <p className="section-label mb-2">{labelMap[item.type]}</p>
                      {item.entries ? (
  <div className="space-y-5">
    {item.entries.map((entry, index) => (
      <div key={index}>
        <div className="flex items-baseline justify-between gap-3 flex-wrap">
          <h3 className="font-display text-lg text-ink">{entry.title}</h3>
          <span className="text-[12px] text-ink-soft whitespace-nowrap">
            {entry.date}
          </span>
        </div>

        <p className="text-[14px] leading-relaxed text-ink-soft mt-2">
          {entry.description}
        </p>
      </div>
    ))}
  </div>
) : (
  <>
    <div className="flex items-baseline justify-between gap-3 flex-wrap">
      <h3 className="font-display text-lg text-ink">{item.title}</h3>
      <span className="text-[12px] text-ink-soft whitespace-nowrap">
        {item.date}
      </span>
    </div>

    {item.org && (
      <p className="text-[13px] text-champagne font-medium mt-1">
        {item.org}
      </p>
    )}

    <p
      className="text-[14px] leading-relaxed text-ink-soft mt-3"
      style={{ whiteSpace: "pre-line" }}
    >
      {item.description}
    </p>
  </>
)}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
