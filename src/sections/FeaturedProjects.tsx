import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { featuredProjectsConfig, type Project } from '../config';
import { SectionHeading } from '../components/SectionHeading';
import { HeroEchoLights } from '../components/HeroEchoLights';
import { SectionFlowLayers } from '../components/SectionFlowLayers';
import { ThreePlanBackdrop } from '../components/ThreePlanBackdrop';
import { AnimatedShinyText } from '@/components/ui/animated-shiny-text';
import { ConnectCtaButton } from '@/components/ui/connect-cta-button';

gsap.registerPlugin(ScrollTrigger);

interface PriceSplit {
  value: string;
  recurrence: string;
}

const featuresBySpeed: Record<number, string[]> = {
  700: ['Instalação gratuita', 'Roteador incluso', 'Suporte local 24h'],
  800: ['Instalação gratuita', 'Wi-Fi para muitos dispositivos', 'Prioridade no atendimento'],
  900: ['Instalação gratuita', 'Roteador dual-band incluso', 'Performance premium sem fidelidade'],
};
const defaultFeatures = featuresBySpeed[700];

const appLogoMap: Record<string, { src: string; alt: string }> = {
  paramount: { src: '/Paramount_Plus.svg', alt: 'Paramount Plus' },
  watch: { src: '/watch.png', alt: 'Watch' },
};

function splitPrice(rawPrice: string): PriceSplit {
  const [value, recurrence] = rawPrice.split('/');
  return {
    value: value.trim(),
    recurrence: recurrence ? `/${recurrence.trim()}` : '/mês',
  };
}

function extractSpeed(title: string): string {
  const speedValue = extractSpeedValue(title);
  if (speedValue === 0) return 'Conexão premium';
  const match = title.match(/(mega|mb|giga|gb)/i);
  if (!match) return `${speedValue} Mb`;
  const unit = /giga|gb/i.test(match[1]) ? 'Giga' : 'Mb';
  return `${speedValue} ${unit}`;
}

function extractSpeedValue(title: string): number {
  const match = title.match(/(\d+)\s*(mega|mb|giga|gb)/i);
  return match ? Number(match[1]) : 0;
}

function orderShowcasePlans(projects: Project[]): Project[] {
  if (projects.length !== 3) return projects;

  const sorted = [...projects].sort(
    (left, right) => extractSpeedValue(left.title) - extractSpeedValue(right.title)
  );
  const mostExpensive = sorted[2];
  return [sorted[0], mostExpensive, sorted[1]];
}

