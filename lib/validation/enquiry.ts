import { z } from "zod";

export const projectTypes = [
  { value: "website", label: "Website design & development" },
  { value: "software", label: "Bespoke software or application" },
  { value: "crm", label: "CRM or business system" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "integration", label: "API integration or automation" },
  { value: "not-sure", label: "I am not sure yet" },
] as const;

export const featureOptions = [
  "User accounts and permissions",
  "Payments or e-commerce",
  "CRM and pipeline workflows",
  "Dashboards and reporting",
  "Bookings or enquiries",
  "API integrations",
  "Automation and notifications",
  "Content publishing",
  "Data migration",
  "Not sure yet",
] as const;

export const budgets = [
  { value: "under-5k", label: "Under £5,000" },
  { value: "5k-10k", label: "£5,000–£10,000" },
  { value: "10k-20k", label: "£10,000–£20,000" },
  { value: "20k-40k", label: "£20,000–£40,000" },
  { value: "40k-plus", label: "£40,000+" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const timescales = [
  { value: "asap", label: "As soon as responsibly possible" },
  { value: "1-3-months", label: "Within 1–3 months" },
  { value: "3-6-months", label: "Within 3–6 months" },
  { value: "6-plus-months", label: "More than 6 months" },
  { value: "flexible", label: "Flexible / exploring" },
] as const;

const projectTypeValues = projectTypes.map((item) => item.value) as [
  (typeof projectTypes)[number]["value"],
  ...(typeof projectTypes)[number]["value"][],
];
const budgetValues = budgets.map((item) => item.value) as [
  (typeof budgets)[number]["value"],
  ...(typeof budgets)[number]["value"][],
];
const timescaleValues = timescales.map((item) => item.value) as [
  (typeof timescales)[number]["value"],
  ...(typeof timescales)[number]["value"][],
];

export const enquirySchema = z.object({
  projectType: z.enum(projectTypeValues),
  goals: z.string().trim().min(10, "Tell us a little more about the outcome you need.").max(1500),
  features: z.array(z.string().trim().min(1).max(120)).min(1, "Choose at least one feature or select ‘Not sure yet’. ").max(10),
  featureDetails: z.string().trim().max(1000).optional().default(""),
  budget: z.enum(budgetValues),
  timescale: z.enum(timescaleValues),
  name: z.string().trim().min(2, "Enter your name.").max(120),
  company: z.string().trim().max(160).optional().default(""),
  email: z.email("Enter a valid email address.").max(254),
  phone: z.string().trim().max(40).optional().default(""),
  consent: z.literal(true, { error: "Confirm that we may use these details to respond to your enquiry." }),
  website: z.string().max(0).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const enquiryStatuses = [
  "New",
  "Reviewing",
  "Contacted",
  "Quoted",
  "In Progress",
  "Won",
  "Lost",
] as const;

export type EnquiryStatus = (typeof enquiryStatuses)[number];
