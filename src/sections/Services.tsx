import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Wifi, Building, Users, Headphones, type LucideIcon } from 'lucide-react';
import { servicesConfig } from '../config';
import { SectionHeading } from '../components/SectionHeading';
import { HeroEchoLights } from '../components/HeroEchoLights';
import { SectionFlowLayers } from '../components/SectionFlowLayers';
import { sectionClass } from '../theme/sectionStyles';

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, LucideIcon> = {
  Wifi,
  Building,
  Users,
  Headphones,
};

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  if (!servicesConfig.titleLine1 && servicesConfig.services.length === 0) return null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading — slide up
      ScrollTrigger.create({
        trigger: headingRef.current,
        start: 'top 85%',
        onEnter: () => {
          gsap.fromTo(
            headingRef.current,
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
          );
        },
        once: true,
      });

      // Service cards — staggered slide up
      const cards = gridRef.current?.querySelectorAll('.service-card');
      if (cards) {
        ScrollTrigger.create({
          trigger: gridRef.current,
          start: 'top 78%',
          onEnter: () => {
            gsap.fromTo(
              cards,
              { y: 60, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: 'power3.out',
                stagger: 0.12,
              }
            );
          },
          once: true,
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tecnologia"
      className={sectionClass('sky')}
    >
      <SectionFlowLayers from="hero" to="turquoise" />
      <HeroEchoLights variant="soft" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left Column - Heading */}
          <div ref={headingRef} className="opacity-0">
            <SectionHeading
              subtitle={servicesConfig.subtitle}
              title={servicesConfig.titleLine1}
              accent={servicesConfig.titleLine2Italic}
              className="max-w-lg"
            />
            {servicesConfig.description && (
              <p className="section-copy mt-6 max-w-md">
                {servicesConfig.description}
              </p>
            )}
          </div>

          {/* Right Column - Services Grid */}
          <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {servicesConfig.services.map((service, index) => {
              const Icon = iconMap[service.iconName] || Wifi;
              return (
                <div
                  key={index}
                  className="service-card card-surface-tint group p-6 md:p-8 opacity-0 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_32px_rgba(0,47,135,0.16)] cursor-pointer"
                >
                  <div className="mb-4">
                    <Icon className="w-8 h-8 text-[#0055CC] group-hover:text-[#68CFFF] transition-colors duration-300" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg md:text-xl font-sans font-semibold text-[#09204D] mb-3 group-hover:translate-x-1 transition-transform duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#09204D]/70 font-body leading-relaxed transition-colors duration-300">
                    {service.description}
                  </p>

                  {/* Arrow indicator */}
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg
                      className="w-5 h-5 text-[#0055CC]/70"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </section>
  );
}
