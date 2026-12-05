interface SampleBadgeProps {
  label?: string;
}

export function SampleBadge({ label = "Sample" }: SampleBadgeProps) {
  return (
    <span
      title="Illustrative sample content"
      className="inline-flex items-center rounded-full border border-gold/40 bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:border-gold/30 dark:bg-gold/15 dark:text-gold"
    >
      {label}
    </span>
  );
}
