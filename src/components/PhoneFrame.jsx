import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';

/* A CSS-only phone shell. Children render inside the screen area. */
export const PhoneFrame = ({ children, className = '' }) => (
  <div
    className={`relative rounded-[42px] bg-[#0b0b0b] p-[10px] shadow-phone
    ring-1 ring-white/10 ${className}`}>
    <div className="relative h-full w-full overflow-hidden rounded-[33px] bg-eerieBlack">
      {/* Dynamic Island sized like a real iPhone (≈32% wide, 4% tall), so
          real screenshots — which already reserve this space — line up. */}
      <div
        className="absolute left-1/2 z-30 -translate-x-1/2 rounded-full bg-black"
        style={{ top: '1.3%', width: '31%', height: '4%' }}
      />
      {children}
    </div>
  </div>
);

/* Placeholder screen used until real screenshots / video are added. */
const PlaceholderScreen = ({ name, tagline, accent, icon }) => (
  <div
    className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center"
    style={{
      background: `radial-gradient(120% 80% at 50% 0%, ${accent[0]} 0%, ${accent[1]} 55%, #0b0b0b 100%)`,
    }}>
    {icon ? (
      <img
        src={icon}
        alt=""
        className="h-20 w-20 rounded-[22px] ring-1 ring-white/25 shadow-lg"
      />
    ) : (
      <div className="flex h-20 w-20 items-center justify-center rounded-[22px] bg-white/15 backdrop-blur-sm ring-1 ring-white/25">
        <span className="font-poppins text-[40px] font-extrabold text-white">
          {name.charAt(0).toUpperCase()}
        </span>
      </div>
    )}
    <div>
      <p className="font-poppins text-[24px] font-extrabold text-white">
        {name}
      </p>
      <p className="mt-1 font-poppins text-[12px] leading-[18px] text-white/75">
        {tagline}
      </p>
    </div>
    <div className="mt-4 w-full space-y-2">
      {[0.9, 0.7, 0.8].map((w, i) => (
        <div
          key={i}
          className="mx-auto h-[10px] rounded-full bg-white/10"
          style={{ width: `${w * 100}%` }}
        />
      ))}
    </div>
  </div>
);

/*
 * Raw app screenshots as an auto-advancing slideshow inside a phone,
 * or a placeholder screen when there are none yet.
 * screenshots: [{ src, caption }]
 */
export const ProjectMedia = ({ project, onOpen, className = '' }) => {
  const { screenshots = [] } = project.media || {};
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const visible = useInView(ref); // no slideshow work while off screen

  useEffect(() => {
    if (paused || !visible || screenshots.length < 2) return undefined;
    const t = setInterval(
      () => setIndex((i) => (i + 1) % screenshots.length),
      3200
    );
    return () => clearInterval(t);
  }, [paused, visible, screenshots.length]);

  if (!screenshots.length) {
    return (
      <PhoneFrame className={className}>
        <PlaceholderScreen {...project} />
      </PhoneFrame>
    );
  }

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}>
      <button
        onClick={() => onOpen?.(index)}
        aria-label={`Open ${project.name} screenshots`}
        className="block text-left">
        <PhoneFrame className={className}>
          <AnimatePresence initial={false}>
            <motion.img
              key={index}
              src={screenshots[index].src}
              alt={screenshots[index].caption || `${project.name} screenshot`}
              className="absolute inset-0 h-full w-full object-cover object-top"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          </AnimatePresence>
        </PhoneFrame>
      </button>
      {screenshots.length > 1 && (
        <div className="mt-4 flex justify-center gap-1.5">
          {screenshots.map((_, i) => (
            <button
              key={i}
              aria-label={`Show screenshot ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-5 bg-timberWolf' : 'w-1.5 bg-white/30'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
