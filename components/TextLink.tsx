import type { AnchorHTMLAttributes } from "react";

/**
 * Inline anchor styled as emphasized body text.
 */
export default function TextLink({
  className,
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={`font-medium text-zinc-950 dark:text-zinc-50${
        className ? ` ${className}` : ""
      }`}
      {...props}
    >
      {children}
    </a>
  );
}
