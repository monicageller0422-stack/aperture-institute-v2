import {useState} from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={className}>
      <div
        className={`relative w-full overflow-hidden border border-rule/80 bg-offwhite-muted ${aspectClass}`}
      >
        {failed ? (
          <div
            className="flex h-full w-full items-center justify-center bg-offwhite-muted p-8 text-center"
            role="img"
            aria-label={alt}
          >
            <div className="max-w-xs space-y-2">
              <p className="font-serif text-xl tracking-wide text-navy">APERTURE</p>
              <p className="text-xs leading-relaxed text-navy-muted">{caption || alt}</p>
            </div>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out"
          />
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 font-sans text-xs tracking-wide text-navy-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
