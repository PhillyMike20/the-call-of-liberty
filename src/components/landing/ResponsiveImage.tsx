interface ResponsiveImageProps {
  src: string;
  webpSrcSet: string;
  sizes: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  loading?: "eager" | "lazy";
}

export function ResponsiveImage({
  src,
  webpSrcSet,
  sizes,
  alt,
  width,
  height,
  className,
  loading = "lazy",
}: ResponsiveImageProps) {
  return (
    <picture>
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
