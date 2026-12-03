import { motion } from 'framer-motion';
import {
  TbBrandGithub,
  TbBrandLinkedin,
  TbMail,
  TbDownload,
  TbArrowRight,
  TbMapPin,
} from 'react-icons/tb';
import { styles } from '../styles';
import { personal } from '../constants';
import { bwmap, worldmap } from '../assets';
import HeroPhones, { HeroPhonesMobile } from './HeroPhones';
import { Magnetic, Rotator, useTilt } from './fx';

const socials = [
  { href: personal.github, label: 'GitHub', icon: TbBrandGithub },
  { href: personal.linkedin, label: 'LinkedIn', icon: TbBrandLinkedin },
  { href: `mailto:${personal.email}`, label: 'Email', icon: TbMail },
];

// Cycles in the hero subtitle: "…iOS & Android apps with ___"
const ROLES = ['React Native', 'Flutter', 'LLM features', 'Node.js backends'];

const Hero = () => {
  // The phones tilt toward the mouse anywhere over the hero.
  const tilt = useTilt(6);

  return (
    <>
      <div className="absolute top-0 left-0 z-0 h-[100vh] w-screen">
        <img
          src={bwmap}
          alt=""
          className="w-full h-full sm:block hidden object-cover"
        />
      </div>
      <div className="absolute top-0 left-0 z-0 h-[100vh] w-screen">
        <img
          src={worldmap}
          alt=""
          className="w-full h-full sm:hidden block object-cover"
        />
      </div>
      <section
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        className="relative flex sm:flex-row flex-col w-full min-h-screen mx-auto
        sm:bg-hero bg-hero-mobile overflow-hidden">
        <div
          className={`relative w-full ${styles.paddingX} max-w-7xl mx-auto
          flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 lg:gap-6
          pt-[120px] sm:pt-[150px] pb-16 lg:pb-[140px]`}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="min-w-0 w-full max-w-[640px] lg:flex-1">
            <span
              className="inline-flex items-center gap-2 rounded-full bg-eerieBlack/90
              px-4 py-1.5 font-poppins text-[12px] sm:text-[13px] font-medium
              text-timberWolf">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {personal.role}
            </span>

            <h1
              className={`${styles.heroHeadText} text-eerieBlack font-poppins uppercase mt-5`}>
              Hi, I&apos;m{' '}
              <span
                className="text-gradient-dark sm:text-[90px] text-[50px] font-mova
                font-extrabold uppercase">
                {personal.shortName}
              </span>
            </h1>
            <p className={`${styles.heroSubText} mt-3 text-eerieBlack`}>
              I build AI-powered iOS &amp; Android apps with{' '}
              <Rotator words={ROLES} wordClassName="text-gradient-dark font-semibold" />
            </p>
            <p className="mt-4 max-w-[540px] font-poppins text-[15px] sm:text-[16px] leading-[26px] text-dim">
              4+ years shipping production apps with LLM streaming, AI
              moderation, real-time chat, live video and in-app
              subscriptions to the App Store and Google Play.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#projects"
                  className="btn-shine group inline-flex items-center gap-2 rounded-[10px] bg-accent-gradient
                  px-6 py-3.5 font-beckman text-[16px] font-bold tracking-[1px] text-eerieBlack
                  shadow-[0_10px_30px_-10px_rgba(16,185,129,0.7)] transition hover:brightness-110">
                  VIEW MY WORK
                  <TbArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={personal.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shine inline-flex items-center gap-2 rounded-[10px] border-2 border-eerieBlack
                  px-6 py-3 font-beckman text-[16px] font-bold tracking-[1px] text-eerieBlack
                  transition hover:bg-eerieBlack hover:text-timberWolf">
                  DOWNLOAD CV
                  <TbDownload className="h-5 w-5" />
                </a>
              </Magnetic>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full
                  bg-white/70 text-eerieBlack ring-1 ring-eerieBlack/10 transition
                  hover:-translate-y-0.5 hover:bg-eerieBlack hover:text-accent">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
              <span className="flex items-center gap-1 font-poppins text-[14px] text-dim">
                <TbMapPin className="h-4 w-4" /> {personal.location}
              </span>
            </div>
          </motion.div>

          {/* desktop: fanned phones that tilt with the mouse */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="relative hidden lg:block shrink-0 isolate">
            <div
              aria-hidden
              className="absolute left-1/2 top-1/2 -z-10 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2
              rounded-full bg-accent-gradient opacity-40 blur-[110px] animate-glow-pulse"
            />
            <motion.div
              style={{
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
                transformPerspective: 1200,
              }}>
              <div className="animate-float">
                <HeroPhones />
              </div>
            </motion.div>
          </motion.div>

          {/* phones & tablets: swipeable row */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
            className="lg:hidden">
            <HeroPhonesMobile />
          </motion.div>
        </div>

        <div className="absolute bottom-8 w-full hidden lg:flex justify-center items-center">
          <a href="#about" aria-label="Scroll to about">
            <div
              className="w-[35px] h-[64px] rounded-3xl border-4
              border-dim flex justify-center items-start p-2">
              <motion.div
                animate={{ y: [0, 24, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  repeatType: 'loop',
                }}
                className="w-3 h-3 rounded-full bg-accent mb-1"
              />
            </div>
          </a>
        </div>
      </section>
    </>
  );
};

export default Hero;
