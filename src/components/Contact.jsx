import { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  TbMail,
  TbPhone,
  TbBrandWhatsapp,
  TbBrandLinkedin,
  TbBrandGithub,
  TbMapPin,
  TbDownload,
  TbSend,
  TbArrowUpRight,
} from 'react-icons/tb';
import { styles } from '../styles';
import { SectionWrapper } from '../hoc';
import { fadeIn, slideIn } from '../utils/motion';
import { personal } from '../constants';
import { Magnetic, RevealHeading, spotlightMove } from './fx';

/*
 * Optional EmailJS setup — create a .env file with:
 *   VITE_EMAILJS_SERVICE_ID=...
 *   VITE_EMAILJS_TEMPLATE_ID=...
 *   VITE_EMAILJS_PUBLIC_KEY=...
 * Without these, the form opens the visitor's email app pre-filled instead.
 */
const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const emailjsReady = Boolean(
  EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey
);

const contactItems = [
  {
    icon: TbMail,
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: TbPhone,
    label: 'Phone',
    value: personal.phone,
    href: personal.phoneHref,
  },
  {
    icon: TbBrandWhatsapp,
    label: 'WhatsApp',
    value: 'Message me',
    href: personal.whatsapp,
  },
  {
    icon: TbBrandLinkedin,
    label: 'LinkedIn',
    value: 'in/usman5566',
    href: personal.linkedin,
  },
  {
    icon: TbBrandGithub,
    label: 'GitHub',
    value: 'osmankhan5566',
    href: personal.github,
  },
  {
    icon: TbMapPin,
    label: 'Location',
    value: `${personal.location} · Open to remote`,
  },
];

