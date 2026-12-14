import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Memory } from "../data/birthdayContent";
import { PhotoFrame } from "./PhotoFrame";
import { SectionHeading } from "./SectionHeading";

type MemoryGalleryProps = {
  memories: Memory[];
};

export function MemoryGallery({ memories }: MemoryGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? null : (current - 1 + memories.length) % memories.length
    );
  }, [memories.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((current) =>
      current === null ? null : (current + 1) % memories.length
    );
  }, [memories.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        showPrev();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeMemory = selectedIndex !== null ? memories[selectedIndex] : null;

  return (
    <section
      id="memories"
      aria-labelledby="memories-heading"
      className="border-t border-line py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="memories-heading"
          eyebrow="Curated Moments"
          title="A few favorite frames"
          subtitle="Click any photo to view it closer."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {memories.map((memory, index) => (
            <figure key={memory.id} className="group">
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View photo: ${memory.alt}`}
                className="block w-full text-left focus-visible:rounded-[10px]"
              >
                <PhotoFrame
                  src={memory.image}
                  alt={memory.alt}
                  aspectClass="aspect-[4/5]"
                  objectPosition={memory.objectPosition}
                  loading="lazy"
                  imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </button>
              {memory.caption || memory.date ? (
                <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                  {memory.caption ? (
                    <span className="text-[14px] leading-snug text-ink/90">
                      {memory.caption}
                    </span>
                  ) : null}
                  {memory.date ? (
                    <span className="shrink-0 text-[12px] tracking-[0.08em] uppercase text-muted">
                      {memory.date}
                    </span>
                  ) : null}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>

      {activeMemory ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo preview: ${activeMemory.alt}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-[2px] sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-[540px] rounded-[12px] border border-line bg-surface p-4 sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[12px] tracking-[0.08em] uppercase text-muted">
                {selectedIndex !== null ? `${selectedIndex + 1} / ${memories.length}` : ""}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-cream"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <PhotoFrame
              src={activeMemory.image}
              alt={activeMemory.alt}
              aspectClass="aspect-[4/5]"
              objectPosition={activeMemory.objectPosition}
              loading="eager"
            />

            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate text-[14px] font-medium text-ink">
                  {activeMemory.caption || activeMemory.alt}
                </p>
                {activeMemory.date ? (
                  <p className="text-[12px] text-muted">{activeMemory.date}</p>
                ) : null}
              </div>

              {memories.length > 1 ? (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-line text-ink transition-colors hover:bg-cream"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-line text-ink transition-colors hover:bg-cream"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

