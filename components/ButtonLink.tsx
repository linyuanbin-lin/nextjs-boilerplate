import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonLinkVariant = "primary" | "secondary";

const VARIANT_CLASSES: Record<ButtonLinkVariant, string> = {
  primary:
    "gap-2 bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc]",
  secondary:
    "border border-solid border-black/[.08] hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a]",
};

const BASE_CLASSES =
  "flex h-12 w-full items-center justify-center rounded-full px-5 transition-colors md:w-[158px]";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonLinkVariant;
  children: ReactNode;
};

/**
 * Pill-shaped external link button. Always opens in a new tab with safe rel.
 */
export default function ButtonLink({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]}${
        className ? ` ${className}` : ""
      }`}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  );
}
