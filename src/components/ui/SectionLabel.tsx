import { cn } from "@/lib/cn";

export interface SectionLabelProps {
  label: string;
  meta?: string;
  className?: string;
}

export default function SectionLabel({
  label,
  meta,
  className,
}: SectionLabelProps) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-6 border-t pt-5",
        className,
      )}
    >
      <span className="eyebrow opacity-60">{label}</span>
      {meta ? <span className="eyebrow opacity-35">{meta}</span> : null}
    </div>
  );
}
