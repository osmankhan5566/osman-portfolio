import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import { motion } from 'framer-motion';
import { TbBriefcase, TbSchool, TbCode, TbMapPin } from 'react-icons/tb';
import 'react-vertical-timeline-component/style.min.css';
import { styles } from '../styles';
import { experiences, personal } from '../constants';
import { SectionWrapper } from '../hoc';
import { download, downloadHover, resume } from '../assets';
import { textVariant } from '../utils/motion';

const contentStyle = {
  background: '#eaeaec',
  color: '#292929',
  boxShadow:
    'rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
  borderRadius: '18px',
};

const kindIcon = (experience) => {
  if (experience.kind === 'education') return TbSchool;
  if (experience.company_name === 'Independent') return TbCode;
  return TbBriefcase;
};

const ExperienceCard = ({ experience }) => {
  const Icon = kindIcon(experience);
  return (
    <VerticalTimelineElement
      contentStyle={contentStyle}
      contentArrowStyle={{ borderRight: '7px solid  #232631' }}
      date={
        <h3 className="text-battleGray text-[18px] font-bold font-beckman">
          {experience.date}
        </h3>
      }
      iconStyle={{ background: '#333333', color: '#e6e6e9' }}
      icon={<Icon />}>
      <h3 className="text-jetLight text-[22px] sm:text-[24px] font-bold font-beckman tracking-[2px]">
        {experience.title}
      </h3>
      <p
        className="text-taupe text-[20px] font-semibold font-overcameBold tracking-[1px]"
        style={{ margin: 0 }}>
        {experience.company_name}
      </p>
      <p
        className="flex items-center gap-1 font-poppins text-[13px] text-dim"
        style={{ margin: '4px 0 0' }}>
        <TbMapPin className="h-3.5 w-3.5" /> {experience.location}
      </p>

      <ul className="mt-4 list-disc ml-5 space-y-2">
        {experience.points.map((point) => (
          <li
            key={point}
            className="text-jetLight text-[14px] pl-1 tracking-wide font-poppins leading-[22px]">
            {point}
          </li>
        ))}
      </ul>

      {experience.chips.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {experience.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full bg-jetLight px-3 py-1 font-poppins text-[12px] text-timberWolf">
              {chip}
            </span>
          ))}
        </div>
      )}
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} sm:pl-16 pl-[2rem]`}>
          What I&apos;ve done so far
        </p>
        <h2 className={`${styles.sectionHeadText} sm:pl-16 pl-[2rem]`}>
          Experience.
        </h2>
      </motion.div>

      <div className="mt-20 flex flex-col">
        <VerticalTimeline className="vertical-timeline-custom-line">
          {experiences.map((experience) => (
            <ExperienceCard
              key={`${experience.title}-${experience.company_name}`}
              experience={experience}
            />
          ))}
          <VerticalTimelineElement
            contentStyle={{
              ...contentStyle,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            contentArrowStyle={{ borderRight: '7px solid  #232631' }}
            iconStyle={{ background: '#333333' }}
            icon={
              <div className="flex justify-center items-center w-full h-full">
                <img
                  src={resume}
                  alt="resume"
                  className="w-[45%] h-[45%] object-contain"
                />
              </div>
            }>
            <a
              href={personal.resume}
              target="_blank"
              rel="noreferrer"
              className="live-demo flex justify-between
              sm:text-[18px] text-[14px] text-timberWolf
              font-bold font-beckman items-center py-5 pl-3 pr-3
              whitespace-nowrap gap-1 sm:w-[148px] sm:h-[58px]
              w-[125px] h-[46px] rounded-[10px] bg-jetLight
              hover:bg-battleGray
              hover:text-eerieBlack transition duration-[0.2s]
              ease-in-out"
              onMouseOver={() => {
                document
                  .querySelector('.download-btn')
                  .setAttribute('src', downloadHover);
              }}
              onMouseOut={() => {
                document
                  .querySelector('.download-btn')
                  .setAttribute('src', download);
              }}>
              MY RESUME
              <img
                src={download}
                alt="download"
                className="download-btn sm:w-[26px] sm:h-[26px]
                w-[23px] h-[23px] object-contain"
              />
            </a>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, 'work');
