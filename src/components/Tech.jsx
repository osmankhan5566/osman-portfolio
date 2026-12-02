import { motion } from 'framer-motion';
import { BallCanvas } from './canvas';
import SafeCanvas from './canvas/SafeCanvas';
import { SectionWrapper } from '../hoc';
import { technologies, skillGroups } from '../constants';
import { styles } from '../styles';
import { fadeIn, textVariant } from '../utils/motion';

const Tech = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubTextLight}>My skills</p>
        <h2 className={styles.sectionHeadTextLight}>Technologies.</h2>
      </motion.div>

      <div className="hidden sm:flex flex-wrap justify-center gap-10 mt-14">
        {technologies.map((technology) => (
          <div
            className="w-28 flex flex-col items-center"
            key={technology.name}
            title={technology.name}>
            <div className="w-28 h-28">
              <SafeCanvas
                fallback={
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[#3d3d3d]">
                    <img
                      src={technology.icon}
                      alt={technology.name}
                      className="h-1/2 w-1/2 object-contain"
                    />
                  </div>
                }>
                <BallCanvas icon={technology.icon} />
              </SafeCanvas>
            </div>
            <p className="mt-1 text-center font-poppins text-[12px] text-taupe">
              {technology.name}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid md:grid-cols-2 gap-5">
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.title}
            variants={fadeIn('up', 'spring', i * 0.08, 0.6)}
            className="rounded-2xl bg-white/[0.04] ring-1 ring-white/10 p-6 backdrop-blur-sm">
            <h3 className="font-beckman text-[20px] font-bold tracking-[1px] text-timberWolf uppercase">
              {group.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-white/[0.07] px-3 py-1.5 font-poppins text-[13px] text-silver ring-1 ring-white/10">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, 'skills');
