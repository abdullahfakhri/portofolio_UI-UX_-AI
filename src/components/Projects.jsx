import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { Link as RouterLink } from 'react-router-dom';
import { projects } from '../data/portfolioData';
import { img } from '../lib/images';
import Lottie from './Lottie';
import ProjectShowcase from './ProjectShowcase';

function ProjectCard({ project, index }) {
  const num = String(index + 1).padStart(2, '0');

  // Special "Coming Soon" card — shows a Lottie animation instead of a project.
  if (project.comingSoon) {
    return (
      <div className="surface-card p-5 sm:p-7 group h-full flex flex-col">
        <div className="relative z-10 flex items-center justify-between mb-6">
          <span className="font-display font-semibold leading-none text-ink" style={{ fontSize: 'clamp(2rem, 8vw, 2.5rem)' }}>
            {num}
          </span>
          <span className="font-sans text-gray-700 text-sm sm:text-base">{project.category}</span>
        </div>
        <h3 className="relative z-10 font-display font-semibold text-xl mb-4 text-ink">{project.title}</h3>
        <div className="relative z-10 mb-6">
          <p className="text-gray-600 text-sm leading-relaxed">{project.techstack}</p>
        </div>
        <div className="relative z-10 rounded-2xl overflow-hidden aspect-[4/3] mt-auto grid place-items-center bg-surface">
          <Lottie src={project.lottie} style={{ width: '80%', height: '80%' }} />
        </div>
      </div>
    );
  }

  return (
    <div className="surface-card p-5 sm:p-7 group h-full flex flex-col">
      {/* Accent glow blob inside the card (reference projects__card .blob) */}
      {!project.image && (
        <div className="blob" style={{ right: '-7rem', bottom: '-6rem', width: '260px', height: '260px' }} />
      )}

      {/* Top row: number + category label */}
      <div className="relative z-10 flex items-center justify-between mb-6">
        <span
          className="font-display font-semibold leading-none text-ink"
          style={{ fontSize: 'clamp(2rem, 8vw, 2.5rem)' }}
        >
          {num}
        </span>
        {/* "As a" prefix: 1.25x the role size, baseline-aligned, one line */}
        <span className="font-sans text-gray-700 text-sm sm:text-base flex items-baseline gap-1.5 whitespace-nowrap">
          <span className="font-semibold leading-none text-accent" style={{ fontSize: '1.25em' }}>
            As a
          </span>
          <span>{project.discipline}</span>
        </span>
      </div>

      {/* Title */}
      <h3 className="relative z-10 font-display font-semibold text-xl mb-4 text-ink group-hover:text-accent transition-colors">
        {project.title}
      </h3>

      {/* Techstack */}
      <div className="relative z-10 mb-6">
        <p className="text-gray-600 font-sans text-xs mb-1.5">Techstack used</p>
        <p className="text-gray-600 text-sm leading-relaxed">{project.techstack}</p>
      </div>

      {/* Image / preview area */}
      <div
        className="relative z-10 rounded-2xl overflow-hidden aspect-[4/3] mt-auto"
        style={{
          background: `linear-gradient(135deg, ${project.color}33 0%, #f3f3f4 60%)`,
        }}
      >
        {/* Circular hover arrow (reference projects__button) */}
        <RouterLink
          to={`/projects/${project.slug || project.id}`}
          aria-label={`View ${project.title}`}
          className="absolute top-3 right-3 z-20 grid place-items-center w-12 h-12 rounded-full bg-ink border-[3px] border-ink text-white text-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-accent hover:border-accent"
        >
          <FiArrowUpRight />
        </RouterLink>
        {project.image ? (
          <img {...img(project.image, 'card')} alt={project.title} className="w-full h-full object-cover" loading="lazy" decoding="async" />
        ) : (
          <>
            <div
              className="absolute inset-0 opacity-30"
              style={{ background: `radial-gradient(circle at 30% 40%, ${project.color}66, transparent 60%)` }}
            />
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'linear-gradient(rgba(13,12,34,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(13,12,34,0.06) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-7xl font-display font-semibold opacity-20 select-none" style={{ color: project.color }}>
                {num}
              </span>
            </div>
          </>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  );
}

// Filter options are derived from each project's `discipline` (the role the
// project showcases), so a new discipline in the data adds a button on its own.
const ALL = 'All';

// Newest upload first: a new project gets the next `id`, so it lands on the
// far left of the row. The "Coming Soon" card always stays at the end.
const orderedProjects = [
  ...projects.filter((p) => !p.comingSoon).sort((a, b) => b.id - a.id),
  ...projects.filter((p) => p.comingSoon),
];

const featuredProjects = projects.filter((p) => p.showcase?.length);

const categories = [
  ALL,
  ...new Set(projects.filter((p) => !p.comingSoon).map((p) => p.discipline)),
];

export default function Projects() {
  const ref = useRef(null);
  const scrollRef = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState(ALL);

  // The "Coming Soon" card only appears in the unfiltered view.
  const visibleProjects =
    activeCategory === ALL
      ? orderedProjects
      : orderedProjects.filter((p) => !p.comingSoon && p.discipline === activeCategory);

  const selectCategory = (cat) => {
    if (cat === activeCategory) return;
    setActiveCategory(cat);
    setActiveIndex(0);
    scrollRef.current?.scrollTo({ left: 0, behavior: 'auto' });
  };

  // Card pitch = card width + the flex gap, measured from the DOM so it stays
  // correct across the responsive card width / gap changes.
  const cardPitch = () => {
    const el = scrollRef.current;
    const first = el?.children[0];
    if (!first) return 400;
    const second = el.children[1];
    return second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
  };

  // Track active card based on scroll position
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onScroll = () => {
      const idx = Math.round(el.scrollLeft / cardPitch());
      setActiveIndex(Math.min(idx, visibleProjects.length - 1));
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [visibleProjects.length]);

  const scrollToIndex = (idx) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: cardPitch() * idx, behavior: 'smooth' });
  };

  // Auto-scroll every 10 seconds
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const el = scrollRef.current;
      if (!el || !el.children.length) return;

      const cardWidth = cardPitch();
      const maxScroll = el.scrollWidth - el.clientWidth;

      // If near the end, reset to start; else advance
      if (el.scrollLeft >= maxScroll - 10) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: cardWidth, behavior: 'smooth' });
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section id="projects" className="relative bg-white py-16 sm:py-24 overflow-hidden">
      {/* Decorative blue glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[400px] pointer-events-none opacity-50"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(139,115,230,0.18) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16 relative px-5 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-semibold leading-tight" style={{ fontSize: 'clamp(1.75rem, 7vw, 3.5rem)' }}>
              I make Incredible
              <br />
              <span className="gradient-text">Projects</span>
            </h2>
          </motion.div>

          {/* Featured showcase: projects with a `showcase` media list */}
          {featuredProjects.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-8 sm:mt-12 mb-10 sm:mb-14"
            >
              <ProjectShowcase project={p} />
            </motion.div>
          ))}

          {/* Category filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            role="group"
            aria-label="Filter projects by type"
            className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => selectCategory(cat)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-sm font-sans font-semibold border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                    active
                      ? 'bg-accent border-accent text-white shadow-lg shadow-accent/30'
                      : 'bg-white border-ink/15 text-ink hover:border-accent/50 hover:text-accent'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.3, type: 'spring' }}
            className="absolute top-2 right-[20%] w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-dark shadow-lg shadow-accent/40 hidden md:block"
          />
        </div>

        {/* Horizontal scroll row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          ref={scrollRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setTimeout(() => setIsPaused(false), 3000)}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-6 px-5 sm:px-10 hide-scrollbar"
          style={{ scrollBehavior: 'smooth' }}
        >
          {visibleProjects.map((p, i) => (
            <motion.div
              key={`${activeCategory}-${p.id}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08 * i }}
              whileHover={{ y: -8 }}
              className="flex-shrink-0 w-[min(84vw,380px)] snap-start"
            >
              <ProjectCard project={p} index={i} />
            </motion.div>
          ))}
          {/* Spacer for trailing gap */}
          <div className="flex-shrink-0 w-1 sm:w-10" />
        </motion.div>

        {/* Dot indicators */}
        <div className={`flex items-center justify-center gap-2.5 mt-8 ${visibleProjects.length <= 1 ? 'invisible' : ''}`}>
          {visibleProjects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToIndex(idx)}
              aria-label={`Go to project ${idx + 1}`}
              className="group p-1.5"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? 'w-8 h-2 bg-accent'
                    : 'w-2 h-2 bg-ink/20 group-hover:bg-ink/40'
                }`}
              />
            </button>
          ))}
        </div>

        {/* View all → dedicated projects page */}
        <div className="flex justify-center mt-10">
          <RouterLink to="/projects" className="btn group/all">
            View all projects
            <FiArrowUpRight className="transition-transform group-hover/all:translate-x-1 group-hover/all:-translate-y-1" />
          </RouterLink>
        </div>
      </div>
    </section>
  );
}