const inputClass = `bg-eerieBlack py-4 px-6 placeholder:text-taupe text-timberWolf
  rounded-lg outline-none border border-transparent focus:border-white/20 font-medium`;

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({ ok: false, text: 'Please fill in all fields.' });
      return;
    }

    if (!emailjsReady) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name} (${form.email})`
      );
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
      return;
    }

    setLoading(true);
    setStatus(null);
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.name,
          to_name: personal.shortName,
          from_email: form.email,
          to_email: personal.email,
          message: form.message,
        },
        EMAILJS.publicKey
      );
      setStatus({
        ok: true,
        text: 'Thank you! I will get back to you as soon as possible.',
      });
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus({
        ok: false,
        text: `Something went wrong. Please email me directly at ${personal.email}.`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="-mt-[8rem]">
      {/* big call to action */}
      <motion.div
        variants={fadeIn('up', 'spring', 0.1, 0.9)}
        onMouseMove={spotlightMove}
        className="spotlight relative overflow-hidden rounded-[28px] bg-jet ring-1 ring-white/10 px-6 py-12 sm:px-12 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-accent/30 blur-[100px] animate-glow-pulse"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-accent2/20 blur-[100px] animate-glow-pulse"
        />
        <div className="relative">
          <span
            className="inline-flex items-center gap-2 rounded-full bg-emerald-400/10 px-4 py-1.5
            font-poppins text-[13px] font-medium text-emerald-300 ring-1 ring-emerald-400/30">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Available for work
          </span>
          <p className={`${styles.sectionSubTextLight} mt-8`}>Get in touch</p>
          <RevealHeading
            text="Let's build your next app."
            gradientWords={['next', 'app.']}
            className="mt-3 max-w-[900px] font-poppins font-black text-timberWolf text-[38px] xs:text-[44px] sm:text-[60px] lg:text-[76px] leading-[1.05] tracking-[-1px]"
          />
          <p className="mt-6 max-w-[600px] font-poppins text-[16px] sm:text-[18px] leading-[28px] text-taupe">
            Have a mobile app to build, an AI feature to ship or a team that
            needs a senior React Native &amp; Flutter engineer? Let&apos;s
            talk.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <a
                href={`mailto:${personal.email}`}
                className="btn-shine inline-flex items-center gap-2 rounded-[12px] bg-accent-gradient px-6 py-3.5
                font-beckman text-[16px] font-bold tracking-[1px] text-eerieBlack
                shadow-[0_10px_30px_-10px_rgba(16,185,129,0.7)] transition hover:brightness-110">
                <TbMail className="h-5 w-5" /> EMAIL ME
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={personal.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="btn-shine inline-flex items-center gap-2 rounded-[12px] border-2 border-white/20 px-6 py-3
                font-beckman text-[16px] font-bold tracking-[1px] text-timberWolf transition hover:border-white/50 hover:bg-white/5">
                <TbBrandWhatsapp className="h-5 w-5" /> WHATSAPP
                <TbArrowUpRight className="h-4 w-4 opacity-60" />
              </a>
            </Magnetic>
          </div>
        </div>
      </motion.div>

      <div className="mt-8 xl:flex-row flex-col flex gap-8 overflow-hidden">
      <motion.div
        variants={slideIn('left', 'tween', 0.2, 1)}
        className="flex-1 bg-jet p-8 rounded-2xl ring-1 ring-white/10">
        <h3 className="font-beckman text-[28px] sm:text-[32px] font-bold tracking-[1px] text-timberWolf">
          Send a message
        </h3>
        <p className="mt-2 font-poppins text-[15px] leading-[25px] text-taupe max-w-[520px]">
          Tell me about your project or role and I&apos;ll get back to you.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col gap-6 font-poppins">
          <label className="flex flex-col">
            <span className="text-timberWolf font-medium mb-4">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              className={inputClass}
            />
          </label>
          <label className="flex flex-col">
            <span className="text-timberWolf font-medium mb-4">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email?"
              className={inputClass}
            />
          </label>
          <label className="flex flex-col">
            <span className="text-timberWolf font-medium mb-4">
              Your Message
            </span>
            <textarea
              rows="6"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project or role"
              className={`${inputClass} resize-none`}
            />
          </label>

          <div className="flex flex-wrap items-center gap-4">
            <Magnetic>
              <button
                type="submit"
                disabled={loading}
                className="btn-shine inline-flex items-center justify-center gap-3 rounded-[10px] bg-accent-gradient
                px-7 py-3.5 font-beckman text-[17px] sm:text-[19px] font-bold tracking-[1px] text-eerieBlack
                shadow-[0_10px_30px_-10px_rgba(16,185,129,0.7)] transition hover:brightness-110 disabled:opacity-60">
                {loading ? 'SENDING' : 'SEND'}
                <TbSend className="h-5 w-5" />
              </button>
            </Magnetic>
            {status && (
              <p
                className={`text-[14px] ${
                  status.ok ? 'text-emerald-400' : 'text-red-400'
                }`}>
                {status.text}
              </p>
            )}
          </div>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn('right', 'tween', 0.2, 1)}
        className="xl:w-[420px] bg-jet p-8 rounded-2xl flex flex-col ring-1 ring-white/10">
        <h4 className="font-beckman text-[26px] font-bold tracking-[1px] text-timberWolf">
          Let&apos;s work together
        </h4>
        <p className="mt-2 font-poppins text-[14px] leading-[22px] text-taupe">
          Available for full-time roles and freelance projects &mdash; mobile,
          full-stack and AI.
        </p>

        <ul className="mt-8 flex flex-col gap-3">
          {contactItems.map(({ icon: Icon, label, value, href }) => {
            const inner = (
              <>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-poppins text-[11px] uppercase tracking-[1.5px] text-taupe">
                    {label}
                  </span>
                  <span className="block truncate font-poppins text-[15px] text-timberWolf">
                    {value}
                  </span>
                </span>
              </>
            );
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-4 rounded-xl p-2 -m-2 transition hover:bg-white/[0.05]">
                    {inner}
                  </a>
                ) : (
                  <div className="flex items-center gap-4 p-2 -m-2">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>

        <a
          href={personal.resume}
          target="_blank"
          rel="noreferrer"
          className="mt-auto pt-8">
          <span
            className="btn-shine flex items-center justify-center gap-2 rounded-[10px] bg-timberWolf px-5 py-3.5
            font-beckman text-[17px] font-bold tracking-[1px] text-eerieBlack transition hover:bg-white">
            DOWNLOAD RESUME <TbDownload className="h-5 w-5" />
          </span>
        </a>
      </motion.div>
      </div>
    </div>
  );
};

export default SectionWrapper(Contact, 'contact');
