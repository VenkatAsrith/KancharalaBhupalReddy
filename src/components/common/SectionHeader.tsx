interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p
        className={`text-xs font-bold uppercase tracking-[0.2em] ${
          light ? 'text-white/80' : 'text-primary'
        }`}
      >
        {eyebrow}
      </p>
      <h1
        className={`mt-2 font-serif text-3xl font-normal tracking-wide sm:text-4xl ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h1>
      <div
        className={`mt-4 h-[2px] w-14 ${light ? 'bg-white/70' : 'bg-primary'} ${
          align === 'center' ? 'mx-auto' : ''
        }`}
        aria-hidden="true"
      />
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? 'text-white/85' : 'text-muted'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
