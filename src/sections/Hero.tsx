import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { heroConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<HTMLDivElement>(null);
  const overlayTextRef = useRef<HTMLDivElement>(null);
  const overlayParts = heroConfig.overlayText.split(' no ');
  const overlayLead = overlayParts[0] || heroConfig.overlayText;
  const overlayRegion = overlayParts.length > 1 ? `no ${overlayParts.slice(1).join(' no ')}` : '';

  if (!heroConfig.backgroundText && !heroConfig.heroImage && heroConfig.navLinks.length === 0) return null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Store ScrollTrigger instances for cleanup
      const triggers: ScrollTrigger[] = [];

      // Parallax effect for main text
      const textTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          if (textRef.current) {
            gsap.set(textRef.current, { yPercent: self.progress * 50 });
          }
        },
      });
      triggers.push(textTrigger);

      // Parallax effect for model (slower movement = appears closer)
      const modelTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          if (modelRef.current) {
            gsap.set(modelRef.current, { yPercent: self.progress * 20 });
          }
        },
      });
      triggers.push(modelTrigger);

      // Fade out overlay text faster
      const overlayTrigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '30% top',
        scrub: 1,
        onUpdate: (self) => {
          if (overlayTextRef.current) {
            gsap.set(overlayTextRef.current, { opacity: 1 - self.progress });
          }
        },
      });
      triggers.push(overlayTrigger);

      // Cleanup function
      return () => {
        triggers.forEach((trigger) => trigger.kill());
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="section-surface section-surface-hero section-glow-hero relative min-h-screen w-full flex items-center justify-center"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#07318A]/12 via-transparent to-[#66CCFF]/14" />
      <div className="absolute -top-28 right-[-3rem] h-64 w-64 rounded-full bg-[#66CCFF]/22 blur-[80px]" />
      <div className="absolute bottom-[-7rem] left-[-3rem] h-72 w-72 rounded-full bg-[#89DBFF]/26 blur-[95px]" />

      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div
        ref={textRef}
        className="absolute inset-0 flex items-center justify-center will-change-transform"
      >
        <h1 className="text-[18vw] md:text-[15vw] lg:text-[14vw] font-sans font-extrabold text-white/18 tracking-[-0.07em] leading-none select-none whitespace-nowrap">
          {heroConfig.backgroundText}
        </h1>
      </div>

      {heroConfig.heroImage && (
        <div
          ref={modelRef}
          className="absolute inset-0 flex items-end justify-center will-change-transform"
        >
          <div className="relative w-[46vw] md:w-[34vw] lg:w-[26vw] min-w-[220px] max-w-[430px]">
            <img
              src={heroConfig.heroImage}
              alt={heroConfig.heroImageAlt}
              className="w-full h-auto object-contain drop-shadow-[0_30px_60px_rgba(0,28,84,0.45)]"
              loading="eager"
            />
            <div className="absolute -inset-x-8 bottom-6 h-16 rounded-full bg-[#66CCFF]/35 blur-2xl" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0047B6] to-transparent" />
          </div>
        </div>
      )}

      {heroConfig.overlayText && (
        <div
          ref={overlayTextRef}
          className="absolute bottom-[12%] right-[6%] md:right-[11%] max-w-[300px] md:max-w-[390px] will-change-transform"
        >
          <div className="hero-callout">
            <p className="hero-callout-kicker">Conexão premium</p>
            <p className="hero-callout-title">
              {overlayLead}
              {overlayRegion && <span className="hero-callout-title-accent">{overlayRegion}</span>}
            </p>
          </div>
        </div>
      )}

      <nav className="absolute top-0 left-0 right-0 px-6 md:px-12 py-6 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="inline-flex items-center justify-center"
          aria-label={`Ir para o início - ${heroConfig.brandName}`}
        >
          <img
            src="/logoconnect.png"
            alt={`Logo ${heroConfig.brandName}`}
            className="h-8 sm:h-9 md:h-10 w-auto object-contain saturate-150 contrast-125 brightness-110 drop-shadow-[0_10px_24px_rgba(7,40,117,0.55)]"
            loading="eager"
          />
        </a>
        {heroConfig.navLinks.length > 0 && (
          <div className="hidden md:flex items-center gap-7 text-white/85 text-sm geist-mono">
            {heroConfig.navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#8AD8FF] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
        <button className="md:hidden text-white" aria-label="Abrir menu de navegação">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>
    </section>
  );
}
