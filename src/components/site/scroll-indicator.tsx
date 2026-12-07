import { ArrowDown } from "lucide-react";

/**
 * ScrollIndicator — flèche qui invite au défilement.
 * À placer en bas d’une section hero ou d’une page longue.
 */
export function ScrollIndicator({ label = "Défiler" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center gap-2" aria-hidden>
      <span className="label-mono text-bone-dim">{label}</span>
      <ArrowDown className="h-4 w-4 text-crimson-text animate-bounce motion-reduce:animate-none" />
    </div>
  );
}
