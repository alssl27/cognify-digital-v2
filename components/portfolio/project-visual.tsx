import Image from "next/image";
import { Music2, PanelsTopLeft } from "lucide-react";
import type { Project } from "@/lib/content/projects";
import { cn } from "@/lib/utils";

export function ProjectVisual({
  project,
  priority = false,
  compact = false,
}: {
  project: Project;
  priority?: boolean;
  compact?: boolean;
}) {
  const ConceptIcon = project.slug === "arco" ? Music2 : PanelsTopLeft;

  return (
    <figure>
      <div
        className={cn(
          "relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#0b0910] shadow-[0_22px_65px_rgba(0,0,0,0.35)]",
          compact ? "aspect-[16/10]" : "aspect-[16/10] sm:rounded-[2rem]",
        )}
      >
        <div className="absolute inset-x-0 top-0 z-10 flex h-8 items-center gap-1.5 border-b border-white/10 bg-[#17131f]/95 px-4" aria-hidden="true">
          <span className="size-2 rounded-full bg-violet-300/35" />
          <span className="size-2 rounded-full bg-violet-300/20" />
          <span className="size-2 rounded-full bg-violet-300/10" />
        </div>
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? ""}
            fill
            priority={priority}
            sizes={compact ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 1280px) 1100px, 100vw"}
            className="object-cover pt-8"
          />
        ) : (
          <div className="grid h-full place-items-center overflow-hidden pt-8">
            <div className="grid-surface absolute inset-0 opacity-70" aria-hidden="true" />
            <div className="absolute top-1/3 left-1/2 size-52 -translate-x-1/2 rounded-full bg-violet-500/25 blur-[65px]" aria-hidden="true" />
            <div className="relative flex max-w-lg flex-col items-center p-8 text-center">
              <span className="grid size-16 place-items-center rounded-2xl border border-violet-300/25 bg-violet-400/10 text-violet-200">
                <ConceptIcon aria-hidden="true" />
              </span>
              <p className="mt-6 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                {project.name}
              </p>
              <p className="mt-3 text-xs font-semibold tracking-[0.18em] text-violet-300 uppercase">
                {project.label}
              </p>
            </div>
          </div>
        )}
      </div>
      {!compact && project.imageCaption && (
        <figcaption className="mt-4 text-sm leading-6 text-violet-100/45">
          {project.imageCaption}
        </figcaption>
      )}
    </figure>
  );
}
