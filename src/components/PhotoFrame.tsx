import { useState } from "react";
import { ImageOff } from "lucide-react";

type PhotoFrameProps = {
  src: string;
  alt: string;
  aspectClass?: string;
  objectPosition?: string;
  loading?: "eager" | "lazy";
  className?: string;
  imgClassName?: string;
};

export function PhotoFrame({
  src,
  alt,
  aspectClass = "aspect-[4/5]",
  objectPosition = "center center",
  loading = "lazy",
  className = "",
  imgClassName = "",
}: PhotoFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-[10px] border border-line bg-cream ${aspectClass} ${className}`}
    >
      {hasError ? (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-muted"
          role="img"
          aria-label={alt}
        >
          <ImageOff className="h-5 w-5 text-accent/70" aria-hidden="true" />
          <span className="text-xs font-medium text-ink/80">{alt}</span>
          <span className="text-[11px] text-muted">
            Add photo at <code className="text-ink/70">public{src}</code>
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setHasError(true)}
          style={{ objectPosition }}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}

