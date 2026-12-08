export type Project = {
  slug: string;
  name: string;
  label: "In-house product" | "Personal concept" | "Planned build";
  type: string;
  industry: string;
  summary: string;
  challenge: string;
  solution: string;
  features: string[];
  process: Array<{ title: string; description: string }>;
  technologies: string[];
  technologyStatus: "Verified in source" | "Proposed in plan" | "Not specified";
  intendedBenefits: string[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  demoUrl?: string;
  demoNote: string;
  evidenceNote: string;
};

export const projects: Project[] = [
  {
    slug: "cognify-crm",
    name: "Cognify CRM",
    label: "In-house product",
    type: "CRM system",
    industry: "Business operations",
    summary:
      "A local-first Windows CRM for organising company research, qualification, relationships and operational follow-up.",
    challenge:
      "Lead research and relationship work can become fragmented across sources, notes and disconnected follow-up. The product explores how that context can be brought into one controlled desktop workspace.",
    solution:
      "Cognify CRM combines company discovery, approval-led research, evidence-linked findings and pipeline records in a local-first desktop application. Recommendations remain reviewable instead of triggering automatic outreach.",
    features: [
      "Lead, client, project, task, finance and marketing records",
      "Companies House and GLEIF company discovery",
      "Approval and research queue with Quick, Standard and Deep modes",
      "Linked research evidence and scored recommendations",
      "Sales pipeline and manual-review outreach drafts",
      "Local import, export and backup workflows",
    ],
    process: [
      { title: "Model the work", description: "Map company, lead, deal and activity records around the research and qualification journey." },
      { title: "Add evidence", description: "Keep research findings connected to source context and make recommendations inspectable." },
      { title: "Protect judgement", description: "Use approval gates and reviewable drafts so automation does not silently contact businesses." },
      { title: "Validate locally", description: "Test the desktop application, database migrations and packaged workflow without exposing production data." },
    ],
    technologies: ["Electron 33", "React 18", "TypeScript 5.7", "Vite 6", "Prisma 6", "SQLite", "Zod", "Tailwind CSS 3"],
    technologyStatus: "Verified in source",
    intendedBenefits: [
      "Reduce context switching during lead research",
      "Keep qualification decisions traceable",
      "Make the next sales action easier to identify",
      "Retain control of local operational data",
    ],
    image: "/images/projects/cognify-crm-illustrative.png",
    imageAlt: "Illustrative Cognify CRM dashboard shown inside a laptop frame",
    imageCaption: "Illustrative product visual using fictional businesses and metrics; not a production-data screenshot.",
    demoNote: "The verified build is a local Windows desktop application, so no browser embed or public instant-access demo is presented here.",
    evidenceNote: "Product scope and stack are based on the local Cognify CRM source repository. No client results or live production data are claimed.",
  },
  {
    slug: "studio-54",
    name: "STUDIO 54",
    label: "Personal concept",
    type: "Website concept",
    industry: "Hair & beauty",
    summary:
      "A fictional luxury hair-salon portfolio concept combining editorial presentation with service, booking and staff workflows.",
    challenge:
      "The concept explores how a premium salon could bring brand storytelling, service discovery, inspiration and booking into one cohesive experience.",
    solution:
      "A deliberately fictional salon experience was designed across public pages and a protected staff area, with a local rule-based style matcher used as a demonstration rather than represented as AI image analysis.",
    features: [
      "Home, services, gallery and salon-story pages",
      "Style consultation and rule-based matcher demo",
      "Booking and contact workflows",
      "Products and hair tutorial content",
      "Protected staff dashboard concept",
      "PostgreSQL-backed persistence when configured locally",
    ],
    process: [
      { title: "Set the concept", description: "Define a fictional luxury salon and a soft editorial art direction for portfolio exploration." },
      { title: "Map key journeys", description: "Connect inspiration, service detail, consultation and appointment intent." },
      { title: "Build the prototype", description: "Create the public routes, demonstration logic and protected staff route in a local application." },
      { title: "State the boundary", description: "Keep the project labelled as a personal concept and describe the matcher as rule-based." },
    ],
    technologies: ["Express 4", "HTML", "CSS", "JavaScript", "PostgreSQL", "Node test runner"],
    technologyStatus: "Verified in source",
    intendedBenefits: [
      "Give a salon brand a coherent premium presentation",
      "Make services and inspiration easier to explore",
      "Create a clearer route from interest to booking",
      "Demonstrate how public and staff journeys could connect",
    ],
    image: "/images/projects/studio-54-concept.png",
    imageAlt: "STUDIO 54 luxury hair salon homepage concept",
    imageCaption: "Personal, fictional portfolio concept; not a client commission.",
    demoNote: "The application is available only as a local prototype. No public deployment was verified, so no live-demo link is shown.",
    evidenceNote: "The concept status, routes and stack are based on the local STUDIO 54 source repository. The visual is illustrative.",
  },
  {
    slug: "arco",
    name: "ARCO",
    label: "Personal concept",
    type: "Brand & website concept",
    industry: "Classical music",
    summary:
      "An early personal concept positioned as a classical music experience centred on the art of violin composition.",
    challenge:
      "The available project evidence establishes the subject and creative positioning, but does not contain a completed functional brief, implementation or measurable outcome.",
    solution:
      "The case study is intentionally limited to the verified concept direction. Further flows, features and implementation choices remain unspecified rather than being reconstructed from assumptions.",
    features: [
      "Classical music experience positioning",
      "Violin composition theme",
      "Early brand and website planning direction",
    ],
    process: [
      { title: "Frame the idea", description: "Establish ARCO as a classical music experience." },
      { title: "Define the theme", description: "Centre the creative direction on violin composition." },
      { title: "Evidence next", description: "Confirm the audience, journeys, content, screens and technology before expanding the case study." },
    ],
    technologies: [],
    technologyStatus: "Not specified",
    intendedBenefits: [
      "Give the concept a distinctive classical-music identity",
      "Create a foundation for a future content and experience brief",
    ],
    demoNote: "No runnable source, screenshot set or public deployment was found, so the site does not fabricate an embedded preview.",
    evidenceNote: "Only an early ARCO planning cover was available. Sector, features and technology beyond that source remain deliberately unclaimed.",
  },
  {
    slug: "abs-properties-crm",
    name: "ABS Properties CRM",
    label: "Planned build",
    type: "Property platform",
    industry: "Property",
    summary:
      "A planned property platform for landlord enquiries, listings, valuation requests and future staff-managed operations.",
    challenge:
      "The planning brief focuses on attracting landlord enquiries, presenting residential, commercial and sale listings, and making valuation and viewing requests easier to manage.",
    solution:
      "The documented approach starts with a maintainable public property website and manually managed listings. A secure staff admin area, feed integrations and stronger automation are explicitly treated as later work subject to access, cost and scope confirmation.",
    features: [
      "Planned searchable listings and property detail pages",
      "Landlord, valuation and property-viewing enquiries",
      "Area guides, brochure and staff-managed alerts",
      "Mobile and keyboard-accessible journeys",
      "Future staff login, listing editing and image uploads",
      "Homeflow or Zoopla integration only after provider confirmation",
    ],
    process: [
      { title: "Confirm the brief", description: "Verify business claims, listing inventory, ownership and supplier access before build work." },
      { title: "Build the public foundation", description: "Plan reusable pages, listing data, filters, forms and deployment with manual editing first." },
      { title: "Test real journeys", description: "Require delivery tests, verified listings, mobile and keyboard checks before launch." },
      { title: "Expand deliberately", description: "Scope staff administration and portal feeds separately after the core platform is stable." },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Git"],
    technologyStatus: "Proposed in plan",
    intendedBenefits: [
      "Make landlord and viewing enquiries easier to submit and route",
      "Give verified listings a consistent, searchable structure",
      "Create a maintainable foundation for future staff tools",
      "Avoid promising unsupported valuation or portal integrations",
    ],
    demoNote: "The available evidence is a project plan, not a completed CRM or live demonstration. Proposed functionality is labelled accordingly.",
    evidenceNote: "Scope, sequencing and proposed stack come from the ABS Properties website project plan. Delivery and integration status were not independently confirmed.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const projectTypes = [...new Set(projects.map((project) => project.type))];
export const projectIndustries = [...new Set(projects.map((project) => project.industry))];
