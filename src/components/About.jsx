import { motion } from 'framer-motion';
import {
  TbDeviceMobileCode,
  TbSparkles,
  TbServer2,
  TbBroadcast,
} from 'react-icons/tb';
import { services, stats, personal } from '../constants';
import { portrait } from '../assets';
import { fadeIn } from '../utils/motion';
import { SectionWrapper } from '../hoc';
import { SectionHeader, Tilt, spotlightMove } from './fx';

const serviceIcons = {
  mobile: TbDeviceMobileCode,
  ai: TbSparkles,
  server: TbServer2,
  realtime: TbBroadcast,
};

const ServiceCard = ({ index, title, icon, description }) => {
  const Icon = serviceIcons[icon];
  return (
    <motion.div
      variants={fadeIn('up', 'spring', 0.15 * index, 0.75)}
      className="group w-full rounded-[20px] p-[1px] bg-white/10 hover:bg-accent-gradient
      shadow-card transition-all duration-300 hover:-translate-y-1.5">
      <div
        onMouseMove={spotlightMove}
        className="spotlight bg-jetLight rounded-[19px] py-8 px-7 h-full min-h-[260px] flex flex-col gap-4">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-gradient text-eerieBlack
          shadow-[0_8px_24px_-8px_rgba(16,185,129,0.8)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
          <Icon className="h-8 w-8" />
        </div>
        <h3 className="text-timberWolf text-[20px] font-bold font-poppins">
          {title}
        </h3>
        <p className="text-taupe text-[14px] leading-[23px] font-poppins">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

/* Highlighted phrase inside the intro paragraph */
const Hl = ({ children }) => (
  <span className="font-semibold text-eerieBlack">{children}</span>
);

const Portrait = () => (
  <motion.div
    variants={fadeIn('up', 'spring', 0.2, 1)}
    className="relative mx-auto w-[230px] sm:w-[260px] lg:w-[280px] lg:mx-0 lg:justify-self-end">
    <div
      aria-hidden
      className="absolute -inset-4 rounded-[36px] bg-accent-gradient opacity-35 blur-2xl animate-glow-pulse"
    />
    <Tilt max={9} className="relative">
      <div className="rounded-[28px] bg-accent-gradient p-[3px] shadow-card">
        <img
          src={portrait}
          alt={personal.name}
          width={467}
          height={699}
          className="block aspect-[467/699] w-full rounded-[25px] object-cover"
        />
      </div>
      <div
        className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-eerieBlack
        px-4 py-2 font-poppins text-[13px] text-timberWolf shadow-lg ring-1 ring-white/10">
        <span className="text-gradient font-semibold">{personal.shortName} Khan</span>
        <span className="text-taupe"> · {personal.location.split(',')[0]}</span>
      </div>
    </Tilt>
  </motion.div>
);

const About = () => {
  return (
    <div className="-mt-[6rem]">
      <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">
        <div>
          <SectionHeader sub="Introduction" title="Overview." />
          <motion.p
            variants={fadeIn('', '', 0.1, 1)}
            className="mt-5 text-dim text-[17px] sm:text-[19px] max-w-3xl leading-[32px] font-poppins">
            I&apos;m a <Hl>Senior React Native Developer</Hl> who builds{' '}
            <span className="font-semibold text-gradient-dark">
              AI-powered iOS &amp; Android apps
            </span>{' '}
            &mdash; in React Native and <Hl>Flutter</Hl> &mdash; together with
            the <Hl>Node.js backends</Hl> behind them. Over 4+ years I&apos;ve
            shipped production apps with{' '}
            <Hl>
              LLM streaming, AI moderation, real-time chat, live video and
              in-app subscriptions
            </Hl>
            , owning everything from architecture and native modules to CI/CD
            and <Hl>App Store &amp; Google Play releases</Hl>.
          </motion.p>
        </div>
        <div className="order-first lg:order-none pt-4 lg:pt-0">
          <Portrait />
        </div>
      </div>

      <motion.div
        variants={fadeIn('up', 'spring', 0.2, 0.75)}
        className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="group rounded-2xl border border-black/10 bg-white/60 px-5 py-6 backdrop-blur-sm
            transition duration-300 hover:-translate-y-1 hover:border-accentDark/40 hover:bg-white
            hover:shadow-[0_20px_40px_-20px_rgba(5,150,105,0.45)]">
            <p className="font-beckman text-[40px] sm:text-[48px] font-bold leading-none text-gradient-dark">
              {s.value}
            </p>
            <p className="mt-2 font-poppins text-[13px] sm:text-[14px] text-dim leading-[20px]">
              {s.label}
            </p>
          </div>
        ))}
      </motion.div>

      <div className="mt-14 grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(About, 'about');
