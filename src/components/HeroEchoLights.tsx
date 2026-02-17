import { cn } from '@/lib/utils';

interface HeroEchoLightsProps {
  variant?: 'soft' | 'strong';
  className?: string;
}

export function HeroEchoLights({ variant = 'soft', className }: HeroEchoLightsProps) {
  const topGlowClass = variant === 'strong' ? 'bg-[#7ACFFF]/30' : 'bg-[#7ACFFF]/20';
  const bottomGlowClass = variant === 'strong' ? 'bg-[#4D94FF]/26' : 'bg-[#4D94FF]/18';

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}
    >
      <div className={cn('absolute -top-24 -right-16 h-72 w-72 rounded-full blur-[88px]', topGlowClass)} />
      <div className={cn('absolute -bottom-28 -left-20 h-80 w-80 rounded-full blur-[96px]', bottomGlowClass)} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0A56F6]/28 to-transparent" />
      <div
        className="absolute inset-0 opacity-[0.026]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
