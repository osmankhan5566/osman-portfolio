import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  TbBrandApple,
  TbBrandGooglePlay,
  TbBrandGithub,
  TbWorld,
  TbPlayerPlay,
  TbChevronDown,
  TbCheck,
  TbPlayerPlayFilled,
  TbLayoutDashboard,
} from 'react-icons/tb';
import { SectionWrapper } from '../hoc';
import { projects, earlierApps } from '../constants';
import { fadeIn } from '../utils/motion';
import { Magnetic, SectionHeader, Tilt, spotlightMove } from './fx';
import { ProjectMedia } from './PhoneFrame';
import {
  GalleryShowcase,
  GalleryStrip,
  Lightbox,
  VideoModal,
  WebShowcase,
} from './Gallery';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'client', label: 'Client Apps' },
  { id: 'personal', label: 'Full-Stack & AI' },
];

const LINK_META = {
  appStore: { label: 'App Store', icon: TbBrandApple },
  playStore: { label: 'Google Play', icon: TbBrandGooglePlay },
  web: { label: 'Website', icon: TbWorld },
  demo: { label: 'Live Demo', icon: TbPlayerPlay },
  github: { label: 'Source', icon: TbBrandGithub },
};

const VISIBLE_HIGHLIGHTS = 3;

const ProjectCard = ({ project, index }) => {
  const [expanded, setExpanded] = useState(false);
  const reversed = index % 2 === 1;
  const highlights = expanded
    ? project.highlights
    : project.highlights.slice(0, VISIBLE_HIGHLIGHTS);
  const links = Object.entries(project.links || {}).filter(([, url]) => url);
  const gallery = project.media?.gallery || [];
  const screenshots = project.media?.screenshots || [];
  const video = project.media?.video;
  // Store-style gallery wins; otherwise raw screenshots feed strip + viewer.
  const stripItems = gallery.length ? gallery : screenshots;
  const web = project.media?.web;
  // lightbox: { items, index } | null — shared by mobile and web screens
  const [lightbox, setLightbox] = useState(null);
  const [showVideo, setShowVideo] = useState(false);
  const openMobile = (i) => setLightbox({ items: stripItems, index: i });
  const openWeb = (i) => setLightbox({ items: web.items, index: i });

  return (
    <motion.article
      id={`project-${project.id}`}
      data-project={project.id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      onMouseMove={spotlightMove}
      style={{
        '--glow': `${project.accent[0]}99`,
        '--glow-ring': `${project.accent[0]}66`,
        '--spot': `${project.accent[0]}24`,
      }}
      className="project-card spotlight scroll-mt-[150px] rounded-[28px] bg-jet ring-1 ring-white/10 overflow-hidden">
      <div
        className={`flex flex-col ${
          reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
        } gap-10 p-6 sm:p-10`}>
        <div
          className="relative flex shrink-0 items-center justify-center rounded-[24px] py-8 lg:w-[360px]"
          style={{
            background: `radial-gradient(70% 60% at 50% 40%, ${project.accent[0]}55 0%, transparent 70%)`,
          }}>
          <motion.div
            initial={{ opacity: 0, x: reversed ? 70 : -70, rotate: reversed ? 6 : -6 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <Tilt max={7}>
              {gallery.length > 0 ? (
                <GalleryShowcase
                  items={gallery}
                  onOpen={openMobile}
                  className="h-[478px] w-[220px] sm:h-[544px] sm:w-[250px]"
                />
              ) : (
                <ProjectMedia
                  project={project}
                  onOpen={openMobile}
                  className="h-[440px] w-[216px] sm:h-[500px] sm:w-[245px]"
                />
              )}
            </Tilt>
          </motion.div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 font-poppins text-[12px] uppercase tracking-[1.5px] text-taupe">
            <span>{project.context}</span>
            {project.date && (
              <>
                <span className="text-white/20">•</span>
                <span>{project.date}</span>
              </>
            )}
          </div>

          <div className="mt-3 flex items-center gap-4">
            {project.icon && (
              <img
                src={project.icon}
                alt={`${project.name} app icon`}
                className="h-14 w-14 sm:h-16 sm:w-16 rounded-[16px] ring-1 ring-white/15 shadow-lg"
              />
            )}
            <h3 className="font-poppins text-[36px] sm:text-[46px] font-extrabold leading-none tracking-[-0.5px] text-timberWolf">
              {project.name}
            </h3>
          </div>
          <p className="mt-2 font-poppins text-[17px] sm:text-[19px] font-medium text-silver">
            {project.tagline}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.platforms.map((p) => (
              <span
                key={p}
                className="rounded-md bg-white/10 px-2.5 py-1 font-poppins text-[12px] font-medium text-timberWolf">
                {p}
              </span>
            ))}
          </div>

          <p className="mt-5 font-poppins text-[15px] leading-[26px] text-taupe">
            {project.description}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-white/[0.04] ring-1 ring-white/10 px-3 py-4">
                <p
                  className={`font-beckman ${
                    m.value.length > 6 ? 'text-[15px]' : 'text-[19px]'
                  } sm:text-[28px] font-bold leading-none whitespace-nowrap text-timberWolf`}>
                  {m.value}
                </p>
                <p className="mt-1.5 font-poppins text-[11px] sm:text-[12px] leading-[16px] text-taupe">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          <ul className="mt-6 space-y-3">
            {highlights.map((h) => (
              <li
                key={h}
                className="flex gap-3 font-poppins text-[14px] leading-[23px] text-silver">
                <TbCheck className="mt-[3px] h-4 w-4 shrink-0 text-emerald-400" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          {project.highlights.length > VISIBLE_HIGHLIGHTS && (
            <button
              onClick={() => setExpanded((e) => !e)}
              className="mt-3 inline-flex items-center gap-1 font-poppins text-[13px] font-medium text-timberWolf hover:text-white">
              {expanded
                ? 'Show less'
                : `Show ${project.highlights.length - VISIBLE_HIGHLIGHTS} more`}
              <TbChevronDown
                className={`h-4 w-4 transition ${expanded ? 'rotate-180' : ''}`}
              />
            </button>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="font-poppins text-[12px] text-taupe before:content-['#'] before:text-white/30">
                {t}
              </span>
            ))}
          </div>

          {(links.length > 0 || video) && (
            <div className="mt-7 flex flex-wrap gap-3">
              {video && (
                <Magnetic>
                <button
                  onClick={() => setShowVideo(true)}
                  className="btn-shine group inline-flex items-center gap-3 rounded-[12px] bg-timberWolf py-2 pl-2 pr-5 
                  font-beckman text-[15px] font-bold tracking-[1px] text-eerieBlack transition hover:bg-white">
                  <span className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-eerieBlack text-timberWolf transition group-hover:scale-105">
                    <TbPlayerPlayFilled className="h-4 w-4" />
                  </span>
                  WATCH DEMO
                  {video.duration && (
                    <span className="font-poppins text-[12px] font-medium tracking-normal text-dim">
                      {video.duration}
                    </span>
                  )}
                </button>
                </Magnetic>
              )}
              {links.map(([key, url]) => {
                const meta = LINK_META[key] || { label: key, icon: TbWorld };
                const Icon = meta.icon;
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-[10px] glassmorphism px-4 py-2.5
                    font-beckman text-[15px] font-bold tracking-[1px] text-timberWolf
                    transition hover:bg-battleGray hover:text-eerieBlack">
                    <Icon className="h-5 w-5" />
                    {meta.label.toUpperCase()}
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {stripItems.length > 0 && (
        <div className="border-t border-white/10 px-6 sm:px-10 py-8">
          <p className="mb-4 font-poppins text-[12px] uppercase tracking-[1.5px] text-taupe">
            App screens · tap to enlarge
          </p>
          <GalleryStrip items={stripItems} onOpen={openMobile} />
        </div>
      )}

      {web?.items?.length > 0 && (
        <div className="border-t border-white/10 px-6 sm:px-10 py-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.07] text-timberWolf">
              <TbLayoutDashboard className="h-5 w-5" />
            </span>
            <h4 className="font-poppins text-[22px] sm:text-[26px] font-bold text-timberWolf">
              {web.title}
            </h4>
            {web.badge && (
              <span className="rounded-md bg-white/10 px-2.5 py-1 font-poppins text-[12px] font-medium text-timberWolf">
                {web.badge}
              </span>
            )}
          </div>
          {web.description && (
            <p className="mt-3 max-w-3xl font-poppins text-[15px] leading-[26px] text-taupe">
              {web.description}
            </p>
          )}
          {web.highlights?.length > 0 && (
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 max-w-4xl">
              {web.highlights.map((h) => (
                <li
                  key={h}
                  className="flex gap-3 font-poppins text-[14px] leading-[22px] text-silver">
                  <TbCheck className="mt-[3px] h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8">
            <WebShowcase items={web.items} url={web.url} onOpen={openWeb} />
          </div>
        </div>
      )}

      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox
            items={lightbox.items}
            index={lightbox.index}
            onChange={(i) => setLightbox((l) => ({ ...l, index: i }))}
            onClose={() => setLightbox(null)}
          />
        )}
        {showVideo && video && (
          <VideoModal
            video={video}
            title={project.name}
            onClose={() => setShowVideo(false)}
          />
        )}
      </AnimatePresence>
    </motion.article>
  );
};

/*
 * Sticky bar with the app icons: shows which project you're looking at and
 * jumps to any of them. Sticks under the navbar while inside Projects.
 */
const ProjectSwitcher = ({ items }) => {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const cards = items
      .map((p) => document.getElementById(`project-${p.id}`))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.dataset.project);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  return (
    <div className="sticky top-[74px] sm:top-[78px] z-[15] mt-8 flex justify-center">
      <nav
        aria-label="Jump to project"
        className="max-w-full overflow-x-auto rounded-2xl bg-night/80 p-1.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]
        ring-1 ring-white/10 backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="flex gap-1">
          {items.map((p) => {
            const on = active === p.id;
            return (
              <li key={p.id}>
                <a
                  href={`#project-${p.id}`}
                  aria-current={on ? 'true' : undefined}
                  className={`relative flex items-center gap-2 rounded-xl px-2 py-1.5 sm:pr-4 transition-colors ${
                    on ? 'text-white' : 'text-taupe hover:text-timberWolf'
                  }`}>
                  {on && (
                    <motion.span
                      layoutId="project-switcher"
                      className="absolute inset-0 rounded-xl bg-white/10 ring-1"
                      style={{ '--tw-ring-color': `${p.accent[0]}aa` }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {p.icon && (
                    <img
                      src={p.icon}
                      alt=""
                      className={`relative h-8 w-8 rounded-[9px] transition ${
                        on ? 'scale-105' : 'opacity-70 grayscale-[40%]'
                      }`}
                    />
                  )}
                  <span className="relative hidden sm:inline whitespace-nowrap font-poppins text-[13px] font-medium">
                    {p.name}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const visible = projects.filter(
    (p) => filter === 'all' || p.category === filter
  );

  return (
    <div className="-mt-[6rem]">
      <SectionHeader light sub="Case Studies" title="Projects." />

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-taupe text-[17px] sm:text-[18px] max-w-3xl leading-[30px] font-poppins">
        Production apps I&apos;ve built for international clients and
        full-stack AI products I designed end to end &mdash; from AI moderation
        and LLM streaming to in-app purchases, live video and Bluetooth
        hardware.
      </motion.p>

      <div className="mt-8 inline-flex flex-wrap gap-1 rounded-[14px] bg-jet p-1 ring-1 ring-white/10">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-[10px] px-4 py-2 font-poppins text-[14px] font-medium transition ${
              filter === f.id
                ? 'bg-accent-gradient text-eerieBlack'
                : 'text-taupe hover:text-timberWolf'
            }`}>
            {f.label}
          </button>
        ))}
      </div>

      <ProjectSwitcher items={visible} />

      <div className="mt-8 flex flex-col gap-10">
        {visible.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {filter !== 'personal' && (
        <div className="mt-20">
          <h3 className="font-beckman text-[28px] sm:text-[32px] font-bold tracking-[1px] text-timberWolf">
            Earlier Client Apps{' '}
            <span className="font-poppins text-[16px] font-normal text-taupe">
              2022 – 2025
            </span>
          </h3>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {earlierApps.map((app) => (
              <div
                key={app.name}
                onMouseMove={spotlightMove}
                className="spotlight group rounded-[20px] bg-jet ring-1 ring-white/10 p-6 transition hover:-translate-y-1 hover:ring-accent/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-white/10 transition group-hover:bg-accent-gradient">
                  <span className="font-beckman text-[24px] font-bold text-timberWolf transition group-hover:text-eerieBlack">
                    {app.name.charAt(0)}
                  </span>
                </div>
                <h4 className="mt-4 font-poppins text-[18px] font-semibold text-timberWolf">
                  {app.name}
                </h4>
                <p className="font-poppins text-[12px] uppercase tracking-[1.5px] text-taupe">
                  {app.tagline}
                </p>
                <p className="mt-3 font-poppins text-[14px] leading-[22px] text-silver">
                  {app.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {app.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/[0.07] px-2.5 py-1 font-poppins text-[11px] text-taupe">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SectionWrapper(Projects, 'projects');
