import { motion } from 'framer-motion';
import {
  TbDeviceMobileCode,
  TbSparkles,
  TbServer2,
  TbBroadcast,
} from 'react-icons/tb';
import { styles } from '../styles';
import { services, stats } from '../constants';
import { fadeIn, textVariant } from '../utils/motion';
import { SectionWrapper } from '../hoc';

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
      variants={fadeIn('right', 'spring', 0.3 * index, 0.75)}
      className="w-full card-gradient p-[1px] rounded-[20px] shadow-card">
      <div
        className="bg-jetLight rounded-[20px] py-8 px-7 h-full min-h-[260px]
        flex flex-col gap-4 transition duration-300 hover:-translate-y-1">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-timberWolf">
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

const About = () => {
  return (
    <div className="-mt-[6rem]">
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn('', '', 0.1, 1)}
        className="mt-4 text-dim text-[17px] sm:text-[18px] max-w-3xl leading-[30px] font-poppins">
        I&apos;m a Senior React Native Developer with 4+ years building and
        shipping cross-platform iOS and Android apps in React Native, Expo and
        TypeScript &mdash; plus full-stack experience with Node.js, Express,
        NestJS, Next.js and MongoDB. I&apos;ve delivered production apps with AI
        features (LLM streaming, AI content moderation, natural-language search,
        computer-vision scanning), real-time chat, live video, in-app purchases
        and subscriptions. I care about clean app architecture, performance,
        native modules, CI/CD with EAS and Fastlane, and smooth App Store and
        Google Play releases.
      </motion.p>

      <motion.div
        variants={fadeIn('up', 'spring', 0.2, 0.75)}
        className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-black/10 bg-white/60 px-5 py-6">
            <p className="font-beckman text-[40px] sm:text-[48px] font-bold leading-none text-eerieBlack">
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
