import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiArrowLeft } from 'react-icons/fi';
import { Link as RouterLink } from 'react-router-dom';
import { projects } from '../data/portfolioData';
import { img } from '../lib/images';
import Lottie from '../components/Lottie';

const INITIAL_COUNT = 4;

// Page order: Velora first, then the rest in their data order.
const FIRST_SLUG = 'velora';
const orderedProjects = [
  ...projects.filter((p) => p.slug === FIRST_SLUG),
  ...projects.filter((p) => p.slug !== FIRST_SLUG),
];

// Category filter, same options and order as the homepage: built from each
// project's `discipline`, so a new discipline in the data adds a button.
const ALL = 'All';
const categories = [
  ALL,
  ...new Set(projects.filter((p) => !p.comingSoon).map((p) => p.discipline)),
];

function ProjectRow({ project, index }) {
  // Number follows the position on this page (01, 02, …), like the homepage cards.
  const num = String(index + 1).padStart(2, '0');
  const reversed = index % 2 === 1;

  // Special "Coming Soon" row — Lottie animation + a stay-tuned message.
  if (project.comingSoon) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-2 gap-8 md:gap-16 items-center py-10 sm:py-14 border-b border-ink/10 last:border-0"
      >
        <div
          className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden border border-ink/10 grid place-items-center"
          style={{ background: `linear-gradient(135deg, ${project.color}33 0%, #f3f3f4 65%)` }}
        >
          <Lottie src={project.lottie} style={{ width: '78%', height: '78%' }} />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-display font-semibold leading-none gradient-text" style={{ fontSize: 'clamp(2.25rem, 9vw, 3rem)' }}>
              {num}
            </span>
            <span className="h-px flex-1 bg-ink/10" />
            <span className="font-sans text-gray-600 text-xs sm:text-sm tracking-wide uppercase">{project.category}</span>
          </div>
          <h3 className="font-display font-semibold text-ink leading-tight mb-4" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.5rem)' }}>
            {project.title}
          </h3>
          <p className="text-gray-600 leading-relaxed mb-8 max-w-xl">{project.description}</p>
          <span className="skill-pill self-start opacity-70">Stay tuned ✨</span>
        </div>
      </motion.article>
    );
  }

  // techstack -> array of pills
  const tags = project.techstack.split(',').map((t) => t.trim());

  const Visual = (
    <div
      className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden border border-ink/10"
      style={{ background: `linear-gradient(135deg, ${project.color}33 0%, #f3f3f4 65%)` }}
    >
      {project.image ? (
        <img {...img(project.image, 'card')} alt={project.title} className="w-full h-full object-cover" loading="lazy" decoding="async" />
      ) : (
        <>
          {/* soft accent blob */}
          <div
            className="blob"
            style={{ right: '-5rem', bottom: '-5rem', width: '220px', height: '220px' }}
          />
          <div
            className="absolute inset-0 opacity-30"
            style={{ background: `radial-gradient(circle at 30% 35%, ${project.color}66, transparent 60%)` }}
          />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(rgba(13,12,34,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(13,12,34,0.06) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-8xl font-display font-semibold opacity-20 select-none" style={{ color: project.color }}>
              {num}
            </span>
          </div>
        </>
      )}
    </div>
  );

  const Content = (
    <div className="flex flex-col">
      <div className="flex items-center gap-4 mb-4">
        <span className="font-display font-semibold leading-none gradient-text" style={{ fontSize: 'clamp(2.25rem, 9vw, 3rem)' }}>
          {num}
        </span>
        <span className="h-px flex-1 bg-ink/10" />
        <span className="font-sans text-gray-600 text-xs sm:text-sm tracking-wide uppercase">
          {project.category} · {project.year}
        </span>
      </div>

      <h3 className="font-display font-semibold text-ink leading-tight mb-4" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.5rem)' }}>
        {project.title}
      </h3>

      <p className="text-gray-600 leading-relaxed mb-6 max-w-xl">{project.description}</p>

      <div className="flex flex-wrap gap-2 mb-8">
        {tags.map((tag) => (
          <span key={tag} className="skill-pill">
            {tag}
          </span>
        ))}
      </div>

      <RouterLink
        to={`/projects/${project.slug || project.id}`}
        className="btn-ghost group/cta self-start"
      >
        Explore Project
        <FiArrowUpRight className="transition-transform group-hover/cta:translate-x-1 group-hover/cta:-translate-y-1" />
      </RouterLink>
    </div>
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6 }}
      className="grid md:grid-cols-2 gap-8 md:gap-16 items-center py-10 sm:py-14 border-b border-ink/10 last:border-0"
    >
      <div className={reversed ? 'md:order-2' : ''}>{Visual}</div>
      <div className={reversed ? 'md:order-1' : ''}>{Content}</div>
    </motion.article>
  );
}

export default function ProjectsPage() {
  const [count, setCount] = useState(INITIAL_COUNT);
  const [activeCategory, setActiveCategory] = useState(ALL);

  // The "Coming Soon" row only appears in the unfiltered view (as on the homepage).
  const filtered =
    activeCategory === ALL
      ? orderedProjects
      : orderedProjects.filter((p) => !p.comingSoon && p.discipline === activeCategory);
  const visible = filtered.slice(0, count);
  const hasMore = count < filtered.length;

  const selectCategory = (cat) => {
    if (cat === activeCategory) return;
    setActiveCategory(cat);
    setCount(INITIAL_COUNT);
  };

  return (
    <main className="relative bg-white overflow-hidden">
      {/* Top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[700px] h-[460px] pointer-events-none opacity-60"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(139,115,230,0.20) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-28 sm:pt-36 pb-16 sm:pb-24">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <RouterLink
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-accent transition-colors text-sm font-sans"
          >
            <FiArrowLeft />
            Back to home
          </RouterLink>
        </motion.div>

        {/* Header */}
        <header className="relative mt-10 mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-semibold leading-[1.05]"
            style={{ fontSize: 'clamp(2rem, 8vw, 4.5rem)' }}
          >
            Work that moves
            <br />
            ideas <span className="gradient-text">forward</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-600 text-base sm:text-lg mt-5 sm:mt-6 max-w-2xl"
          >
            A selection of projects where thoughtful design meets clean, performant
            code, from design systems and research to shipped web and mobile products.
          </motion.p>
        </header>

        {/* Category filter (same buttons as the homepage) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          role="group"
          aria-label="Filter projects by type"
          className="flex flex-wrap items-center gap-2 sm:gap-3"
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

        {/* Project list */}
        <div className="mt-6">
          {visible.map((p, i) => (
            <ProjectRow key={`${activeCategory}-${p.id}`} project={p} index={i} />
          ))}
        </div>

        {/* Load more */}
        {hasMore && (
          <div className="flex justify-center mt-14">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setCount(filtered.length)}
              className="btn"
            >
              Load More
            </motion.button>
          </div>
        )}
      </div>
    </main>
  );
}
