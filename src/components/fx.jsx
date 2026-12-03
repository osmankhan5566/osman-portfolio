/*
 * Shared motion & effects used across the site.
 * Everything here degrades gracefully: touch devices skip mouse effects and
 * visitors with "reduce motion" turned on get no smooth-scroll or tilt.
 */
import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import Lenis from 'lenis';
import { styles } from '../styles';
import { fadeIn } from '../utils/motion';

const media = (q) =>
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia(q).matches
    : false;

export const prefersReducedMotion = () =>
  media('(prefers-reduced-motion: reduce)');

// Mouse-driven effects only make sense with a real pointer.
export const canHover = () =>
  media('(hover: hover) and (pointer: fine)') && !prefersReducedMotion();

const EASE = [0.22, 1, 0.36, 1];

/* ------------------------------------------------------------------ */
/*  Smooth scrolling (Lenis) + in-page anchor links                    */
/* ------------------------------------------------------------------ */
export const SmoothScroll = () => {
  useEffect(() => {
    const reduce = prefersReducedMotion();
    let lenis = null;
    let raf = 0;

    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      const loop = (time) => {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    // Anchor links (#about, #project-ayywa…) scroll smoothly.
    // Room for sticky bars comes from the target's CSS scroll-margin-top.
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey)
        return;
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;
      const id = decodeURIComponent(link.getAttribute('href').slice(1));
      const target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      // offsetTop ignores CSS transforms, so cards that are still mid
      // "slide in" animation don't throw the landing position off.
      let top = 0;
      for (let el = target; el; el = el.offsetParent) top += el.offsetTop;
      top -= parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      if (lenis) {
        lenis.scrollTo(top, { duration: 1.4, force: true });
      } else {
        window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
      }
      history.replaceState(null, '', `#${id}`);
    };
    document.addEventListener('click', onClick);

    // Pause while a modal or the mobile menu locks the page.
    const observer = new MutationObserver(() => {
      if (!lenis) return;
      if (document.body.style.overflow === 'hidden') lenis.stop();
      else lenis.start();
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['style'],
    });

    return () => {
      document.removeEventListener('click', onClick);
      observer.disconnect();
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);

  return null;
};

/* Thin accent bar showing how far down the page you are. */
export const ScrollProgress = ({ className = '' }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className={`h-[3px] origin-left bg-accent-gradient ${className}`}
    />
  );
};

/* ------------------------------------------------------------------ */
/*  Text                                                               */
/* ------------------------------------------------------------------ */

/*
 * Heading whose letters slide up one by one when scrolled into view.
 * Words listed in gradientWords slide in whole, in the accent gradient.
 * Uses its own variant names so the section's stagger doesn't interfere.
 */
export const RevealHeading = ({
  text,
  as = 'h2',
  className = '',
  gradientWords = [],
  gradientClass = 'text-gradient',
  delay = 0,
}) => {
  const Tag = motion[as];
  const words = text.split(' ');
  const letter = {
    'rh-hidden': { y: '110%', opacity: 0 },
    'rh-show': { y: '0%', opacity: 1, transition: { duration: 0.65, ease: EASE } },
  };

  return (
    <Tag
      className={className}
      aria-label={text}
      initial="rh-hidden"
      whileInView="rh-show"
      viewport={{ once: true, amount: 0.5 }}
      variants={{
        'rh-hidden': {},
        'rh-show': { transition: { staggerChildren: 0.03, delayChildren: delay } },
      }}>
      {words.map((word, wi) => (
        <span key={`${word}-${wi}`} aria-hidden="true">
          <span className="inline-block overflow-hidden whitespace-nowrap align-bottom pb-[0.14em] -mb-[0.14em]">
            {gradientWords.includes(word) ? (
              <motion.span variants={letter} className={`inline-block ${gradientClass}`}>
                {word}
              </motion.span>
            ) : (
              Array.from(word).map((ch, ci) => (
                <motion.span key={ci} variants={letter} className="inline-block">
                  {ch}
                </motion.span>
              ))
            )}
          </span>
          {wi < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  );
};

/* Section label + animated heading, used by every section. */
export const SectionHeader = ({ sub, title, light = false, className = '' }) => (
  <div className={className}>
    <motion.p
      variants={fadeIn('', '', 0, 0.8)}
      className={light ? styles.sectionSubTextLight : styles.sectionSubText}>
      {sub}
    </motion.p>
    <RevealHeading
      text={title}
      className={light ? styles.sectionHeadTextLight : styles.sectionHeadText}
    />
  </div>
);

/* A word that cycles through a list with a slide-up transition. */
export const Rotator = ({ words, interval = 2400, className = '', wordClassName = '' }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <span className={`relative inline-flex ${className}`}>
      <span className="sr-only">{words.join(', ')}</span>
      <span
        aria-hidden="true"
        className="inline-flex overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={words[index]}
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className={`inline-block whitespace-nowrap ${wordClassName}`}>
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
};

/* ------------------------------------------------------------------ */
/*  Pointer effects                                                    */
/* ------------------------------------------------------------------ */

/* Pulls its content slightly toward the cursor (buttons). */
export const Magnetic = ({ children, strength = 0.28, className = '' }) => {
  const ref = useRef(null);
  const spring = { stiffness: 220, damping: 15, mass: 0.35 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  const onMove = (e) => {
    if (!canHover() || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x, y }}
      className={`inline-flex ${className}`}>
      {children}
    </motion.span>
  );
};

/*
 * 3D tilt driven by the mouse. Returns spring values plus handlers so the
 * mouse can be tracked on a bigger area (e.g. the whole hero) than the
 * element that tilts.
 */
export const useTilt = (max = 8) => {
  const spring = { stiffness: 140, damping: 18, mass: 0.6 };
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  const onMouseMove = (e) => {
    if (!canHover()) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rotateY.set(px * max * 2);
    rotateX.set(-py * max * 2);
  };
  const onMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return { rotateX, rotateY, onMouseMove, onMouseLeave };
};

export const Tilt = ({ children, max = 8, className = '', perspective = 1000 }) => {
  const { rotateX, rotateY, onMouseMove, onMouseLeave } = useTilt(max);
  return (
    <motion.div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: perspective }}
      className={className}>
      {children}
    </motion.div>
  );
};

/* Feeds the cursor position to a `.spotlight` card's CSS. */
export const spotlightMove = (e) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--x', `${e.clientX - r.left}px`);
  el.style.setProperty('--y', `${e.clientY - r.top}px`);
};

/* ------------------------------------------------------------------ */
/*  Marquee                                                            */
/* ------------------------------------------------------------------ */

/* Endless horizontal strip; content is rendered twice for a seamless loop. */
export const Marquee = ({ children, reverse = false, duration = 40, className = '' }) => (
  <div className={`marquee-mask overflow-hidden ${className}`}>
    <div
      className="marquee-track flex w-max animate-marquee"
      style={{
        '--marquee-duration': `${duration}s`,
        animationDirection: reverse ? 'reverse' : 'normal',
      }}>
      <div className="flex shrink-0 gap-3 pr-3">{children}</div>
      <div className="flex shrink-0 gap-3 pr-3" aria-hidden="true">
        {children}
      </div>
    </div>
  </div>
);
