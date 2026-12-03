import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TbDownload } from 'react-icons/tb';
import { styles } from '../styles';
import { navLinks, personal } from '../constants';
import { close, menu, avatar } from '../assets';
import { ScrollProgress } from './fx';

const Navbar = () => {
  const [active, setActive] = useState('');
  const [toggle, setToggle] = useState(false);

  // Highlight the nav link of the section currently in view.
  useEffect(() => {
    const sections = navLinks
      .map((n) => document.getElementById(n.id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const link = navLinks.find((n) => n.id === entry.target.id);
            if (link) setActive(link.title);
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = toggle ? 'hidden' : '';
  }, [toggle]);

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-3 fixed
      top-0 z-20 bg-flashWhite/95 backdrop-blur-md border-b border-black/5`}>
      <ScrollProgress className="absolute bottom-[-1px] left-0 right-0" />
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => {
            setActive('');
            window.scrollTo(0, 0);
          }}>
          <img
            src={avatar}
            alt="Mohammad Usman Khan"
            width={44}
            height={44}
            className="sm:w-[44px] sm:h-[44px] w-[40px] h-[40px] rounded-full object-cover
            ring-2 ring-accentDark/80 ring-offset-2 ring-offset-flashWhite"
          />
          <div className="leading-none">
            <p className="font-mova text-[22px] sm:text-[24px] text-eerieBlack uppercase tracking-[2px] whitespace-nowrap">
              Usman Khan
            </p>
            <p className="font-poppins text-[11px] text-dim tracking-[1px] mt-1 whitespace-nowrap hidden xs:block lg:hidden xl:block">
              React Native · Full-Stack · AI
            </p>
          </div>
        </Link>

        <ul className="list-none hidden lg:flex flex-row items-center gap-6 xl:gap-10">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`${
                active === nav.title ? 'text-accentDark' : 'text-eerieBlack'
              } hover:text-accentDark transition-colors text-[17px] xl:text-[19px] font-medium font-mova
                uppercase tracking-[3px] cursor-pointer nav-links`}
              onClick={() => setActive(nav.title)}>
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
          <li>
            <a
              href={personal.resume}
              target="_blank"
              rel="noreferrer"
              className="btn-shine inline-flex items-center gap-2 rounded-[10px] bg-eerieBlack px-4 py-2.5
              font-beckman text-[15px] font-bold tracking-[1px] text-timberWolf
              transition hover:bg-battleGray hover:text-eerieBlack">
              RESUME <TbDownload className="h-4 w-4" />
            </a>
          </li>
        </ul>

        {/* mobile */}
        <div className="lg:hidden flex flex-1 justify-end items-center">
          {toggle ? (
            <div
              className="p-6 bg-flashWhite opacity-[0.98] fixed
                top-0 left-0 w-screen h-[100vh] z-10 menu">
              <div className="flex justify-end">
                <img
                  src={close}
                  alt="close menu"
                  className="w-[22px] h-[22px] object-contain cursor-pointer"
                  onClick={() => setToggle(false)}
                />
              </div>
              <ul className="list-none flex flex-col gap-2 items-start justify-end mt-[6rem]">
                {navLinks.map((nav) => (
                  <li
                    key={nav.id}
                    className={`${
                      active === nav.title ? 'text-gradient-dark' : 'text-eerieBlack'
                    } xs:text-[64px] text-[48px] leading-[1.1] font-bold font-arenq
                      uppercase tracking-[1px] cursor-pointer`}
                    onClick={() => {
                      setToggle(false);
                      setActive(nav.title);
                    }}>
                    <a href={`#${nav.id}`}>{nav.title}</a>
                  </li>
                ))}
              </ul>
              <a
                href={personal.resume}
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex items-center gap-2 rounded-[10px] bg-eerieBlack px-5 py-3
                font-beckman text-[18px] font-bold tracking-[1px] text-timberWolf">
                DOWNLOAD RESUME <TbDownload className="h-5 w-5" />
              </a>
            </div>
          ) : (
            <img
              src={menu}
              alt="open menu"
              className="w-[30px] h-[30px] object-contain cursor-pointer"
              onClick={() => setToggle(true)}
            />
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
