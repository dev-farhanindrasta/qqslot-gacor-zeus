type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  id,
}: SectionHeadingProps) {
  const alignmentClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-[60ch] ${alignmentClass}`}>
      {eyebrow ? (
        <p className="mb-3 text-[12px] font-medium tracking-[0.12em] uppercase text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-normal tracking-[-0.01em] text-ink"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-[15px] leading-[1.7] text-muted sm:text-[16px]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

