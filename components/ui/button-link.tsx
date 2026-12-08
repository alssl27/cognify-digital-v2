import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "quiet";
};

export function ButtonLink({
  className,
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition duration-300",
        variant === "primary" &&
          "bg-violet-500 text-white shadow-[0_12px_50px_rgba(113,56,232,0.38)] hover:bg-violet-400 hover:shadow-[0_14px_60px_rgba(167,123,255,0.45)]",
        variant === "secondary" &&
          "border border-white/15 bg-white/[0.04] text-white backdrop-blur-xl hover:border-violet-300/50 hover:bg-violet-400/10",
        variant === "quiet" && "px-0 text-violet-200 hover:text-white",
        className,
      )}
      {...props}
    />
  );
}
