import Image, { type ImageProps } from "next/image";

/**
 * next/image wrapper that inverts the asset in dark mode, matching the shared
 * treatment used for the monochrome brand logos.
 */
export default function ThemedImage({ className, ...props }: ImageProps) {
  return (
    <Image
      className={`dark:invert${className ? ` ${className}` : ""}`}
      {...props}
    />
  );
}
