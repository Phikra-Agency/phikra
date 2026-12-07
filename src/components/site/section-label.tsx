interface SectionLabelProps {
  number?: string;
  label: string;
  className?: string;
}

/**
 * SectionLabel — editorial marker: muted number, fine line, mono label.
 */
export function SectionLabel({ number, label, className = "" }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {number && (
        <span className="font-mono text-xs tracking-[0.04em] text-bone-muted">
          {number}
        </span>
      )}
      <DrawLine />
      <span className="label-mono">{label}</span>
    </div>
  );
}

/**
 * DrawLine — static muted hairline.
 */
export function DrawLine({ className = "" }: { className?: string }) {
  return <div className={`h-px w-6 bg-bone-dim ${className}`} />;
}
