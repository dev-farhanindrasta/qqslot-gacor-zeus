import { motion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
import { useReducedMotion } from "../hooks/useReducedMotion";

type OpeningInvitationProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  onOpen: () => void;
};

export function OpeningInvitation({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  onOpen,
}: OpeningInvitationProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-5 py-12">
      <motion.section
        aria-label="Birthday invitation"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: "easeOut" }}
        className="w-full max-w-[460px] rounded-[12px] border border-line bg-surface px-7 py-10 text-center sm:px-10 sm:py-12"
      >
        <div className="mx-auto mb-6 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-paper text-accent">
          <Mail className="h-4 w-4" aria-hidden="true" />
        </div>

        <p className="text-[12px] font-medium tracking-[0.12em] uppercase text-accent">
          {eyebrow}
        </p>

        <h1 className="mt-3 font-serif text-[clamp(2rem,6vw,2.75rem)] leading-[1.12] font-normal text-ink">
          {title}
        </h1>

        <p className="mt-3 text-[15px] leading-[1.7] text-muted">{subtitle}</p>

        <div className="mt-8">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] bg-ink px-6 py-2.5 text-[14px] font-medium text-surface transition-colors duration-200 hover:bg-accent active:translate-y-[1px]"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </motion.section>
    </main>
  );
}

