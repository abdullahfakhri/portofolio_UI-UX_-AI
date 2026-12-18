import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiPlay } from 'react-icons/fi';
import { Link as RouterLink } from 'react-router-dom';

// Featured project card: a large media stage with the project info beside it,
// and a dark media strip underneath (counter + caption, thumbnails of the UI
// screens and the motion video, and a link to the full project story).
// Media comes from `project.showcase` in portfolioData.js.
export default function ProjectShowcase({ project }) {
  const media = project.showcase;
  const [active, setActive] = useState(0);
  const videoRef = useRef(null);
  const stripRef = useRef(null);
  const playOnShow = useRef(false);
  const reduceMotion = useReducedMotion();

  const item = media[active];
  const total = media.length;
  const videoIndex = media.findIndex((m) => m.type === 'video');
  const video = videoIndex >= 0 ? media[videoIndex] : null;

  const go = (idx, { play = false } = {}) => {
    playOnShow.current = play;
    setActive((idx + total) % total);
  };
  // Prev / next: step from the latest index, so quick repeated clicks add up.
  const step = (delta) => {
    playOnShow.current = false;
    setActive((cur) => (cur + delta + total) % total);
  };

  // Start the video only when the visitor picked it (a click counts as the
  // user gesture browsers require for sound); never autoplay on page load.
  useEffect(() => {
    if (item.type !== 'video' || !playOnShow.current) return;
    playOnShow.current = false;
    videoRef.current?.play().catch(() => {});
  }, [active, item.type]);

  // Keep the active thumbnail visible inside the strip without moving the page.
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[active];
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft - strip.offsetLeft;
    const right = left + thumb.offsetWidth;
    if (left < strip.scrollLeft) strip.scrollTo({ left, behavior: reduceMotion ? 'auto' : 'smooth' });
    else if (right > strip.scrollLeft + strip.clientWidth)
      strip.scrollTo({ left: right - strip.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [active, reduceMotion]);

  return (
    <article
      aria-label={`${project.title} showcase`}
      className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden bg-ink text-white text-left"
    >
      {/* Stage + info */}
      <div
        className="grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
        style={{ background: 'linear-gradient(140deg, #1f5fe0 0%, #0c2f7a 52%, #081c4a 100%)' }}
      >
        {/* Media stage */}
        <div className="relative p-4 sm:p-8 lg:p-10 lg:pr-4">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-black/20 shadow-2xl shadow-black/30">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={active}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0"
              >
                {item.type === 'video' ? (
                  <video
                    ref={videoRef}
                    src={item.src}
                    poster={item.poster}
                    width={item.width}
                    height={item.height}
                    controls
                    playsInline
                    preload="none"
                    className="w-full h-full object-contain bg-black"
                    aria-label={`${project.title} ${item.label}`}
                  />
                ) : (
                  <img
                    src={item.src}
                    width={item.width}
                    height={item.height}
                    alt={`${project.title}: ${item.label}`}
                    className="w-full h-full object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Project info */}
        <div className="flex flex-col justify-center px-5 pb-7 sm:px-8 sm:pb-10 lg:py-10 lg:pl-6 lg:pr-12">
          {/* Same Inter as the rest of the site; figures are tabular so
              years and times line up without switching to a monospace font. */}
          <p className="font-sans text-sm sm:text-base font-medium text-white/70 tabular-nums">
            {project.discipline}, {project.year}
          </p>
          <h3 className="mt-3 font-display font-semibold leading-none text-white" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.25rem)' }}>
            {project.title}
          </h3>
          <p className="mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-white/85 max-w-md">
            {project.description}
          </p>

          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
            {video && (
              <button
                type="button"
                onClick={() => go(videoIndex, { play: true })}
                className="inline-flex items-center gap-3 rounded-full border border-white/40 px-5 py-3 text-sm sm:text-base font-semibold hover:bg-white hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c2f7a]"
              >
                <FiPlay className="fill-current" aria-hidden="true" />
                Watch motion
                {video.duration && (
                  <span className="font-normal opacity-60 tabular-nums">{video.duration}</span>
                )}
              </button>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm sm:text-base font-semibold text-white/85 hover:text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Try the prototype
                <FiArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Media strip */}
      <div className="flex flex-wrap lg:flex-nowrap items-center gap-x-4 gap-y-4 px-4 py-4 sm:px-8 sm:py-5 bg-[#151515]">
        {/* Counter + caption */}
        <p className="order-1 flex items-baseline gap-3 min-w-0 flex-1 lg:flex-none lg:w-52" aria-live="polite">
          <span className="font-sans text-sm sm:text-base tabular-nums whitespace-nowrap">
            <span className="font-semibold text-white">{active + 1}</span>
            <span className="text-white/45">/{total}</span>
          </span>
          <span className="text-sm sm:text-base leading-snug text-white/90 truncate lg:whitespace-normal">{item.label}</span>
        </p>

        {/* Prev / thumbnails / next */}
        <div className="order-3 lg:order-2 w-full lg:w-auto lg:flex-1 flex items-center justify-center gap-2 sm:gap-3 min-w-0">
          <StripButton label="Previous media" onClick={() => step(-1)}>
            <FiChevronLeft />
          </StripButton>

          <div ref={stripRef} className="relative flex gap-2 overflow-x-auto hide-scrollbar min-w-0 py-1 px-0.5">
            {media.map((m, i) => {
              const isActive = i === active;
              return (
                <button
                  key={m.src}
                  type="button"
                  onClick={() => go(i, { play: m.type === 'video' })}
                  aria-label={`Show ${m.type === 'video' ? 'video' : 'screen'} ${i + 1}: ${m.label}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative flex-shrink-0 w-[72px] h-[45px] sm:w-[80px] sm:h-[50px] rounded-lg overflow-hidden border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isActive ? 'border-[#8fb8ff] opacity-100' : 'border-white/10 opacity-55 hover:opacity-90'
                  }`}
                >
                  <img src={m.thumb} alt="" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                  {m.type === 'video' && (
                    <span className="absolute inset-0 grid place-items-center bg-black/25" aria-hidden="true">
                      <span className="grid place-items-center w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-ink/85 text-white text-[10px] sm:text-xs">
                        <FiPlay className="fill-current translate-x-[1px]" />
                      </span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <StripButton label="Next media" onClick={() => step(1)}>
            <FiChevronRight />
          </StripButton>
        </div>

        {/* Project story */}
        <RouterLink
          to={`/projects/${project.slug || project.id}`}
          className="order-2 lg:order-3 flex-shrink-0 inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 sm:px-5 sm:py-3 text-sm sm:text-base font-semibold hover:bg-white hover:text-ink transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Project story
          <FiArrowUpRight className="text-[#8fb8ff]" aria-hidden="true" />
        </RouterLink>
      </div>
    </article>
  );
}

function StripButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex-shrink-0 grid place-items-center w-9 h-9 sm:w-11 sm:h-11 rounded-lg border border-white/15 text-white text-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      {children}
    </button>
  );
}
