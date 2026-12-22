interface ResponsiveImageProps {
  src: string;
  fallbackSrc?: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResponsiveImage({
  src,
  fallbackSrc,
  srcSet,
  sizes = '(max-width: 768px) 100vw, 50vw',
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
}: ResponsiveImageProps) {
  return (
    <picture>
      {srcSet && <source type="image/webp" srcSet={srcSet} sizes={sizes} />}
      <img
        src={fallbackSrc || src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        className={className}
      />
    </picture>
  );
}
