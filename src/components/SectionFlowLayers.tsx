import { useEffect, useRef, type CSSProperties } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const flowToneMap = {
  hero: '#0A56F6',
  white: '#FFFFFF',
  sky: '#EEF5FF',
  turquoise: '#E5F6FF',
} as const;

export type FlowTone = keyof typeof flowToneMap;

interface SectionFlowLayersProps {
  from: FlowTone;
  to: FlowTone;
}

type FlowVars = CSSProperties & {
  '--flow-from'?: string;
  '--flow-to'?: string;
};

export function SectionFlowLayers({ from, to }: SectionFlowLayersProps) {
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = topRef.current?.parentElement;
    if (!section || !topRef.current || !bottomRef.current || !sheenRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        topRef.current,
        { opacity: 0, yPercent: -28 },
        {
          opacity: 0.92,
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top 34%',
            scrub: 1.05,
          },
        }
      );

      gsap.fromTo(
        bottomRef.current,
        { opacity: 0.2, yPercent: 18 },
        {
          opacity: 0.95,
          yPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 56%',
            end: 'bottom top',
            scrub: 1.25,
          },
        }
      );

      gsap.fromTo(
        sheenRef.current,
        { xPercent: -115, opacity: 0.14 },
        {
          xPercent: 115,
          opacity: 0.42,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const styleVars: FlowVars = {
    '--flow-from': flowToneMap[from],
    '--flow-to': flowToneMap[to],
  };

  return (
    <>
      <div ref={topRef} className="section-transition-layer section-transition-top" style={styleVars} aria-hidden="true" />
      <div ref={bottomRef} className="section-transition-layer section-transition-bottom" style={styleVars} aria-hidden="true" />
      <div ref={sheenRef} className="section-transition-layer section-transition-sheen" style={styleVars} aria-hidden="true" />
    </>
  );
}
