import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { BallCanvas } from './canvas';
import SafeCanvas from './canvas/SafeCanvas';
import { SectionWrapper } from '../hoc';
import { technologies, skillGroups } from '../constants';
import { Marquee, SectionHeader } from './fx';

/* Skill cards are grouped into a few tabs instead of one long wall. */
const TABS = [
  { id: 'mobile', label: 'Mobile', groups: ['Mobile · React Native', 'Mobile · Flutter'] },
  { id: 'backend', label: 'Backend & Data', groups: ['Backend & Web', 'State & Data'] },
  { id: 'ai', label: 'AI & Real-time', groups: ['AI & LLMs', 'Real-time & Media'] },
  {
    id: 'cloud',
    label: 'Cloud & Delivery',
    groups: ['Cloud & Services', 'Payments', 'Testing & DevOps'],
  },
];

// Groups not listed in a tab still show up (under the last tab).
const tabGroups = (tab) => {
  const listed = new Set(TABS.flatMap((t) => t.groups));
  const extra =
    tab.id === TABS[TABS.length - 1].id
      ? skillGroups.filter((g) => !listed.has(g.title))
      : [];
  return [
    ...tab.groups.map((title) => skillGroups.find((g) => g.title === title)).filter(Boolean),
    ...extra,
  ];
};

// Second marquee row: every other skill, minus the ones that have a logo.
const logoNames = new Set(technologies.map((t) => t.name));
const extraSkills = [
  ...new Set(skillGroups.flatMap((g) => g.skills)),
].filter((s) => !logoNames.has(s));

/* Flat stand-in shown before the 3D balls load (or if WebGL is off). */
const BallFallback = ({ name, icon }) => (
  <div className="flex h-full w-full items-center justify-center rounded-full bg-[#3d3d3d]">
    <img src={icon} alt={name} className="h-1/2 w-1/2 object-contain" />
  </div>
);

const TechPill = ({ name, icon }) => (
  <span
    className="flex items-center gap-2.5 rounded-full bg-white/[0.06] py-2 pl-2.5 pr-4 ring-1 ring-white/10
    transition hover:bg-white/[0.12] hover:ring-accent/50">
    <img src={icon} alt="" className="h-7 w-7 object-contain" />
    <span className="whitespace-nowrap font-poppins text-[14px] font-medium text-timberWolf">
      {name}
    </span>
  </span>
);

const SkillPill = ({ name }) => (
  <span
    className="whitespace-nowrap rounded-full bg-white/[0.04] px-4 py-2 font-poppins text-[13px] text-silver
    ring-1 ring-white/10 transition hover:text-white hover:ring-accent/50">
    {name}
  </span>
);

const Tech = () => {
  const [tab, setTab] = useState(TABS[0].id);
  // 3D balls: create them when the section gets close, and only animate
  // while they're actually on screen.
  const ballsRef = useRef(null);
  const ballsMounted = useInView(ballsRef, { once: true, margin: '400px 0px' });
  const ballsVisible = useInView(ballsRef, { margin: '50px 0px' });
  const active = TABS.find((t) => t.id === tab);
  const groups = tabGroups(active);

  return (
    <>
      <SectionHeader light sub="My skills" title="Technologies." />

      <div ref={ballsRef} className="hidden sm:flex flex-wrap justify-center gap-10 mt-14">
        {technologies.map((technology) => (
          <div
            className="w-28 flex flex-col items-center"
            key={technology.name}
            title={technology.name}>
            <div className="w-28 h-28">
              {ballsMounted ? (
                <SafeCanvas fallback={<BallFallback {...technology} />}>
                  <BallCanvas icon={technology.icon} active={ballsVisible} />
                </SafeCanvas>
              ) : (
                <BallFallback {...technology} />
              )}
            </div>
            <p className="mt-1 text-center font-poppins text-[12px] text-taupe">
              {technology.name}
            </p>
          </div>
        ))}
      </div>

      {/* endless logo strips — the main visual on phones */}
      <div className="mt-10 sm:mt-14 -mx-6 sm:mx-0 space-y-3">
        <Marquee duration={45}>
          {technologies.map((t) => (
            <TechPill key={t.name} {...t} />
          ))}
        </Marquee>
        <Marquee reverse duration={110}>
          {extraSkills.map((s) => (
            <SkillPill key={s} name={s} />
          ))}
        </Marquee>
      </div>

      {/* tabs */}
      <div className="mt-14 -mx-6 sm:mx-0 overflow-x-auto px-6 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          role="tablist"
          aria-label="Skill categories"
          className="inline-flex gap-1 rounded-2xl bg-[#222] p-1.5 ring-1 ring-white/10">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`relative whitespace-nowrap rounded-xl px-4 sm:px-5 py-2.5 font-poppins text-[14px] font-medium transition-colors ${
                tab === t.id ? 'text-eerieBlack' : 'text-taupe hover:text-timberWolf'
              }`}>
              {tab === t.id && (
                <motion.span
                  layoutId="skill-tab"
                  className="absolute inset-0 rounded-xl bg-accent-gradient"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          role="tabpanel"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className={`mt-6 grid gap-5 md:grid-cols-2 ${
            groups.length > 2 ? 'xl:grid-cols-3' : ''
          }`}>
          {groups.map((group, gi) => (
            <div
              key={group.title}
              className="rounded-2xl bg-[#1d1d1d]/90 ring-1 ring-white/10 p-6
              transition hover:ring-accent/40">
              <h3 className="font-beckman text-[20px] font-bold tracking-[1px] text-timberWolf uppercase">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.05 + gi * 0.08 + si * 0.025, duration: 0.25 }}
                    className="rounded-full bg-white/[0.07] px-3 py-1.5 font-poppins text-[13px] text-silver
                    ring-1 ring-white/10 transition-colors hover:bg-accent/15 hover:text-white hover:ring-accent/50">
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </>
  );
};

export default SectionWrapper(Tech, 'skills');
