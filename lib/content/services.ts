export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  description: string;
  benefits: Array<{ title: string; description: string }>;
  features: string[];
  projectSlugs: string[];
  faqs: Array<{ question: string; answer: string }>;
};

export const services: Service[] = [
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    shortTitle: "Websites",
    eyebrow: "High-performing digital experiences",
    summary: "Distinctive, responsive websites that make your value clear and turn attention into meaningful action.",
    description:
      "From information architecture and interface design to production code and technical SEO, every layer is planned around your audience and commercial goals.",
    benefits: [
      { title: "Clearer journeys", description: "Structure and content guide visitors towards the information and actions that matter." },
      { title: "Built to perform", description: "Responsive layouts, lean assets and considered interactions support strong Core Web Vitals." },
      { title: "Ready to evolve", description: "A maintainable component system makes future pages and features easier to add." },
    ],
    features: [
      "Discovery, content structure and user journeys",
      "Responsive UI/UX design",
      "Next.js and React development",
      "E-commerce and conversion-focused journeys",
      "Technical SEO and structured metadata",
      "Accessibility and performance optimisation",
    ],
    projectSlugs: ["studio-54", "arco"],
    faqs: [
      { question: "Can you work with an existing website?", answer: "Yes. The first step is an audit to identify what can be retained, what is limiting the site and whether an incremental improvement or rebuild is the safer route." },
      { question: "Will I be able to update content?", answer: "The editing approach is agreed during discovery. A structured code-based content system can suit smaller sites, while larger publishing needs may benefit from a carefully selected CMS." },
      { question: "Do you provide hosting?", answer: "Deployment can be configured for platforms such as Vercel, with domains and environments documented so ownership remains clear." },
    ],
  },
  {
    slug: "bespoke-software-applications",
    title: "Bespoke Software & Applications",
    shortTitle: "Bespoke software",
    eyebrow: "Software shaped around the work",
    summary: "Purpose-built web applications that remove friction from the way your team delivers, decides and grows.",
    description:
      "When generic tools force awkward workarounds, bespoke software can bring the right processes into one secure, focused product.",
    benefits: [
      { title: "A better fit", description: "Features follow the real process instead of forcing the business into a rigid template." },
      { title: "Less repeated work", description: "Clear workflows and sensible automation reduce avoidable admin and hand-offs." },
      { title: "Controlled growth", description: "A modular architecture creates room for new users, data and integrations." },
    ],
    features: [
      "Product discovery and technical planning",
      "Secure application architecture",
      "Role-based user experiences",
      "Workflow and data modelling",
      "Dashboards, reporting and operational tools",
      "Testing, deployment and technical documentation",
    ],
    projectSlugs: ["cognify-crm", "arco"],
    faqs: [
      { question: "How do you define the first version?", answer: "Discovery maps the users, risks and highest-value workflow. The first release is then scoped around the smallest complete outcome rather than a long list of disconnected features." },
      { question: "Can a bespoke application connect to our current tools?", answer: "Often, yes. Available APIs, data ownership, permissions and failure handling are reviewed before any integration is promised." },
      { question: "How is sensitive data protected?", answer: "Security is considered across authentication, authorisation, validation, database policy, auditability, secrets and deployment. The exact controls depend on the data and threat model." },
    ],
  },
  {
    slug: "crm-business-solutions",
    title: "CRM Systems & Business Solutions",
    shortTitle: "CRM systems",
    eyebrow: "One reliable view of the business",
    summary: "CRM and operational systems designed around the information, decisions and follow-up your team actually needs.",
    description:
      "A useful CRM should make the next action obvious, keep records trustworthy and give the team enough context without creating more admin.",
    benefits: [
      { title: "Connected context", description: "Bring enquiries, organisations, activity and internal notes into a coherent view." },
      { title: "Visible progress", description: "Practical pipelines and statuses show what needs attention and what happens next." },
      { title: "Safer access", description: "Authentication and row-level permissions protect private operational information." },
    ],
    features: [
      "Contact, company and enquiry records",
      "Configurable pipelines and statuses",
      "Search, filters and saved views",
      "Internal notes and activity history",
      "Role-based access and database policies",
      "Import, export and reporting foundations",
    ],
    projectSlugs: ["cognify-crm", "abs-properties-crm"],
    faqs: [
      { question: "Should we customise an existing CRM or build one?", answer: "That depends on process fit, integration needs, reporting, ownership and total cost. Discovery compares both routes before recommending a build." },
      { question: "Can existing records be migrated?", answer: "Yes, when source quality and mapping are understood. Migration should include a dry run, reconciliation and a recoverable cutover plan." },
      { question: "Can different team members have different access?", answer: "Yes. Roles and permissions are designed from real responsibilities, then enforced in both the application and database rather than hidden only in the interface." },
    ],
  },
  {
    slug: "api-integrations-automation",
    title: "API Integrations & Automation",
    shortTitle: "Integrations & automation",
    eyebrow: "Make systems work together",
    summary: "Secure integrations and measured automation that move information reliably and remove repetitive work.",
    description:
      "Good automation is observable, recoverable and explicit about what happens when a connected service is slow, unavailable or returns unexpected data.",
    benefits: [
      { title: "Fewer hand-offs", description: "Trusted data can move between systems without repeated copying and re-keying." },
      { title: "Faster response", description: "Events can trigger timely internal actions and customer communications." },
      { title: "More confidence", description: "Logging, retries and clear failure states make automation supportable." },
    ],
    features: [
      "API discovery and integration design",
      "Webhooks and event-driven workflows",
      "Data mapping and validation",
      "Background jobs and retry handling",
      "Transactional email workflows",
      "Monitoring, logs and operational safeguards",
    ],
    projectSlugs: ["cognify-crm", "abs-properties-crm"],
    faqs: [
      { question: "Can every system be integrated?", answer: "No. A workable integration depends on the provider's API, permissions, rate limits, data quality and commercial terms. These are checked before scope is confirmed." },
      { question: "What happens when an API fails?", answer: "The design should include timeouts, safe retries, idempotency where appropriate, logging and a clear manual recovery path." },
      { question: "Will automation replace human approval?", answer: "Only where that is appropriate and agreed. Higher-impact actions can remain approval-based while repetitive, low-risk steps are automated." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
