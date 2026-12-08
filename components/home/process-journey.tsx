"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

const stages = [
  { title: "Discovery", copy: "Understand the business, users, constraints and evidence before choosing a solution." },
  { title: "Strategy", copy: "Shape priorities, journeys, data and technical boundaries into an achievable plan." },
  { title: "Design", copy: "Turn the plan into clear flows and a distinctive, accessible interface system." },
  { title: "Development", copy: "Build in testable increments, review real behaviour and keep the product deployable." },
  { title: "Launch", copy: "Validate production, document ownership and create a measured path for improvement." },
] as const;

export function ProcessJourney() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="mt-12 rounded-[2rem] border border-white/10 bg-white/[0.025] p-5 sm:p-8">
      <div className="relative grid gap-2 md:grid-cols-5" role="tablist" aria-label="Development process">
        <div className="absolute top-6 right-[10%] left-[10%] hidden h-px bg-white/10 md:block" aria-hidden="true" />
        {stages.map((stage, index) => (
          <button
            key={stage.title}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={`process-panel-${index}`}
            id={`process-tab-${index}`}
            onClick={() => setActive(index)}
            className={cn(
              "relative z-10 flex items-center gap-3 rounded-2xl p-3 text-left transition md:flex-col md:text-center",
              active === index ? "text-white" : "text-violet-100/45 hover:text-violet-100",
            )}
          >
            <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border text-xs font-semibold transition", active === index ? "border-violet-300 bg-violet-500 shadow-[0_0_25px_rgba(113,56,232,.6)]" : "border-white/15 bg-[#17131f]")}>{index + 1}</span>
            <span className="text-sm font-semibold">{stage.title}</span>
          </button>
        ))}
      </div>
      <motion.div
        key={active}
        id={`process-panel-${active}`}
        role="tabpanel"
        aria-labelledby={`process-tab-${active}`}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.3 }}
        className="motion-reduce-visible mt-6 rounded-3xl border border-violet-300/15 bg-violet-400/[0.06] p-6 sm:p-8"
      >
        <p className="text-xs font-semibold tracking-[0.2em] text-violet-300 uppercase">Stage {active + 1}</p>
        <div className="mt-3 grid gap-4 md:grid-cols-[0.55fr_1fr] md:items-start">
          <h3 className="font-display text-3xl font-semibold tracking-tight text-white">{stages[active]?.title}</h3>
          <p className="max-w-2xl text-base leading-7 text-violet-100/65">{stages[active]?.copy}</p>
        </div>
      </motion.div>
    </div>
  );
}
