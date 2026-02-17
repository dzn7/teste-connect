export const sectionBaseClass = 'section-surface relative w-full py-24 md:py-32';

const surfaceByTone = {
  white: 'section-surface-white section-glow-soft',
  sky: 'section-surface-sky section-glow-soft',
  turquoise: 'section-surface-turquoise section-glow-turquoise',
} as const;

export type SectionTone = keyof typeof surfaceByTone;

export function sectionClass(tone: SectionTone, extraClassName = ''): string {
  return [sectionBaseClass, surfaceByTone[tone], extraClassName].filter(Boolean).join(' ');
}
