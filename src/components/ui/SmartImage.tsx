import { useState } from 'react';
import type { ImageAsset } from '../../lib/images';
import { cn } from '../../lib/utils';

interface SmartImageProps {
  image: ImageAsset;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  ratio?: string;
  fit?: 'cover' | 'contain';
}

export default function SmartImage({
  image,
  sizes = '100vw',
  className,
  imgClassName,
  priority = false,
  ratio,
  fit = 'cover',
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={cn('relative overflow-hidden bg-paper-deep', className)}
      style={{ aspectRatio: ratio ?? `${image.width} / ${image.height}` }}
    >
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        className={cn(
          'absolute inset-0 h-full w-full transition-[opacity,transform] duration-700 ease-out',
          fit === 'cover' ? 'object-cover' : 'object-contain',
          loaded ? 'opacity-100' : 'opacity-0',
          imgClassName,
        )}
      />
    </div>
  );
}
