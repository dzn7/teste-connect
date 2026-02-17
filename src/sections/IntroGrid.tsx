import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Rocket, ShieldCheck, Wifi, type LucideIcon } from 'lucide-react';
import { introGridConfig } from '../config';
import { HeroEchoLights } from '../components/HeroEchoLights';
import { SectionHeading } from '../components/SectionHeading';
import { SectionFlowLayers } from '../components/SectionFlowLayers';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, LucideIcon> = {
  Wifi,
  ShieldCheck,
  Rocket,
};

export function IntroGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef<HTMLDivElement>(null);

  if (!introGridConfig.titleLine1 && introGridConfig.benefits.length === 0) return null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: headerRef.current,
        start: 'top 84%',
        onEnter: () => {
          gsap.fromTo(
            headerRef.current,
            { y: 56, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
          );
        },
        once: true,
      });

      const cards = cardsRef.current?.querySelectorAll('.intro-identity-card');
      if (cards && cards.length > 0) {
        ScrollTrigger.create({
          trigger: cardsRef.current,
          start: 'top 84%',
          onEnter: () => {
            gsap.fromTo(
              cards,
              { y: 64, opacity: 0, scale: 0.96 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.95,
                ease: 'power3.out',
                stagger: 0.13,
              }
            );
          },
          once: true,
        });

        const orbs = cardsRef.current?.querySelectorAll('.intro-icon-orb');
        if (orbs && orbs.length > 0) {
          gsap.to(orbs, {
            scale: 1.08,
            repeat: -1,
            yoyo: true,
            duration: 1.9,
            ease: 'sine.inOut',
            stagger: 0.18,
          });
        }
      }

      ScrollTrigger.create({
        trigger: accentRef.current,
        start: 'top 92%',
        onEnter: () => {
          gsap.fromTo(
            accentRef.current,
            { y: 24, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' }
          );
        },
        once: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="section-surface section-surface-hero section-glow-hero relative w-full py-24 md:py-32"
    >
      <SectionFlowLayers from="hero" to="sky" />
      <HeroEchoLights variant="strong" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#07318A]/16 via-[#093791]/24 to-[#0A56F6]/26" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div ref={headerRef} className="opacity-0">
          <SectionHeading
            subtitle={introGridConfig.subtitle}
            title={introGridConfig.titleLine1}
            accent={introGridConfig.titleLine2}
            align="center"
            inverse
            className="max-w-3xl mx-auto"
          />

          <p className="section-copy section-copy-inverse text-center max-w-2xl mx-auto mt-6">
            {introGridConfig.description}
          </p>
        </div>

        <div ref={cardsRef} className="mt-12 grid md:grid-cols-3 gap-6 md:gap-7">
          {introGridConfig.benefits.map((benefit) => {
            const Icon = iconMap[benefit.iconName] || Wifi;
            return (
              <article
                key={benefit.title}
                className="intro-identity-card opacity-0 rounded-2xl border border-white/20 bg-white/[0.06] backdrop-blur-[2px] p-6 md:p-7 shadow-[0_20px_40px_rgba(4,20,58,0.4)]"
              >
                <div className="intro-icon-orb h-12 w-12 rounded-2xl bg-gradient-to-br from-[#A8E7FF]/90 to-[#5A99FF]/75 border border-white/35 flex items-center justify-center shadow-[0_12px_24px_rgba(63,146,255,0.4)]">
                  <Icon className="w-6 h-6 text-[#072667]" strokeWidth={1.9} />
                </div>

                <h3 className="mt-5 text-xl text-white font-sans font-semibold tracking-tight">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-white/80 geist-body text-sm md:text-[0.96rem] leading-relaxed">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>

        <div ref={accentRef} className="mt-10 flex justify-center opacity-0">
          <p className="section-kicker section-kicker-inverse !mb-0">
            {introGridConfig.accentText}
          </p>
        </div>
      </div>
    </section>
  );
}
