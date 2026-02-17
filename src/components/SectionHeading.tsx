import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  accent?: string;
  align?: 'left' | 'center';
  inverse?: boolean;
  className?: string;
}

const alignClass: Record<NonNullable<SectionHeadingProps['align']>, string> = {
  left: 'text-left',
  center: 'text-center',
};

export function SectionHeading({
  subtitle,
  title,
  accent,
  align = 'left',
  inverse = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(alignClass[align], className)}>
      {subtitle && (
        <p className={cn('section-kicker', inverse && 'section-kicker-inverse')}>
          {subtitle}
        </p>
      )}

      <h2 className={cn('section-title geist-display', inverse && 'section-title-inverse')}>
        {title}
        {accent && (
          <>
            {' '}
            <span className={cn('section-title-accent', inverse && 'section-title-accent-inverse')}>
              {accent}
            </span>
          </>
        )}
      </h2>
    </div>
  );
}
