import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
  once?: boolean;
  immediate?: boolean;
  id?: string;
  /** Kept for call-site compatibility; content is no longer animated in. */
  depth?: boolean;
}

/**
 * Reveal — static content wrapper.
 *
 * The site used to fade and slide every section in on scroll. The animation
 * props are kept so existing call sites do not need to change, but content
 * now renders immediately.
 */
export function Reveal({
  children,
  className,
  as = "div",
  id,
}: RevealProps) {
  const Tag = as as "div";
  return (
    <Tag id={id} className={className}>
      {children}
    </Tag>
  );
}
