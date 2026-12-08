"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Braces, Database, Globe2, Workflow } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const items = [
  {
    id: "websites",
    label: "Websites",
    title: "A clear digital front door",
    description: "Content, interaction and technical foundations working together to help the right people understand, trust and act.",
    points: ["Responsive interface", "Accessible journeys", "Search foundations"],
    icon: Globe2,
  },
  {
    id: "applications",
    label: "Applications",
    title: "Purpose-built working software",
    description: "Focused products that turn a real operational need into a secure, maintainable application.",
    points: ["Workflow design", "Role-aware UI", "Testable architecture"],
    icon: Braces,
  },
  {
    id: "crm",
    label: "CRM",
    title: "Trusted context in one place",
    description: "Records, activity and next actions organised around the way the team actually handles relationships and work.",
    points: ["Structured records", "Pipeline visibility", "Protected access"],
    icon: Database,
  },
  {
    id: "automation",
    label: "Automation",
    title: "Connected systems, fewer hand-offs",
    description: "Measured automation with validation, useful logging and a clear recovery path when connected services fail.",
    points: ["API integrations", "Event workflows", "Failure handling"],
    icon: Workflow,
  },
] as const;

export function TechnologyShowcase() {
  const [activeId, setActiveId] = useState<(typeof items)[number]["id"]>("websites");
  const reduceMotion = useReducedMotion();
  const active = items.find((item) => item.id === activeId) ?? items[0];
  const Icon = active.icon;

  return (
    <div className="mt-12 grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
      <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible" role="tablist" aria-label="Technology capabilities">
        {items.map((item) => {
          const ItemIcon = item.icon;
          return (
            <button
              key={item.id}
              id={`technology-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={item.id === activeId}
              aria-controls={`technology-panel-${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={cn(
                "flex min-w-40 items-center gap-3 rounded-2xl border px-4 py-4 text-left text-sm font-semibold transition",
                item.id === activeId
                  ? "border-violet-300/40 bg-violet-400/10 text-white"
                  : "border-white/[0.08] bg-white/[0.025] text-violet-100/55 hover:border-white/20 hover:text-white",
              )}
            >
              <ItemIcon className="size-5" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="glass-panel relative min-h-[26rem] overflow-hidden rounded-[2rem] p-6 sm:p-9">
        <div className="grid-surface absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="absolute -right-16 -bottom-24 size-72 rounded-full bg-violet-600/25 blur-[80px]" aria-hidden="true" />
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            id={`technology-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`technology-tab-${active.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.32 }}
            className="motion-reduce-visible relative flex h-full flex-col justify-between"
          >
            <div>
              <div className="grid size-12 place-items-center rounded-2xl border border-violet-300/30 bg-violet-400/10 text-violet-200"><Icon aria-hidden="true" /></div>
              <h3 className="mt-7 max-w-xl font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{active.title}</h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-violet-100/60">{active.description}</p>
            </div>
            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {active.points.map((point, index) => (
                <div key={point} className="rounded-2xl border border-white/10 bg-[#100e16]/65 p-4">
                  <span className="text-xs font-semibold text-violet-400">0{index + 1}</span>
                  <p className="mt-3 text-sm font-medium text-white">{point}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
