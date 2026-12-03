import { useRef } from 'react';
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from 'react-vertical-timeline-component';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  TbBriefcase,
  TbSchool,
  TbCode,
  TbMapPin,
  TbFileText,
  TbDownload,
} from 'react-icons/tb';
import 'react-vertical-timeline-component/style.min.css';
import { experiences, personal } from '../constants';
import { SectionWrapper } from '../hoc';
import { Magnetic, SectionHeader } from './fx';

const contentStyle = {
  background: 'rgba(255, 255, 255, 0.04)',
  color: '#d4d4d8',
  boxShadow: '0 30px 60px -30px rgba(0, 0, 0, 0.8)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '18px',
  backdropFilter: 'blur(6px)',
};
const arrowStyle = { borderRight: '7px solid rgba(255, 255, 255, 0.12)' };
const iconStyle = { background: '#141414', color: '#10b981' };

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
      contentArrowStyle={arrowStyle}
      date={
        <h3 className="text-taupe text-[18px] font-bold font-beckman">
          {experience.date}
        </h3>
      }
      iconStyle={iconStyle}
      icon={<Icon />}>
      <h3 className="text-timberWolf text-[22px] sm:text-[24px] font-bold font-beckman tracking-[2px]">
        {experience.title}
      </h3>
      <p
        className="text-gradient text-[20px] font-semibold font-overcameBold tracking-[1px]"
        style={{ margin: 0 }}>
        {experience.company_name}
      </p>
      <p
        className="flex items-center gap-1 font-poppins text-[13px] text-taupe"
        style={{ margin: '4px 0 0' }}>
        <TbMapPin className="h-3.5 w-3.5" /> {experience.location}
      </p>

      <ul className="mt-4 list-disc ml-5 space-y-2">
        {experience.points.map((point) => (
          <li
            key={point}
            className="text-silver text-[14px] pl-1 tracking-wide font-poppins leading-[22px] marker:text-accent">
            {point}
          </li>
        ))}
      </ul>

      {experience.chips.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {experience.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full bg-white/[0.07] px-3 py-1 font-poppins text-[12px] text-timberWolf ring-1 ring-white/10">
              {chip}
            </span>
          ))}
        </div>
      )}
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  // The accent line fills in as the timeline scrolls through the viewport.
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <>
      <SectionHeader
        light
        sub="What I've done so far"
        title="Experience."
        className="sm:pl-16 pl-[2rem]"
      />

      <div ref={timelineRef} className="mt-20 flex flex-col">
        <VerticalTimeline className="vertical-timeline-custom-line">
          <motion.div aria-hidden className="timeline-fill" style={{ scaleY }} />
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
            contentArrowStyle={arrowStyle}
            iconStyle={iconStyle}
            icon={<TbFileText />}>
            <Magnetic>
              <a
                href={personal.resume}
                target="_blank"
                rel="noreferrer"
                className="btn-shine inline-flex items-center gap-2 rounded-[10px] bg-accent-gradient
                px-5 py-3 font-beckman text-[16px] sm:text-[18px] font-bold tracking-[1px] text-eerieBlack
                shadow-[0_10px_30px_-10px_rgba(16,185,129,0.7)] transition hover:brightness-110">
                MY RESUME
                <TbDownload className="h-5 w-5" />
              </a>
            </Magnetic>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, 'work');
