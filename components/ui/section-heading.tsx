import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "centre";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "centre" && "mx-auto text-center",
        className,
      )}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.045em] text-balance text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-6 max-w-2xl text-base leading-8 text-violet-100/65 sm:text-lg">
          {intro}
        </p>
      )}
    </div>
  );
}
