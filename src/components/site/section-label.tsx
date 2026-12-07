interface SectionLabelProps {
  number?: string;
  label: string;
  className?: string;
}

/**
 * SectionLabel — editorial marker: crimson number, fine line, mono label.
 */
export function SectionLabel({ number, label, className = "" }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {number && (
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-crimson-text">
          {number}
        </span>
      )}
      <DrawLine />
      <span className="label-mono">{label}</span>
    </div>
  );
}

/**
 * DrawLine — static crimson hairline.
 */
export function DrawLine({ className = "" }: { className?: string }) {
  return <div className={`h-px w-6 bg-crimson ${className}`} />;
}
