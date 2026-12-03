import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { PhoneFrame } from './PhoneFrame';
import { heroApps } from '../constants';

/* One phone that crossfades through an app's real screens. */
const CyclingPhone = ({ app, delay, interval = 3600, className }) => {
  const [index, setIndex] = useState(0);
  // only cycle while on screen (also skips the hidden mobile/desktop copy)
  const ref = useRef(null);
  const visible = useInView(ref);

  useEffect(() => {
    if (!visible) return undefined;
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
  }, [app.screens.length, delay, interval, visible]);

  return (
    <div ref={ref}>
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
    </div>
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

/*
 * Phones & tablets: the same three apps as a swipeable row
 * (featured app first), so small screens get the visual too.
 */
export const HeroPhonesMobile = () => {
  const [left, center, right] = heroApps;
  const apps = [center, left, right];

  return (
    <div>
      <div
        className="-mx-6 sm:-mx-16 overflow-x-auto snap-x snap-mandatory
        [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-5 px-6 sm:px-16 pb-2">
          {apps.map((app, i) => (
            <div key={app.name} className="snap-center shrink-0">
              <CyclingPhone
                app={app}
                delay={i * 1200}
                className="h-[400px] w-[194px] sm:h-[460px] sm:w-[222px]"
              />
              <AppLabel app={app} />
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 font-poppins text-[12px] text-taupe sm:hidden">
        Swipe to see more apps →
      </p>
    </div>
  );
};

export default HeroPhones;
