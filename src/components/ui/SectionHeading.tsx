import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  className?: string;
}

export default function SectionHeading({ eyebrow, title, lead, className }: SectionHeadingProps) {
  return (
    <div className={cn('border-t border-line pt-6', className)}>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
        <div className="min-w-0">
          {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
          <h2 className="display max-w-3xl text-[clamp(1.9rem,4vw,3.7rem)]">{title}</h2>
        </div>
        {lead ? (
          <p className="max-w-md shrink-0 text-[0.95rem] leading-relaxed text-muted md:text-right">
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  );
}
