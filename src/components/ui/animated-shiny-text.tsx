import * as React from 'react';
import { cn } from '@/lib/utils';

interface AnimatedShinyTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  speedMs?: number;
}

type ShinyStyle = React.CSSProperties & {
  '--shiny-duration'?: string;
};

export function AnimatedShinyText({
  children,
  className,
  speedMs = 2400,
  style,
  ...props
}: AnimatedShinyTextProps) {
  const shinyStyle: ShinyStyle = {
    '--shiny-duration': `${speedMs}ms`,
    ...style,
  };

  return (
    <span className={cn('animated-shiny-text', className)} style={shinyStyle} {...props}>
      {children}
    </span>
  );
}
