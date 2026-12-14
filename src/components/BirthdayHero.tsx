import { motion } from "motion/react";
import { ArrowDown, Heart } from "lucide-react";
import { PhotoFrame } from "./PhotoFrame";
import { useReducedMotion } from "../hooks/useReducedMotion";

type BirthdayHeroProps = {
  shortName: string;
  recipientName: string;
  greeting: string;
  subtitle: string;
  year: string;
  heroImage: {
    src: string;
    alt: string;
    objectPosition?: string;
  };
};

export function BirthdayHero({
  shortName,
  recipientName,
  greeting,
  subtitle,
  year,
  heroImage,
}: BirthdayHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <header className="border-b border-line/80 bg-paper/90 backdrop-blur-[2px]">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <a
            href="#top"
            className="font-serif text-[18px] tracking-[0.01em] text-ink transition-opacity hover:opacity-75"
          >
            {shortName} <span className="text-muted">· {year}</span>
          </a>

          <nav aria-label="Page sections" className="flex items-center gap-5 sm:gap-7">
            <a
              href="#memories"
              className="text-[13px] text-muted transition-colors hover:text-ink"
            >
              Memories
            </a>
            <a
              href="#letter"
              className="text-[13px] text-muted transition-colors hover:text-ink"
            >
              Note
            </a>
            <a
              href="#challenge"
              className="text-[13px] text-muted transition-colors hover:text-ink"
            >
              Surprise
            </a>
          </nav>
        </div>
      </header>

      <section
        id="top"
        aria-label="Birthday greeting"
        className="mx-auto flex min-h-[72vh] max-w-[1040px] items-center px-5 py-14 sm:px-8 sm:py-20 lg:min-h-[80vh] lg:px-12"
      >
        <div className="grid w-full items-center gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-12 lg:gap-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: "easeOut" }}
          >
            <p className="text-[12px] font-medium tracking-[0.12em] uppercase text-accent">
              {recipientName}
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.06] font-normal tracking-[-0.02em] text-ink">
              {greeting}{" "}
              <Heart
                className="inline-block h-[0.65em] w-[0.65em] -translate-y-[0.06em] fill-accent/20 text-accent"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </h1>
            <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.75] text-muted sm:text-[17px]">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#memories"
                className="inline-flex min-h-[44px] items-center gap-2 border-b border-ink pb-1 text-[14px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span>Begin scrolling</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.5,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: "easeOut",
            }}
            className="mx-auto w-full max-w-[380px] md:max-w-none"
          >
            <PhotoFrame
              src={heroImage.src}
              alt={heroImage.alt}
              aspectClass="aspect-[4/5]"
              objectPosition={heroImage.objectPosition}
              loading="eager"
            />
          </motion.div>
        </div>
      </section>
    </>
  );
}

