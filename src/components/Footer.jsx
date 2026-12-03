import { TbBrandGithub, TbBrandLinkedin, TbMail } from 'react-icons/tb';
import { personal, navLinks } from '../constants';

const Footer = () => (
  <footer className="border-t border-white/10 bg-night">
    <div className="max-w-7xl mx-auto sm:px-16 px-6 py-10 flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
      <div>
        <p className="font-mova text-[22px] uppercase tracking-[2px] text-gradient">
          {personal.name}
        </p>
        <p className="mt-1 font-poppins text-[13px] text-taupe">
          {personal.role} · {personal.location}
        </p>
      </div>
      <ul className="flex flex-wrap gap-6 font-poppins text-[14px] text-taupe">
        {navLinks.map((n) => (
          <li key={n.id}>
            <a href={`#${n.id}`} className="hover:text-accent transition">
              {n.title}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex gap-3">
        {[
          { href: personal.github, icon: TbBrandGithub, label: 'GitHub' },
          { href: personal.linkedin, icon: TbBrandLinkedin, label: 'LinkedIn' },
          { href: `mailto:${personal.email}`, icon: TbMail, label: 'Email' },
        ].map(({ href, icon: Icon, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.07] text-timberWolf transition hover:-translate-y-0.5 hover:bg-accent-gradient hover:text-eerieBlack">
            <Icon className="h-5 w-5" />
          </a>
        ))}
      </div>
    </div>
    <p className="pb-8 text-center font-poppins text-[12px] text-taupe/70">
      © {new Date().getFullYear()} {personal.name}. Built with React, Three.js
      &amp; Framer Motion.
    </p>
  </footer>
);

export default Footer;
