import { Check, RotateCcw, Sparkles } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

type MiniGameProps = {
  title: string;
  instruction: string;
  items: string[];
  completionMessage: string;
  openedIndices: number[];
  onToggleItem: (index: number) => void;
  onReset: () => void;
};

export function MiniGame({
  title,
  instruction,
  items,
  completionMessage,
  openedIndices,
  onToggleItem,
  onReset,
}: MiniGameProps) {
  const totalCount = items.length;
  const openedCount = openedIndices.length;
  const isCompleted = totalCount > 0 && openedCount === totalCount;
  const progressPercent = totalCount > 0 ? Math.round((openedCount / totalCount) * 100) : 0;

  return (
    <section
      id="challenge"
      aria-labelledby="challenge-heading"
      className="border-t border-line py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[680px]">
          <SectionHeading
            id="challenge-heading"
            eyebrow="Little Interlude"
            title={title}
            subtitle={instruction}
            align="center"
          />

          <div className="mt-8 rounded-[12px] border border-line bg-surface p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 text-[13px] text-muted">
              <span>
                Progress: <strong className="font-medium text-ink">{openedCount}</strong> of{" "}
                <strong className="font-medium text-ink">{totalCount}</strong> keepsakes
              </span>
              {openedCount > 0 ? (
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1.5 text-[12px] font-medium text-muted transition-colors hover:bg-cream hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              ) : null}
            </div>

            <div
              className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-cream"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={totalCount}
              aria-valuenow={openedCount}
              aria-label="Keepsake reveal progress"
            >
              <div
                className="h-full rounded-full bg-accent transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {items.map((label, index) => {
                const isOpened = openedIndices.includes(index);
                return (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={isOpened}
                    onClick={() => onToggleItem(index)}
                    className={`group flex min-h-[96px] flex-col items-center justify-center gap-2.5 rounded-[8px] border px-4 py-5 text-center transition-all duration-200 active:scale-[0.99] ${
                      isOpened
                        ? "border-accent/60 bg-cream/60 text-ink"
                        : "border-line bg-paper text-muted hover:border-accent/40 hover:text-ink"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                        isOpened
                          ? "border-accent bg-accent text-surface"
                          : "border-line bg-surface text-accent group-hover:border-accent/50"
                      }`}
                    >
                      {isOpened ? (
                        <Check className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </span>
                    <span className="text-[14px] font-medium leading-snug">
                      {isOpened ? label : `Keepsake 0${index + 1}`}
                    </span>
                    <span className="text-[11px] tracking-[0.04em] text-muted">
                      {isOpened ? "Opened" : "Tap to open"}
                    </span>
                  </button>
                );
              })}
            </div>

            {isCompleted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 flex flex-col items-center justify-between gap-3 rounded-[8px] border border-accent/30 bg-cream/50 px-4 py-3.5 text-center sm:flex-row sm:text-left"
              >
                <p className="text-[14px] text-ink">{completionMessage}</p>
                <a
                  href="#surprise"
                  className="shrink-0 text-[13px] font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  View final surprise ↓
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

