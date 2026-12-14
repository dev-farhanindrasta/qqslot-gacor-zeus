import { motion } from "motion/react";
import { MailOpen } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { SectionHeading } from "./SectionHeading";

type BirthdayLetterProps = {
  title: string;
  revealLabel: string;
  paragraphs: string[];
  signature: string;
  isRevealed: boolean;
  onReveal: () => void;
};

export function BirthdayLetter({
  title,
  revealLabel,
  paragraphs,
  signature,
  isRevealed,
  onReveal,
}: BirthdayLetterProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="border-t border-line py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[640px] px-5 sm:px-8">
        <SectionHeading id="letter-heading" eyebrow="Birthday Note" title={title} />

        {!isRevealed ? (
          <div className="mt-8 rounded-[12px] border border-line bg-surface px-6 py-10 text-center sm:px-10">
            <p className="text-[15px] leading-[1.7] text-muted">
              A personal note is waiting inside.
            </p>
            <button
              type="button"
              onClick={onReveal}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] bg-ink px-6 py-2.5 text-[14px] font-medium text-surface transition-colors duration-200 hover:bg-accent"
            >
              <MailOpen className="h-4 w-4" aria-hidden="true" />
              <span>{revealLabel}</span>
            </button>
          </div>
        ) : (
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: "easeOut" }}
            className="mt-8 rounded-[12px] border border-line bg-surface px-6 py-8 sm:px-10 sm:py-10"
          >
            <div className="space-y-5 text-[16px] leading-[1.8] text-ink/90 sm:text-[17px]">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <p className="mt-8 border-t border-line pt-6 font-script text-[26px] leading-none text-accent">
              {signature}
            </p>
          </motion.article>
        )}
      </div>
    </section>
  );
}

