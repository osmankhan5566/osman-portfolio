import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PhoneFrame } from './PhoneFrame';
import { heroApps } from '../constants';

/* One phone that crossfades through an app's real screens. */
const CyclingPhone = ({ app, delay, interval = 3600, className }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let timer;
    // stagger the phones so they don't all change at once
    const start = setTimeout(() => {
      timer = setInterval(
        () => setIndex((i) => (i + 1) % app.screens.length),
        interval
      );
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [app.screens.length, delay, interval]);

  return (
    <PhoneFrame className={className}>
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={app.screens[index]}
          alt={`${app.name} app screen`}
          className="absolute inset-0 h-full w-full object-cover object-top"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        />
      </AnimatePresence>
    </PhoneFrame>
  );
};

const LABEL_ALIGN = {
  left: 'justify-start pl-1',
  center: 'justify-center',
  right: 'justify-end pr-1',
};

const AppLabel = ({ app, align = 'center' }) => (
  <a
    href="#projects"
    className={`mt-4 flex items-center gap-2 ${LABEL_ALIGN[align]} font-poppins text-[13px] font-medium text-timberWolf hover:text-white`}>
    <img
      src={app.icon}
      alt=""
      className="h-6 w-6 rounded-[7px] ring-1 ring-white/20"
    />
    {app.name}
  </a>
);

/*
 * Fan of three phones (side phones only on wide screens).
 * Order in heroApps: [left, center, right].
 */
const HeroPhones = () => {
  const [left, center, right] = heroApps;

  return (
    <div className="relative flex items-end justify-center">
      <div className="hidden xl:block relative z-0 -mr-14 mb-10 -rotate-[7deg] opacity-90">
        <CyclingPhone
          app={left}
          delay={1200}
          className="h-[412px] w-[200px]"
        />
        <AppLabel app={left} align="left" />
      </div>

      <div className="relative z-10">
        <CyclingPhone
          app={center}
          delay={0}
          className="h-[522px] w-[252px]"
        />
        <AppLabel app={center} />
      </div>

      <div className="hidden xl:block relative z-0 -ml-14 mb-10 rotate-[7deg] opacity-90">
        <CyclingPhone
          app={right}
          delay={2400}
          className="h-[412px] w-[200px]"
        />
        <AppLabel app={right} align="right" />
      </div>
    </div>
  );
};

export default HeroPhones;
