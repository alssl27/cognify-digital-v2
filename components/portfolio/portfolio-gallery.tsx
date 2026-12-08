"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ProjectVisual } from "@/components/portfolio/project-visual";
import {
  projectIndustries,
  projects,
  projectTypes,
} from "@/lib/content/projects";

const all = "All";

export function PortfolioGallery() {
  const [type, setType] = useState(all);
  const [industry, setIndustry] = useState(all);
  const reduceMotion = useReducedMotion();

  const filteredProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          (type === all || project.type === type) &&
          (industry === all || project.industry === industry),
      ),
    [industry, type],
  );

  const reset = () => {
    setType(all);
    setIndustry(all);
  };

  return (
    <div>
      <div className="glass-panel rounded-[1.75rem] p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-white">Project type</span>
            <select
              className="form-field"
              value={type}
              onChange={(event) => setType(event.target.value)}
            >
              <option value={all}>All project types</option>
              {projectTypes.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-white">Industry</span>
            <select
              className="form-field"
              value={industry}
              onChange={(event) => setIndustry(event.target.value)}
            >
              <option value={all}>All industries</option>
              {projectIndustries.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={reset}
            className="min-h-[3.25rem] rounded-full border border-white/15 px-5 text-sm font-semibold text-violet-100 transition hover:border-violet-300/50 hover:text-white"
          >
            Reset filters
          </button>
        </div>
        <p className="mt-4 text-sm text-violet-100/45" aria-live="polite">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
      </div>

      <motion.div layout className="mt-10 grid gap-6 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article
              layout
              key={project.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.3 }}
              className="motion-reduce-visible"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="card-hover group block h-full rounded-[1.8rem] border border-white/10 bg-white/[0.025] p-3 focus-visible:outline focus-visible:outline-3 focus-visible:outline-violet-300"
              >
                <ProjectVisual project={project} compact />
                <div className="p-4 pt-6 sm:p-5 sm:pt-7">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full border border-violet-300/20 bg-violet-400/[0.08] px-3 py-1 text-xs font-semibold text-violet-200">
                      {project.label}
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-violet-100/50">
                      {project.industry}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white">
                    {project.name}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-violet-100/58">
                    {project.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {(project.technologies.length > 0
                      ? project.technologies.slice(0, 3)
                      : ["Technology not specified"]
                    ).map((technology) => (
                      <span key={technology} className="rounded-lg bg-white/[0.05] px-2.5 py-1 text-[0.72rem] text-violet-100/50">
                        {technology}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-block text-sm font-semibold text-violet-300 transition group-hover:text-white">
                    Read case study
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredProjects.length === 0 && (
        <div className="mt-10 rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-8 text-center">
          <p className="font-display text-2xl font-semibold text-white">No projects match both filters.</p>
          <p className="mt-3 text-sm text-violet-100/55">Reset the filters to return to the complete gallery.</p>
          <button type="button" onClick={reset} className="mt-6 min-h-11 rounded-full bg-violet-500 px-5 text-sm font-semibold text-white">
            Show all projects
          </button>
        </div>
      )}
    </div>
  );
}
