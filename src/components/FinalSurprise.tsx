import { motion } from "motion/react";
import { Lock, RotateCcw } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { PhotoFrame } from "./PhotoFrame";
import { SectionHeading } from "./SectionHeading";

type FinalSurpriseProps = {
  isUnlocked: boolean;
  title: string;
  message: string;
  image: string;
  imageAlt: string;
  onReplay: () => void;
};

export function FinalSurprise({
  isUnlocked,
  title,
  message,
  image,
  imageAlt,
  onReplay,
}: FinalSurpriseProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="surprise"
      aria-labelledby="surprise-heading"
      className="border-t border-line py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[760px] px-5 sm:px-8">
        {!isUnlocked ? (
          <div className="rounded-[12px] border border-dashed border-line bg-cream/40 px-6 py-12 text-center">
            <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2
              id="surprise-heading"
              className="font-serif text-[clamp(1.5rem,3vw,2rem)] font-normal text-ink"
            >
              Final Surprise Locked
            </h2>
            <p className="mx-auto mt-2 max-w-[42ch] text-[15px] leading-[1.7] text-muted">
              Open all three keepsakes in the little challenge above to reveal this last part.
            </p>
            <a
              href="#challenge"
              className="mt-5 inline-flex text-[13px] font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
            >
              Back to the challenge ↑
            </a>
          </div>
        ) : (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: "easeOut" }}
            className="rounded-[12px] border border-line bg-surface p-6 text-center sm:p-10"
          >
            <SectionHeading
              id="surprise-heading"
              eyebrow="Unlocked"
              title={title}
              align="center"
            />

            <p className="mx-auto mt-4 max-w-[48ch] text-[17px] leading-[1.75] text-ink/90">
              {message}
            </p>

            {image ? (
              <div className="mx-auto mt-8 max-w-[360px]">
                <PhotoFrame
                  src={image}
                  alt={imageAlt}
                  aspectClass="aspect-[4/5]"
                  loading="lazy"
                />
              </div>
            ) : null}

            <div className="mt-8 border-t border-line pt-6">
              <button
                type="button"
                onClick={onReplay}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] border border-line bg-paper px-5 py-2.5 text-[14px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Replay experience</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

