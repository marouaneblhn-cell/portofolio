import { useEffect, useRef } from 'react';
import { Linkedin, Github, Dribbble, ChevronDown } from 'lucide-react';

// Floating icon component
const FloatingIcon = ({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  return (
    <div
      className={`absolute ${className}`}
      style={{
        animation: `float 3s ease-in-out infinite ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

// Design tool icons
const FigmaIcon = () => (
  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#F24E1E] flex items-center justify-center shadow-lg">
    <svg viewBox="0 0 38 57" fill="none" className="w-6 h-9 md:w-7 md:h-10">
      <path d="M19 28.5C19 25.9804 20.0009 23.5641 21.7825 21.7825C23.5641 20.0009 25.9804 19 28.5 19C31.0196 19 33.4359 20.0009 35.2175 21.7825C36.9991 23.5641 38 25.9804 38 28.5C38 31.0196 36.9991 33.4359 35.2175 35.2175C33.4359 36.9991 31.0196 38 28.5 38C25.9804 38 23.5641 36.9991 21.7825 35.2175C20.0009 33.4359 19 31.0196 19 28.5Z" fill="white"/>
      <path d="M0 47.5C0 44.9804 1.00089 42.5641 2.78249 40.7825C4.56408 39.0009 6.98044 38 9.5 38H19V47.5C19 50.0196 17.9991 52.4359 16.2175 54.2175C14.4359 55.9991 12.0196 57 9.5 57C6.98044 57 4.56408 55.9991 2.78249 54.2175C1.00089 52.4359 0 50.0196 0 47.5Z" fill="white"/>
      <path d="M19 0V19H28.5C31.0196 19 33.4359 17.9991 35.2175 16.2175C36.9991 14.4359 38 12.0196 38 9.5C38 6.98044 36.9991 4.56408 35.2175 2.78249C33.4359 1.00089 31.0196 0 28.5 0H19Z" fill="white"/>
      <path d="M0 9.5C0 12.0196 1.00089 14.4359 2.78249 16.2175C4.56408 17.9991 6.98044 19 9.5 19H19V0H9.5C6.98044 0 4.56408 1.00089 2.78249 2.78249C1.00089 4.56408 0 6.98044 0 9.5Z" fill="white"/>
      <path d="M0 28.5C0 31.0196 1.00089 33.4359 2.78249 35.2175C4.56408 36.9991 6.98044 38 9.5 38H19V19H9.5C6.98044 19 4.56408 20.0009 2.78249 21.7825C1.00089 23.5641 0 25.9804 0 28.5Z" fill="white"/>
    </svg>
  </div>
);

const XDIcon = () => (
  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#FF61F6] flex items-center justify-center shadow-lg">
    <span className="text-white font-bold text-lg md:text-xl">Xd</span>
  </div>
);

const SketchIcon = () => (
  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#F7B500] flex items-center justify-center shadow-lg">
    <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7 md:w-8 md:h-8">
      <path d="M12 1.5l9.5 4.5v12L12 23 2.5 18V6L12 1.5z"/>
    </svg>
  </div>
);

const PhotoshopIcon = () => (
  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#31A8FF] flex items-center justify-center shadow-lg">
    <span className="text-white font-bold text-lg md:text-xl">Ps</span>
  </div>
);

const IllustratorIcon = () => (
  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#FF9A00] flex items-center justify-center shadow-lg">
    <span className="text-white font-bold text-lg md:text-xl">Ai</span>
  </div>
);

const InVisionIcon = () => (
  <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#FF3366] flex items-center justify-center shadow-lg">
    <span className="text-white font-bold text-lg md:text-xl">In</span>
  </div>
);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -left-40 top-1/4 w-[500px] h-[500px] rounded-full pulse-glow"
          style={{
            background: 'radial-gradient(circle, rgba(124, 58, 237, 0.4) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute -right-40 bottom-1/4 w-[500px] h-[500px] rounded-full pulse-glow"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)',
            filter: 'blur(60px)',
            animationDelay: '4s',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Available Badge */}
            <div
              className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6 opacity-0"
              style={{ animation: 'fade-in-up 0.6s ease-out forwards' }}
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm text-zinc-300">Available for work</span>
            </div>

            {/* Main Heading */}
            <h1
              className="reveal text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 opacity-0"
              style={{ animation: 'fade-in-up 0.6s ease-out 0.1s forwards' }}
            >
              UX/UI
              <br />
              <span className="gradient-text">Designer</span>
            </h1>

            {/* Description */}
            <p
              className="reveal text-lg md:text-xl text-zinc-400 max-w-xl mx-auto lg:mx-0 mb-8 opacity-0"
              style={{ animation: 'fade-in-up 0.6s ease-out 0.2s forwards' }}
            >
              Creating beautiful, intuitive digital experiences that users love and
              businesses value through strategic design thinking and meticulous
              attention to detail.
            </p>

            {/* CTA Buttons */}
            <div
              className="reveal flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10 opacity-0"
              style={{ animation: 'fade-in-up 0.6s ease-out 0.3s forwards' }}
            >
              <button
                onClick={() => scrollToSection('#projects')}
                className="btn-primary"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-secondary"
              >
                Get in Touch
              </button>
            </div>

            {/* Social Links */}
            <div
              className="reveal flex gap-4 justify-center lg:justify-start opacity-0"
              style={{ animation: 'fade-in-up 0.6s ease-out 0.4s forwards' }}
            >
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-zinc-400 hover:text-white hover:border-purple-500/50 transition-all"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-zinc-400 hover:text-white hover:border-purple-500/50 transition-all"
              >
                <Github size={18} />
              </a>
              <a
                href="https://dribbble.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-zinc-400 hover:text-white hover:border-purple-500/50 transition-all"
              >
                <Dribbble size={18} />
              </a>
            </div>
          </div>

          {/* Right Content - Floating Icons */}
          <div className="relative hidden lg:block h-[500px]">
            <FloatingIcon className="top-0 left-10" delay={0}>
              <FigmaIcon />
            </FloatingIcon>
            <FloatingIcon className="top-20 right-20" delay={0.5}>
              <XDIcon />
            </FloatingIcon>
            <FloatingIcon className="top-40 left-0" delay={1}>
              <SketchIcon />
            </FloatingIcon>
            <FloatingIcon className="top-60 right-10" delay={1.5}>
              <PhotoshopIcon />
            </FloatingIcon>
            <FloatingIcon className="bottom-20 left-20" delay={2}>
              <IllustratorIcon />
            </FloatingIcon>
            <FloatingIcon className="bottom-0 right-32" delay={2.5}>
              <InVisionIcon />
            </FloatingIcon>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 scroll-indicator">
        <button
          onClick={() => scrollToSection('#about')}
          className="text-zinc-500 hover:text-white transition-colors"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
}
