import { motion } from 'framer-motion';
import { Github, ExternalLink, ImageIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { projects } from '../data/portfolioData';
import { useState, useRef, useEffect } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Projects() {
  const getTechArray = (tech) => {
    if (Array.isArray(tech)) return tech;
    if (typeof tech === 'string') return tech.split(' • ').filter(t => t.trim());
    return [];
  };

  const getImageArray = (image) => {
    if (Array.isArray(image)) {
      return image.filter(img => img && !img.startsWith('[') && img.trim() !== '');
    }
    if (typeof image === 'string' && !image.startsWith('[') && image.trim() !== '') {
      return [image];
    }
    return [];
  };

  const hasValidLink = (link) => {
    return link && !link.startsWith('[') && link.trim() !== '';
  };

  const featuredProjects = projects.slice(0, 2);
  const compactProjects = projects.slice(2);

  const [imageIndices, setImageIndices] = useState({});

  const setCurrentImage = (projectIndex, imageIndex) => {
    setImageIndices(prev => ({ ...prev, [projectIndex]: imageIndex }));
  };

  const nextImage = (projectIndex, imageCount) => {
    setImageIndices(prev => {
      const current = prev[projectIndex] || 0;
      return { ...prev, [projectIndex]: (current + 1) % imageCount };
    });
  };

  const prevImage = (projectIndex, imageCount) => {
    setImageIndices(prev => {
      const current = prev[projectIndex] || 0;
      return { ...prev, [projectIndex]: (current - 1 + imageCount) % imageCount };
    });
  };

  const ProjectCarousel = ({ project, projectIndex, isCompact }) => {
    const images = getImageArray(project.images || project.image);
    const currentIndex = imageIndices[projectIndex] || 0;
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);

    if (images.length === 0) return null;

    const handleTouchStart = (e) => {
      touchStartX.current = e.touches[0].clientX;
    };

    const handleTouchMove = (e) => {
      touchEndX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = () => {
      const diff = touchStartX.current - touchEndX.current;
      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          nextImage(projectIndex, images.length);
        } else {
          prevImage(projectIndex, images.length);
        }
      }
    };

    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) return;
      if (e.deltaX > 50) {
        prevImage(projectIndex, images.length);
      } else if (e.deltaX < -50) {
        nextImage(projectIndex, images.length);
      }
    };

    return (
      <div className="relative aspect-[16/10] bg-beige overflow-hidden">
        <div
          className="w-full h-full flex items-center justify-center"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onWheel={handleWheel}
        >
          <img
            src={images[currentIndex]}
            alt={`${project.title} - Image ${currentIndex + 1}`}
            className="w-full h-full object-contain transition-transform duration-300"
          />
        </div>

        {images.length > 1 && (
          <>
            <button
              onClick={() => prevImage(projectIndex, images.length)}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-ink p-2 rounded-full shadow-md transition-colors opacity-0 group-hover:opacity-100"
              aria-label="Previous image"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => nextImage(projectIndex, images.length)}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-ink p-2 rounded-full shadow-md transition-colors opacity-0 group-hover:opacity-100"
              aria-label="Next image"
            >
              <ChevronRight size={18} />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImage(projectIndex, idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentIndex ? 'bg-ink w-4' : 'bg-white/60 hover:bg-white/80'
                  }`}
                  aria-label={`Go to image ${idx + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <section id="work" className="py-24 md:py-32 bg-beige/60">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHeading index="III" eyebrow="Selected Work" heading="Work That Reflects My Growth." />

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {featuredProjects.map((project, i) => (
            <motion.article
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-xl3 border border-beige-border shadow-soft hover:shadow-lift overflow-hidden transition-shadow duration-300"
            >
              <ProjectCarousel project={project} projectIndex={i} isCompact={false} />

              <div className="p-7">
                <h3 className="font-display text-xl text-ink mb-2">{project.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-ink-soft mb-5">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {getTechArray(project.tech).map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[11.5px] font-medium text-champagne bg-champagne/10 rounded-full px-3 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-5 border-t border-beige-border">
                  {hasValidLink(project.github) && (
                    <a
                      href={project.github}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-ink border border-beige-border rounded-full px-5 py-2.5 hover:border-champagne transition-colors"
                    >
                      <Github size={14} /> GitHub
                    </a>
                  )}
                  {hasValidLink(project.demo) && (
                    <a
                      href={project.demo}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-ivory bg-slate rounded-full px-5 py-2.5 hover:bg-slate-dark transition-colors"
                    >
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {compactProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {compactProjects.map((project, i) => (
              <motion.article
                key={i + 2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-xl border border-beige-border shadow-soft hover:shadow-lift overflow-hidden transition-shadow duration-300"
              >
                <ProjectCarousel project={project} projectIndex={i + 2} isCompact={true} />

                <div className="p-5">
                  <h3 className="font-display text-lg text-ink mb-2">{project.title}</h3>
                  <p className="text-[13px] leading-relaxed text-ink-soft mb-4 line-clamp-3">{project.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {getTechArray(project.tech).map((t, idx) => (
                      <span
                        key={idx}
                      className="text-[10.5px] font-medium text-champagne bg-champagne/10 rounded-full px-2.5 py-0.5"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 pt-4 border-t border-beige-border">
                    {hasValidLink(project.github) && (
                      <a
                        href={project.github}
                        className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink border border-beige-border rounded-full px-4 py-2 hover:border-champagne transition-colors"
                      >
                        <Github size={12} /> GitHub
                      </a>
                    )}
                    {hasValidLink(project.demo) && (
                      <a
                        href={project.demo}
  className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ivory bg-slate rounded-full px-4 py-2 hover:bg-slate-dark transition-colors"
                      >
                        <ExternalLink size={12} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
