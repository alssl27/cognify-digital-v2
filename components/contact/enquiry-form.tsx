"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  budgets,
  enquirySchema,
  featureOptions,
  projectTypes,
  timescales,
  type EnquiryInput,
} from "@/lib/validation/enquiry";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

const steps = [
  { short: "Type", title: "What are you looking to build?", hint: "Choose the closest fit. You can add context in the next steps." },
  { short: "Goals", title: "What should this project achieve?", hint: "Describe the problem, opportunity or change you want to create." },
  { short: "Features", title: "Which capabilities might you need?", hint: "Select everything that seems relevant. This is a starting point, not a fixed specification." },
  { short: "Budget", title: "What investment range are you considering?", hint: "A range helps shape a realistic first conversation. It is not a quoted price." },
  { short: "Timescale", title: "When would you like to make progress?", hint: "Choose the closest answer. Feasibility will be discussed before any dates are agreed." },
  { short: "Details", title: "Where should we reply?", hint: "These details are used only to review and respond to this enquiry." },
] as const;

type ProjectType = (typeof projectTypes)[number]["value"];
type Budget = (typeof budgets)[number]["value"];
type Timescale = (typeof timescales)[number]["value"];

type FormState = {
  projectType: ProjectType | "";
  goals: string;
  features: string[];
  featureDetails: string;
  budget: Budget | "";
  timescale: Timescale | "";
  name: string;
  company: string;
  email: string;
  phone: string;
  consent: boolean;
  website: string;
};

const initialState: FormState = {
  projectType: "",
  goals: "",
  features: [],
  featureDetails: "",
  budget: "",
  timescale: "",
  name: "",
  company: "",
  email: "",
  phone: "",
  consent: false,
  website: "",
};

type Errors = Record<string, string>;

function issueMap(result: ReturnType<typeof enquirySchema.safeParse>): Errors {
  if (result.success) return {};
  return Object.fromEntries(
    result.error.issues.map((issue) => [String(issue.path[0] ?? "form"), issue.message]),
  );
}

