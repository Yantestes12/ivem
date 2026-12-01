import { useState } from 'react';

export function GalleryImage({
  src,
  alt,
  orientation = 'landscape',
  expanded = false,
}: {
  src: string;
  alt: string;
  orientation?: string;
  expanded?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <span className="flex aspect-[4/3] w-full items-center justify-center bg-paper p-8 text-center text-sm text-muted">
        Imagem temporariamente indisponível.
      </span>
    );
  const focusPos = orientation === 'portrait' ? 'object-[50%_18%]' : 'object-center';
  return (
    <img
      src={src}
      alt={alt}
      loading={expanded ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={
        expanded
          ? 'max-h-[76vh] w-full bg-black/40 object-contain'
          : `aspect-[4/3] w-full object-cover ${focusPos} transition-transform duration-500 ease-out group-hover:scale-105`
      }
    />
  );
}
