import Image from "next/image";

type PhotoBase = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  /**
   * Hero bottle only. Eager load plus fetchpriority=high, never lazy.
   * Next 16 prefers this over the deprecated priority prop, and says not to
   * also set preload when fetchPriority is set.
   */
  lcp?: boolean;
};

type PhotoProps =
  | (PhotoBase & { fill: true })
  | (PhotoBase & { fill?: false; width: number; height: number });

/**
 * One image path for the page.
 * Below-fold photos stay lazy at normal priority so they don't compete with the bottle.
 */
export function Photo(props: PhotoProps) {
  const loading = props.lcp ? "eager" : "lazy";
  const priority = props.lcp ? { fetchPriority: "high" as const } : {};

  if (props.fill) {
    return (
      <Image
        src={props.src}
        alt={props.alt}
        sizes={props.sizes}
        fill
        className={props.className}
        loading={loading}
        {...priority}
      />
    );
  }

  return (
    <Image
      src={props.src}
      alt={props.alt}
      width={props.width}
      height={props.height}
      sizes={props.sizes}
      className={props.className}
      loading={loading}
      {...priority}
    />
  );
}