export function EnquiryForm() {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState<string>();
  const [submitError, setSubmitError] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step === 0) return;
    headingRef.current?.focus();
  }, [step]);

  const update = <Key extends keyof FormState>(key: Key, value: FormState[Key]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const validateCurrentStep = () => {
    const nextErrors: Errors = {};
    if (step === 0 && !form.projectType) nextErrors.projectType = "Choose a project type.";
    if (step === 1 && form.goals.trim().length < 10) nextErrors.goals = "Tell us a little more about the outcome you need.";
    if (step === 2 && form.features.length === 0) nextErrors.features = "Choose at least one feature or select ‘Not sure yet’.";
    if (step === 3 && !form.budget) nextErrors.budget = "Choose a budget range.";
    if (step === 4 && !form.timescale) nextErrors.timescale = "Choose a timescale.";
    if (step === 5) {
      const result = enquirySchema.safeParse(form);
      Object.assign(nextErrors, issueMap(result));
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const next = () => {
    if (!validateCurrentStep()) return;
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const back = () => {
    setErrors({});
    setSubmitError("");
    setStep((current) => Math.max(current - 1, 0));
  };

  const toggleFeature = (feature: string) => {
    const selected = form.features.includes(feature);
    update("features", selected ? form.features.filter((item) => item !== feature) : [...form.features, feature]);
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < steps.length - 1) {
      next();
      return;
    }
    if (!validateCurrentStep()) return;

    const parsed = enquirySchema.safeParse(form);
    if (!parsed.success) {
      setErrors(issueMap(parsed));
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data satisfies EnquiryInput),
      });
      if (!response.ok) {
        setSubmitError(response.status === 429
          ? "Too many enquiries were submitted. Please wait a few minutes before trying again."
          : "Online enquiries are unavailable right now.");
        return;
      }
      const receipt: { reference?: unknown } | null = await response.json().catch(() => null);
      if (typeof receipt?.reference === "string") setReference(receipt.reference);
      setSubmitted(true);
    } catch {
      setSubmitError("We could not send your enquiry just now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="glass-panel rounded-[2rem] p-7 sm:p-10" role="status" aria-live="polite">
        <div className="grid size-14 place-items-center rounded-full border border-violet-300/30 bg-violet-400/10 text-violet-200">
          <Check className="size-7" aria-hidden="true" />
        </div>
        <p className="mt-7 text-xs font-semibold tracking-[0.2em] text-violet-300 uppercase">Enquiry received</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">Thank you for sharing your project.</h2>
        <p className="mt-5 max-w-2xl text-base leading-8 text-violet-100/65">
          Your enquiry has been submitted for review. Keep a copy of any supporting material you may want to share during the first conversation.
        </p>
        {reference && <p className="mt-3 text-sm text-violet-100">Enquiry reference <strong className="font-mono">{reference}</strong></p>}
        <Link href="/" className="mt-8 inline-flex min-h-12 items-center rounded-full border border-white/15 px-6 text-sm font-semibold text-white transition hover:border-violet-300/50 hover:bg-violet-400/10">
          Return home
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="glass-panel overflow-hidden rounded-[2rem]">
      <div className="border-b border-white/10 px-5 py-6 sm:px-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold tracking-[0.18em] text-violet-300 uppercase">Project enquiry</p>
          <p className="text-sm text-violet-100/55"><span className="sr-only">Step </span>{step + 1} of {steps.length}</p>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.07]" role="progressbar" aria-label="Enquiry progress" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={step + 1}>
          <motion.div className="h-full rounded-full bg-gradient-to-r from-violet-600 to-violet-300" animate={{ width: `${((step + 1) / steps.length) * 100}%` }} transition={reduceMotion ? { duration: 0 } : { duration: 0.35 }} />
        </div>
        <ol className="mt-4 hidden grid-cols-6 gap-2 text-center text-[0.68rem] font-medium text-violet-100/35 sm:grid" aria-label="Questionnaire stages">
          {steps.map((item, index) => <li key={item.short} className={cn(index <= step && "text-violet-200")}>{item.short}</li>)}
        </ol>
      </div>

      <div className="min-h-[31rem] p-5 sm:p-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            className="motion-reduce-visible"
          >
            <h2 ref={headingRef} tabIndex={-1} className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{steps[step]?.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-violet-100/55">{steps[step]?.hint}</p>

            {step === 0 && (
              <fieldset className="mt-7">
                <legend className="sr-only">Project type</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {projectTypes.map((item) => <ChoiceCard key={item.value} name="projectType" value={item.value} label={item.label} checked={form.projectType === item.value} onChange={() => update("projectType", item.value)} />)}
                </div>
                <FieldError id="projectType-error" message={errors.projectType} />
              </fieldset>
            )}

            {step === 1 && (
              <div className="mt-7">
                <label className="block text-sm font-semibold text-white" htmlFor="goals">Project goals</label>
                <textarea id="goals" className="form-field mt-3 min-h-56 resize-y" value={form.goals} onChange={(event) => update("goals", event.target.value)} maxLength={1500} aria-invalid={Boolean(errors.goals)} aria-describedby={errors.goals ? "goals-error goals-count" : "goals-count"} placeholder="For example: replace a manual process, improve enquiries, connect two systems or make key information easier to manage." />
                <div className="mt-2 flex justify-between gap-4 text-xs text-violet-100/40"><FieldError id="goals-error" message={errors.goals} /><span id="goals-count" className="ml-auto">{form.goals.length}/1500</span></div>
              </div>
            )}

            {step === 2 && (
              <fieldset className="mt-7">
                <legend className="sr-only">Possible features</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {featureOptions.map((feature) => (
                    <label key={feature} className={cn("flex cursor-pointer items-center gap-3 rounded-2xl border p-4 text-sm transition", form.features.includes(feature) ? "border-violet-300/50 bg-violet-400/10 text-white" : "border-white/10 bg-white/[0.025] text-violet-100/65 hover:border-white/20")}>
                      <input type="checkbox" className="size-4 accent-violet-500" checked={form.features.includes(feature)} onChange={() => toggleFeature(feature)} />
                      {feature}
                    </label>
                  ))}
                </div>
                <FieldError id="features-error" message={errors.features} />
                <label className="mt-6 block text-sm font-semibold text-white" htmlFor="featureDetails">Anything else? <span className="font-normal text-violet-100/40">(optional)</span></label>
                <textarea id="featureDetails" className="form-field mt-3 min-h-28 resize-y" value={form.featureDetails} onChange={(event) => update("featureDetails", event.target.value)} maxLength={1000} placeholder="Add useful context, existing tools or important constraints." />
              </fieldset>
            )}

            {step === 3 && (
              <fieldset className="mt-7">
                <legend className="sr-only">Budget range</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {budgets.map((item) => <ChoiceCard key={item.value} name="budget" value={item.value} label={item.label} checked={form.budget === item.value} onChange={() => update("budget", item.value)} />)}
                </div>
                <FieldError id="budget-error" message={errors.budget} />
              </fieldset>
            )}

            {step === 4 && (
              <fieldset className="mt-7">
                <legend className="sr-only">Preferred timescale</legend>
                <div className="grid gap-3">
                  {timescales.map((item) => <ChoiceCard key={item.value} name="timescale" value={item.value} label={item.label} checked={form.timescale === item.value} onChange={() => update("timescale", item.value)} />)}
                </div>
                <FieldError id="timescale-error" message={errors.timescale} />
              </fieldset>
            )}

            {step === 5 && (
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <TextField id="name" label="Name" value={form.name} onChange={(value) => update("name", value)} error={errors.name} autoComplete="name" required />
                <TextField id="company" label="Business / organisation" value={form.company} onChange={(value) => update("company", value)} error={errors.company} autoComplete="organization" optional />
                <TextField id="email" label="Email" type="email" value={form.email} onChange={(value) => update("email", value)} error={errors.email} autoComplete="email" required />
                <TextField id="phone" label="Phone" type="tel" value={form.phone} onChange={(value) => update("phone", value)} error={errors.phone} autoComplete="tel" optional />
                <div className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => update("website", event.target.value)} />
                </div>
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-4 sm:col-span-2">
                  <input type="checkbox" className="mt-1 size-4 shrink-0 accent-violet-500" checked={form.consent} onChange={(event) => update("consent", event.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "consent-error" : undefined} />
                  <span className="text-sm leading-6 text-violet-100/65">I agree that Cognify Digital may use these details to review and respond to this enquiry. Read the <Link href="/privacy" className="text-violet-300 underline underline-offset-4">privacy notice</Link>.</span>
                </label>
                <FieldError className="sm:col-span-2" id="consent-error" message={errors.consent} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div aria-live="polite" className="mt-7 min-h-6 text-sm text-rose-300">
          {submitError && <>{submitError} You can also <a className="underline underline-offset-2" href={`mailto:${siteConfig.email}`}>email us about your project</a>.</>}
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
          <button type="button" onClick={back} disabled={step === 0 || submitting} className="min-h-11 rounded-full px-3 text-sm font-semibold text-violet-100/60 transition hover:text-white disabled:pointer-events-none disabled:opacity-0">Back</button>
          {step < steps.length - 1 ? (
            <button type="button" onClick={next} className="min-h-12 rounded-full bg-violet-500 px-6 text-sm font-semibold text-white shadow-[0_12px_45px_rgba(113,56,232,0.35)] transition hover:bg-violet-400">Next</button>
          ) : (
            <button type="submit" disabled={submitting} className="inline-flex min-h-12 min-w-40 items-center justify-center gap-2 rounded-full bg-violet-500 px-6 text-sm font-semibold text-white shadow-[0_12px_45px_rgba(113,56,232,0.35)] transition hover:bg-violet-400 disabled:cursor-wait disabled:opacity-70">
              {submitting && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
              {submitting ? "Sending…" : "Send enquiry"}
            </button>
          )}
        </div>
      </div>
    </form>
  );
}

function ChoiceCard({ name, value, label, checked, onChange }: { name: string; value: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className={cn("flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border p-4 text-sm font-medium transition", checked ? "border-violet-300/50 bg-violet-400/10 text-white" : "border-white/10 bg-white/[0.025] text-violet-100/65 hover:border-white/20 hover:text-white")}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="size-4 accent-violet-500" />
      {label}
    </label>
  );
}

function FieldError({ id, message, className }: { id: string; message?: string; className?: string }) {
  if (!message) return null;
  return <p id={id} className={cn("mt-3 text-sm text-rose-300", className)}>{message}</p>;
}

function TextField({ id, label, value, onChange, error, type = "text", autoComplete, required, optional }: { id: string; label: string; value: string; onChange: (value: string) => void; error?: string; type?: "text" | "email" | "tel"; autoComplete: string; required?: boolean; optional?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-white">{label} {optional && <span className="font-normal text-violet-100/40">(optional)</span>}</label>
      <input id={id} type={type} className="form-field mt-2" value={value} onChange={(event) => onChange(event.target.value)} autoComplete={autoComplete} required={required} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
