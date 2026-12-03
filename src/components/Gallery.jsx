import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { TbChevronLeft, TbChevronRight, TbX, TbMaximize } from 'react-icons/tb';

/* Full-screen image viewer with keyboard + swipe navigation. */
export const Lightbox = ({ items, index, onClose, onChange }) => {
  const next = useCallback(
    () => onChange((index + 1) % items.length),
    [index, items.length, onChange]
  );
  const prev = useCallback(
    () => onChange((index - 1 + items.length) % items.length),
    [index, items.length, onChange]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [next, prev, onClose]);

  const item = items[index];

  return createPortal(
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true">
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
        <TbX className="h-6 w-6" />
      </button>

      <button
        aria-label="Previous"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        className="absolute left-3 sm:left-8 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
        <TbChevronLeft className="h-7 w-7" />
      </button>

      <figure
        className="flex max-h-full flex-col items-center px-14 sm:px-20 py-6"
        onClick={(e) => e.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.img
            key={index}
            src={item.src}
            alt={item.caption || ''}
            className="max-h-[82vh] max-w-[calc(100vw-8rem)] sm:max-w-[calc(100vw-12rem)] w-auto rounded-[20px] object-contain shadow-2xl"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) next();
              else if (info.offset.x > 60) prev();
            }}
          />
        </AnimatePresence>
        <figcaption className="mt-4 text-center font-poppins text-[14px] text-silver">
          {item.caption}
          <span className="ml-2 text-taupe">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>

      <button
        aria-label="Next"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        className="absolute right-3 sm:right-8 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
        <TbChevronRight className="h-7 w-7" />
      </button>
    </motion.div>,
    document.body
  );
};

/* Tall auto-rotating showcase of store-style images (no phone frame). */
export const GalleryShowcase = ({ items, onOpen, className = '' }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const visible = useInView(ref); // no slideshow work while off screen

  useEffect(() => {
    if (paused || !visible || items.length < 2) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % items.length), 3500);
    return () => clearInterval(t);
  }, [paused, visible, items.length]);

  return (
    <div
      ref={ref}
      className={`group relative ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}>
      <button
        onClick={() => onOpen(index)}
        aria-label="Open gallery"
        className="relative block h-full w-full overflow-hidden rounded-[26px] shadow-phone ring-1 ring-white/10">
        <AnimatePresence initial={false}>
          <motion.img
            key={index}
            src={items[index].src}
            alt={items[index].caption || ''}
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        </AnimatePresence>
        <span
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full
          bg-black/50 text-white opacity-0 transition group-hover:opacity-100">
          <TbMaximize className="h-5 w-5" />
        </span>
      </button>
      <div className="mt-4 flex justify-center gap-1.5">
        {items.map((_, i) => (
          <button
            key={i}
            aria-label={`Show image ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? 'w-6 bg-timberWolf' : 'w-1.5 bg-white/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

/* Horizontal, scroll-snapping strip of thumbnails. */
export const GalleryStrip = ({ items, onOpen, variant = 'phone' }) => (
  <div className="-mx-6 sm:-mx-10 overflow-x-auto px-6 sm:px-10 pb-2 [scrollbar-width:thin]">
    <div className="flex snap-x snap-mandatory gap-4">
      {items.map((item, i) => (
        <button
          key={item.src}
          onClick={() => onOpen(i)}
          className={`group relative shrink-0 snap-start overflow-hidden ring-1 ring-white/10 ${
            variant === 'web'
              ? 'w-[240px] sm:w-[280px] rounded-[12px] bg-white'
              : 'w-[140px] sm:w-[160px] rounded-[18px]'
          }`}
          title={item.caption}>
          <img
            src={item.src}
            alt={item.caption || ''}
            loading="lazy"
            className={`w-full object-cover object-top transition duration-500 group-hover:scale-[1.04] ${
              variant === 'web' ? 'aspect-[16/8]' : 'aspect-[1206/2622]'
            }`}
          />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 pt-8 text-left font-poppins text-[11px] leading-[15px] text-white opacity-0 transition group-hover:opacity-100">
            {item.caption}
          </span>
        </button>
      ))}
    </div>
  </div>
);

/* Phone-shaped video player in a modal (demo screen recordings). */
export const VideoModal = ({ video, title, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} demo video`}>
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
        <TbX className="h-6 w-6" />
      </button>
      <motion.figure
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}>
        <div className="rounded-[36px] bg-[#0b0b0b] p-[8px] ring-1 ring-white/10 shadow-phone">
          <video
            src={video.src}
            poster={video.poster}
            className="block rounded-[28px] bg-black object-cover"
            style={{
              height: 'min(78vh, 860px)',
              aspectRatio: '1242 / 2688',
            }}
            controls
            autoPlay
            muted
            playsInline
          />
        </div>
        <figcaption className="mt-4 font-poppins text-[14px] text-silver">
          {title} — app walkthrough
          {video.duration && (
            <span className="ml-2 text-taupe">{video.duration}</span>
          )}
        </figcaption>
      </motion.figure>
    </motion.div>,
    document.body
  );
};

/* Desktop browser window chrome. */
export const BrowserFrame = ({ url, children, className = '' }) => (
  <div
    className={`overflow-hidden rounded-[14px] bg-[#1b1b1b] ring-1 ring-white/15 shadow-phone ${className}`}>
    <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
      <div className="flex gap-1.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>
      <div className="mx-auto hidden sm:block w-full max-w-[360px] truncate rounded-md bg-white/[0.07] px-3 py-1 text-center font-poppins text-[11px] text-taupe">
        {url}
      </div>
      <div className="w-[42px] hidden sm:block" />
    </div>
    <div className="relative bg-white">{children}</div>
  </div>
);

/* Auto-rotating web app screens inside a browser window, with page tabs. */
export const WebShowcase = ({ items, url, onOpen }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const visible = useInView(ref); // no slideshow work while off screen

  useEffect(() => {
    if (paused || !visible || items.length < 2) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % items.length), 4000);
    return () => clearInterval(t);
  }, [paused, visible, items.length]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}>
      <div className="mb-4 flex flex-wrap gap-2">
        {items.map((item, i) => (
          <button
            key={item.src}
            onClick={() => setIndex(i)}
            className={`rounded-full px-3 py-1.5 font-poppins text-[12px] transition ${
              i === index
                ? 'bg-timberWolf text-eerieBlack'
                : 'bg-white/[0.07] text-taupe hover:text-timberWolf'
            }`}>
            {item.label || item.caption}
          </button>
        ))}
      </div>
      <BrowserFrame url={url}>
        <button
          onClick={() => onOpen(index)}
          aria-label="Open admin panel screenshots"
          className="group relative block w-full"
          style={{ aspectRatio: '1904 / 907' }}>
          <AnimatePresence initial={false}>
            <motion.img
              key={index}
              src={items[index].src}
              alt={items[index].caption || ''}
              className="absolute inset-0 h-full w-full object-cover object-top"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          </AnimatePresence>
          <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition group-hover:opacity-100">
            <TbMaximize className="h-5 w-5" />
          </span>
        </button>
      </BrowserFrame>
      <p className="mt-3 font-poppins text-[13px] text-taupe">
        {items[index].caption}
      </p>
    </div>
  );
};
