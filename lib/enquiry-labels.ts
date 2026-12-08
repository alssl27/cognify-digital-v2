import { budgets, projectTypes, timescales } from "@/lib/validation/enquiry";

function findLabel(items: ReadonlyArray<{ value: string; label: string }>, value: string) {
  return items.find((item) => item.value === value)?.label ?? value;
}

export const enquiryLabels = {
  projectType: (value: string) => findLabel(projectTypes, value),
  budget: (value: string) => findLabel(budgets, value),
  timescale: (value: string) => findLabel(timescales, value),
};