export function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const plansRef = useRef<HTMLDivElement>(null);
  const showcasePlans = orderShowcasePlans(featuredProjectsConfig.projects.slice(0, 3));

  if (!featuredProjectsConfig.titleRegular && showcasePlans.length === 0) return null;

  useEffect(() => {
    const pointerCleanups: Array<() => void> = [];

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

      const cards = plansRef.current?.querySelectorAll('.plan-icon-card');
      if (cards && cards.length > 0) {
        ScrollTrigger.create({
          trigger: plansRef.current,
          start: 'top 84%',
          onEnter: () => {
            gsap.fromTo(
              cards,
              { y: 72, opacity: 0, scale: 0.96, rotateX: -10 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                rotateX: 0,
                duration: 1.1,
                ease: 'power3.out',
                stagger: 0.13,
              }
            );
          },
          once: true,
        });

        cards.forEach((card, index) => {
          const lightBar = card.querySelector('.plan-light-bar');
          const checks = card.querySelectorAll('.plan-check');
          const logos = card.querySelectorAll('.stream-app-logo-inline');
          const shimmer = card.querySelector('.plan-hover-glow');

          if (lightBar) {
            gsap.fromTo(
              lightBar,
              { xPercent: -130, opacity: 0.24 },
              {
                xPercent: 160,
                opacity: 0.9,
                repeat: -1,
                duration: 2.4,
                ease: 'none',
                delay: index * 0.28,
              }
            );
          }

          if (checks.length > 0) {
            gsap.fromTo(
              checks,
              { scale: 0.2, opacity: 0, transformOrigin: '50% 50%' },
              {
                scale: 1,
                opacity: 1,
                duration: 0.38,
                ease: 'back.out(2.2)',
                stagger: 0.06,
                delay: 0.4 + index * 0.06,
              }
            );
          }

          if (logos.length > 0) {
            gsap.fromTo(
              logos,
              { y: 10, opacity: 0, scale: 0.94 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.48,
                ease: 'power3.out',
                stagger: 0.08,
                delay: 0.65 + index * 0.06,
              }
            );
          }

          if (shimmer) {
            gsap.to(shimmer, {
              xPercent: 130,
              repeat: -1,
              yoyo: true,
              duration: 2.9,
              ease: 'sine.inOut',
              delay: index * 0.14,
            });
          }

          const onMouseMove = (event: Event) => {
            const mouseEvent = event as MouseEvent;
            const rect = card.getBoundingClientRect();
            const px = (mouseEvent.clientX - rect.left) / rect.width;
            const py = (mouseEvent.clientY - rect.top) / rect.height;
            const rotateY = (px - 0.5) * 7.5;
            const rotateX = (0.5 - py) * 7.5;

            gsap.to(card, {
              rotateY,
              rotateX,
              transformPerspective: 1000,
              transformOrigin: 'center center',
              duration: 0.34,
              ease: 'power2.out',
            });
          };

          const onMouseLeave = () => {
            gsap.to(card, {
              rotateY: 0,
              rotateX: 0,
              duration: 0.42,
              ease: 'power3.out',
            });
          };

          card.addEventListener('mousemove', onMouseMove);
          card.addEventListener('mouseleave', onMouseLeave);
          pointerCleanups.push(() => {
            card.removeEventListener('mousemove', onMouseMove);
            card.removeEventListener('mouseleave', onMouseLeave);
          });

          ScrollTrigger.create({
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            onLeave: () => onMouseLeave(),
          });
        });
      }
    }, sectionRef);

    return () => {
      pointerCleanups.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="planos"
      className="section-surface section-surface-hero section-glow-hero relative w-full py-24 md:py-32"
    >
      <SectionFlowLayers from="turquoise" to="sky" />
      <HeroEchoLights variant="strong" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#062B78]/15 via-[#072E82]/20 to-[#0A56F6]/25" />
      <ThreePlanBackdrop className="absolute inset-0 pointer-events-none z-[0]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-16 opacity-0"
        >
          <SectionHeading
            subtitle={featuredProjectsConfig.subtitle}
            title={featuredProjectsConfig.titleRegular}
            accent={featuredProjectsConfig.titleItalic}
            inverse
          />

          {featuredProjectsConfig.viewAllText && (
            <a
              href={featuredProjectsConfig.viewAllHref || '#contato'}
              className="inline-flex items-center gap-2 text-white/82 hover:text-[#A8E5FF] text-sm geist-mono transition-colors duration-300 group"
            >
              <AnimatedShinyText
                speedMs={2200}
                className="text-[0.82rem] tracking-[0.08em] uppercase"
              >
                {featuredProjectsConfig.viewAllText}
              </AnimatedShinyText>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
            </a>
          )}
        </div>

        <div className="plan-center-aura" aria-hidden="true" />

        <div ref={plansRef} className="plan-icon-grid">
          {showcasePlans.map((project, index) => {
            const speed = extractSpeed(project.title);
            const speedValue = extractSpeedValue(project.title);
            const price = splitPrice(project.year);
            const features = featuresBySpeed[speedValue] || defaultFeatures;
            const isFeatured = index === 1;

            return (
              <article
                key={project.id}
                className={`plan-icon-card opacity-0 ${isFeatured ? 'plan-icon-card-featured' : ''}`}
              >
                <span className="plan-light-bar" aria-hidden="true" />
                <span className="plan-hover-glow" aria-hidden="true" />

                <p className="plan-speed-mark">{speed}</p>
                <p className="plan-price-strong">
                  <span>{price.value}</span>
                  <small>{price.recurrence}</small>
                </p>
                <p className="plan-category-label">{project.category}</p>

                <p className="plan-description-inverse">{project.description}</p>

                <ul className="plan-feature-list">
                  {features.map((feature) => (
                    <li key={feature}>
                      <CheckCircle2 className="plan-check" strokeWidth={1.9} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {project.includedApps && project.includedApps.length > 0 && (
                  <div className="stream-apps-inline">
                    <p className="stream-apps-inline-label">Apps inclusos:</p>
                    {project.includedApps.map((appKey) => {
                      const logo = appLogoMap[appKey];
                      if (!logo) return null;
                      return (
                        <img
                          key={appKey}
                          src={logo.src}
                          alt={logo.alt}
                          loading="lazy"
                          className="stream-app-logo-inline"
                        />
                      );
                    })}
                  </div>
                )}

                <ConnectCtaButton href="#contato" className="mt-auto w-full">
                  {featuredProjectsConfig.viewProjectText || 'Assinar agora'}
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </ConnectCtaButton>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
