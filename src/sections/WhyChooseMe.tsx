import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { whyChooseMeConfig } from '../config';
import { HeroEchoLights } from '../components/HeroEchoLights';
import { SectionFlowLayers } from '../components/SectionFlowLayers';
import { GooeyText } from '@/components/ui/gooey-text-morphing';

gsap.registerPlugin(ScrollTrigger);

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
  shouldAnimate: boolean;
}

function Counter({ end, suffix = '', duration = 2, shouldAnimate }: CounterProps) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  useEffect(() => {
    if (!shouldAnimate) return;

    const startTime = Date.now();
    const endTime = startTime + duration * 1000;

    const updateCount = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / (duration * 1000), 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const newCount = Math.floor(easeProgress * end);

      if (newCount !== countRef.current) {
        countRef.current = newCount;
        setCount(newCount);
      }

      if (now < endTime) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(updateCount);
  }, [end, duration, shouldAnimate]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function WhyChooseMe() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gooeyRef = useRef<HTMLDivElement>(null);
  const statsGridRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const [shouldAnimateStats, setShouldAnimateStats] = useState(false);

  const coveragePillars = [
    ...whyChooseMeConfig.featureCards.map((card) => ({
      title: card.title,
      description: card.description,
    })),
    ...(whyChooseMeConfig.wideTitle || whyChooseMeConfig.wideDescription
      ? [
          {
            title: whyChooseMeConfig.wideTitle || 'Cobertura regional',
            description: whyChooseMeConfig.wideDescription,
          },
        ]
      : []),
  ];

  const gooeyMessages = [
    `${whyChooseMeConfig.titleRegular} ${whyChooseMeConfig.titleItalic}`,
    'Fibra premium com estabilidade real',
    'Conexão forte para toda a rotina',
  ];

  if (!whyChooseMeConfig.titleRegular && whyChooseMeConfig.stats.length === 0 && coveragePillars.length === 0) return null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: headerRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            headerRef.current,
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
          );
        },
        once: true,
      });

      ScrollTrigger.create({
        trigger: gooeyRef.current,
        start: 'top 88%',
        onEnter: () => {
          gsap.fromTo(
            gooeyRef.current,
            { y: 26, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.92, ease: 'power3.out', delay: 0.18 }
          );
        },
        once: true,
      });

      const statCards = statsGridRef.current?.querySelectorAll('.coverage-premium-card');
      if (statCards && statCards.length > 0) {
        ScrollTrigger.create({
          trigger: statsGridRef.current,
          start: 'top 82%',
          onEnter: () => {
            gsap.fromTo(
              statCards,
              { y: 58, opacity: 0, scale: 0.96 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.95,
                ease: 'power3.out',
                stagger: 0.12,
              }
            );
          },
          once: true,
        });
      }

      const pillars = pillarsRef.current?.querySelectorAll('.coverage-pillar-card');
      if (pillars && pillars.length > 0) {
        ScrollTrigger.create({
          trigger: pillarsRef.current,
          start: 'top 85%',
          onEnter: () => {
            gsap.fromTo(
              pillars,
              { y: 42, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.84, ease: 'power3.out', stagger: 0.1, delay: 0.1 }
            );
          },
          once: true,
        });
      }

      ScrollTrigger.create({
        trigger: statsGridRef.current,
        start: 'top 75%',
        onEnter: () => {
          setShouldAnimateStats(true);
        },
        once: true,
      });

      const spotlight = sectionRef.current?.querySelector('.coverage-spotlight');
      if (spotlight) {
        gsap.fromTo(
          spotlight,
          { scale: 0.96, opacity: 0.2 },
          {
            scale: 1.16,
            opacity: 0.56,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.4,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cobertura"
      className="section-surface section-surface-hero section-glow-hero relative w-full py-24 md:py-32"
    >
      <SectionFlowLayers from="sky" to="hero" />
      <HeroEchoLights variant="strong" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#052A77]/16 via-[#0A4BD4]/24 to-[#0A56F6]/30" />
      <div className="coverage-spotlight absolute -top-20 left-1/2 -translate-x-1/2 w-[90vw] h-[24rem] rounded-full bg-[#8FDFFF]/24 blur-[68px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div ref={headerRef} className="text-center mb-16 md:mb-20 opacity-0">
          <p className="section-kicker section-kicker-inverse">
            {whyChooseMeConfig.subtitle}
          </p>
          <h2 className="coverage-main-title">
            <span>{whyChooseMeConfig.titleRegular}</span>{' '}
            <span className="coverage-main-title-accent">{whyChooseMeConfig.titleItalic}</span>
          </h2>
          <div ref={gooeyRef} className="coverage-gooey-wrap opacity-0">
            <GooeyText
              texts={gooeyMessages}
              morphTime={1.15}
              cooldownTime={0.85}
              className="w-full h-[4.8rem] md:h-[6.2rem]"
              textClassName="coverage-gooey-text"
            />
          </div>
        </div>

        {whyChooseMeConfig.statsLabel && (
          <p className="coverage-stats-label">
            {whyChooseMeConfig.statsLabel}
          </p>
        )}

        <div ref={statsGridRef} className="coverage-stats-grid">
          {whyChooseMeConfig.stats.map((stat, index) => (
            <article key={index} className="coverage-premium-card opacity-0">
              <p className="coverage-stat-value">
                <Counter
                  end={stat.value}
                  suffix={stat.suffix}
                  shouldAnimate={shouldAnimateStats}
                />
              </p>
              <p className="coverage-stat-label">{stat.label}</p>
            </article>
          ))}
        </div>

        {coveragePillars.length > 0 && (
          <div ref={pillarsRef} className="coverage-pillars-grid">
            {coveragePillars.map((pillar, index) => (
              <article key={`${pillar.title}-${index}`} className="coverage-pillar-card opacity-0">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
