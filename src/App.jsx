import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import {
  About,
  Contact,
  Experience,
  Hero,
  Navbar,
  Tech,
  Projects,
  Footer,
} from './components';
import { SmoothScroll } from './components/fx';

const App = () => {
  return (
    <BrowserRouter>
      {/* reducedMotion="user": honour the OS "reduce motion" setting */}
      <MotionConfig reducedMotion="user">
        <SmoothScroll />
        <div className="relative z-0">
          <div>
            <Navbar />
            <Hero />
          </div>

          <div className="bg-about bg-cover bg-center bg-no-repeat">
            <About />
          </div>

          <div className="bg-tech bg-cover bg-center bg-no-repeat pb-10">
            <Tech />
          </div>

          <Projects />

          <div className="relative overflow-hidden bg-night">
            {/* soft accent glows behind the timeline */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-64 -left-64 h-[760px] w-[760px] glow-emerald"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-40 -right-64 h-[760px] w-[760px] glow-cyan"
            />
            <Experience />
          </div>

          <div className="relative z-0">
            <Contact />
          </div>
          <Footer />
        </div>
      </MotionConfig>
    </BrowserRouter>
  );
};

export default App;
