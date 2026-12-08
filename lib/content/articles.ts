import { estimateReadingTime } from "@/lib/utils";

export const articleCategories = [
  "Business technology",
  "CRM & operations",
  "Development",
  "Web performance",
] as const;

export type ArticleCategory = (typeof articleCategories)[number];

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: ArticleCategory;
  publishedAt: string;
  intro: string;
  sections: ArticleSection[];
  relatedSlugs: string[];
};

export const articles: Article[] = [
  {
    slug: "plan-bespoke-business-system",
    title: "How to plan a bespoke business system before development starts",
    description:
      "A practical framework for defining users, workflows, data and release scope before commissioning bespoke software.",
    category: "Business technology",
    publishedAt: "2026-12-07",
    intro:
      "The strongest bespoke systems start with a clear operational problem, not a list of fashionable features. A short, evidence-led discovery phase can expose the decisions that shape cost, risk and long-term usefulness before code is written.",
    sections: [
      {
        heading: "Start with the work, not the interface",
        paragraphs: [
          "Describe the current process from the first trigger to the final outcome. Include the people involved, information they need, tools they touch and points where work is delayed or repeated. This creates a shared picture of the operation instead of jumping straight to screens.",
          "Look for the moments where judgement matters. Software can support a decision without automatically making it, and that distinction is important when the action affects customers, money or sensitive records.",
        ],
        bullets: [
          "What event starts the process?",
          "Who owns each decision and hand-off?",
          "Which information is trusted, duplicated or regularly missing?",
          "What must still work if an integration is unavailable?",
        ],
      },
      {
        heading: "Define users and permissions early",
        paragraphs: [
          "A role is more than a job title. Two people in the same team may need different access because one approves changes while another prepares them. Map what each role can view, create, update, export and delete before data structures become difficult to change.",
          "Treat administrative access as a separate responsibility. Private operational data should be protected by server-side authorisation and database policy, not simply hidden from the navigation.",
        ],
      },
      {
        heading: "Agree what the first release must prove",
        paragraphs: [
          "A useful first release completes one meaningful journey end to end. It should not be a collection of half-built modules. Choose the workflow that removes the clearest constraint or tests the most important assumption, then defer everything that is not necessary for that outcome.",
          "Write acceptance criteria in plain language. A team member should be able to describe what success looks like, what happens when information is invalid and how the process recovers from a failed external service.",
        ],
      },
      {
        heading: "Plan ownership as part of the product",
        paragraphs: [
          "Before launch, document where the source code, database, domain, environments and third-party accounts live. The business should understand who can deploy, rotate credentials, restore data and respond to an incident.",
          "A maintainable system also needs a route for feedback. Review real usage after launch, compare it with the original process and prioritise improvements using evidence rather than adding features by instinct.",
        ],
      },
    ],
    relatedSlugs: ["crm-foundations-before-automation", "api-integration-planning-checklist"],
  },
  {
    slug: "crm-foundations-before-automation",
    title: "What your CRM needs before you add automation",
    description:
      "Why clear ownership, reliable records and visible next actions should come before automated CRM workflows.",
    category: "CRM & operations",
    publishedAt: "2026-12-07",
    intro:
      "Automation magnifies the quality of the process underneath it. If records are inconsistent or responsibilities are unclear, faster triggers can create faster confusion. These foundations make CRM automation safer and more useful.",
    sections: [
      {
        heading: "A shared definition of the record",
        paragraphs: [
          "Decide what a contact, organisation, enquiry, opportunity and project mean in your business. If the team uses those terms differently, reports and automated actions will be unreliable even when the software behaves exactly as configured.",
          "Make required information proportionate. Demanding too much too early encourages placeholder values; asking for too little makes later decisions difficult. Capture information when it becomes relevant to the journey.",
        ],
      },
      {
        heading: "Clear ownership and next actions",
        paragraphs: [
          "Every active record should show who is responsible and what should happen next. A status alone is rarely enough. Pair it with an owner, an expected action and, where useful, a due date or reason the work is waiting.",
          "This clarity makes reminders meaningful. Without it, automated notifications become noise and people begin to ignore them.",
        ],
        bullets: [
          "Keep status options specific and mutually understandable.",
          "Record why an item was closed, paused or lost.",
          "Make reassignment visible rather than silently changing ownership.",
          "Avoid notifications that do not tell the recipient what to do.",
        ],
      },
      {
        heading: "Data quality rules the team can maintain",
        paragraphs: [
          "Validation can prevent malformed email addresses or missing required fields, but it cannot decide whether information is still current. Give the team a simple way to identify duplicates, correct records and see when important details were last confirmed.",
          "If data arrives from another system, define which source is authoritative. Two-way synchronisation without clear ownership can overwrite a correct change with an older one.",
        ],
      },
      {
        heading: "Add automation in observable steps",
        paragraphs: [
          "Start with a low-risk workflow whose result can be checked easily. Log when it ran, what record triggered it and whether the external action succeeded. Retries should be safe, so the same event cannot create duplicate messages or records.",
          "Keep approval points where judgement matters. Good automation removes repetitive handling while leaving the team in control of consequential decisions.",
        ],
      },
    ],
    relatedSlugs: ["plan-bespoke-business-system", "api-integration-planning-checklist"],
  },
  {
    slug: "api-integration-planning-checklist",
    title: "API integration planning: a practical checklist",
    description:
      "The questions to answer about access, data, failures and ownership before connecting business systems.",
    category: "Development",
    publishedAt: "2026-12-07",
    intro:
      "An API being available does not automatically make an integration viable. Access terms, data mapping, limits and failure behaviour all affect whether the connection will be reliable in day-to-day use.",
    sections: [
      {
        heading: "Confirm access and commercial constraints",
        paragraphs: [
          "Check that the required endpoints exist on the account plan the business will use. Review authentication options, rate limits, data retention and any restrictions on storing or displaying returned information.",
          "Use a development or sandbox environment where the provider offers one. Test accounts should contain fictional information and should never be connected to live customer communications by accident.",
        ],
      },
      {
        heading: "Map meaning, not just field names",
        paragraphs: [
          "Two systems can both have a field called status while using completely different values and business rules. Document how each source value maps to the destination, what happens to unknown values and which system is allowed to change the information later.",
          "Dates, currencies, addresses and identifiers deserve particular care. Preserve a stable external identifier so records can be updated without relying on names or email addresses that may change.",
        ],
      },
      {
        heading: "Design the failure path",
        paragraphs: [
          "Assume that requests will time out, credentials will expire and providers will return unexpected responses. Set explicit timeouts, retry only when it is safe and surface failures where somebody can act on them.",
          "For important operations, use idempotency so repeating the same request does not create a duplicate charge, email or record. Keep enough structured logging to diagnose a problem without writing sensitive payloads into general logs.",
        ],
        bullets: [
          "What should the user see while work is pending?",
          "Which failures can retry automatically?",
          "Who is alerted when manual action is required?",
          "How can a failed item be replayed safely?",
        ],
      },
      {
        heading: "Document operation and change",
        paragraphs: [
          "Record where credentials are managed, how webhooks are verified and how the integration can be disabled without damaging source data. Providers change APIs, so ownership of upgrades must be explicit.",
          "Monitoring should answer business questions as well as technical ones: whether expected events arrived, how long they took and how many need attention.",
        ],
      },
    ],
    relatedSlugs: ["plan-bespoke-business-system", "crm-foundations-before-automation"],
  },
  {
    slug: "accessible-website-project-wcag-22",
    title: "Building accessibility into a website project",
    description:
      "Practical ways to make keyboard access, content structure, forms and motion part of the delivery process.",
    category: "Development",
    publishedAt: "2026-12-07",
    intro:
      "Accessibility works best as a design and engineering constraint from the start. Retrofitting it at the end is slower, and it often misses problems created by the content model or interaction design.",
    sections: [
      {
        heading: "Begin with structure and language",
        paragraphs: [
          "Use headings to describe the information hierarchy, not to achieve a visual size. Landmarks, meaningful link text and a logical reading order help people navigate with assistive technology and also make complex pages easier for everyone to scan.",
          "Write instructions that explain the action or information required. Avoid relying only on colour, position or visual shape to communicate meaning.",
        ],
      },
      {
        heading: "Design every interaction for the keyboard",
        paragraphs: [
          "A visitor should be able to reach, understand and operate every control without a mouse. Focus must be clearly visible, follow a sensible order and move predictably when a dialog or full-screen menu opens and closes.",
          "Prefer native elements such as buttons, links, inputs and details. They provide useful semantics and keyboard behaviour that custom elements otherwise need to recreate carefully.",
        ],
      },
      {
        heading: "Make forms explain what happened",
        paragraphs: [
          "Every field needs a persistent label. Required formats should be described before submission, and validation errors should identify both the affected field and how to correct it. Move focus or provide an error summary when a long form fails.",
          "Success states matter too. Confirm what was received and what the person should expect next without relying on a fleeting toast message.",
        ],
      },
      {
        heading: "Test beyond an automated score",
        paragraphs: [
          "Automated tools are valuable for repeatable checks, but they cannot judge whether alternative text is useful or a journey makes sense. Combine them with keyboard review, screen-reader spot checks, zoom and reflow testing, and evaluation across reduced-motion and contrast preferences.",
          "Keep accessibility in regression testing as the site evolves. A compliant component can still be used incorrectly when content or context changes.",
        ],
      },
    ],
    relatedSlugs: ["core-web-vitals-practical-guide", "website-brief-that-gets-useful-proposals"],
  },
  {
    slug: "core-web-vitals-practical-guide",
    title: "Core Web Vitals: a practical guide for business websites",
    description:
      "How page weight, loading priorities and interaction design influence the experience behind performance metrics.",
    category: "Web performance",
    publishedAt: "2026-12-07",
    intro:
      "Performance is not a final optimisation pass. Images, fonts, third-party scripts, animation and rendering strategy all shape how quickly a page becomes useful and how stable it feels while loading.",
    sections: [
      {
        heading: "Optimise the experience visitors actually see first",
        paragraphs: [
          "Identify the main content in the first viewport and make it cheap to deliver. A large decorative image or 3D scene should not delay the headline and primary action. Use responsive assets, sensible dimensions and a lightweight fallback when richer effects are unavailable.",
          "Avoid loading every capability on every page. Route-level code splitting and lazy loading allow an article or contact page to stay focused even when another part of the site uses heavier interaction code.",
        ],
      },
      {
        heading: "Reserve space to prevent movement",
        paragraphs: [
          "Images, embeds and asynchronous interface elements need known dimensions or aspect ratios. When space is reserved, later content does not push buttons and paragraphs away while somebody is trying to read or interact.",
          "Font loading can also shift text. Use a suitable fallback, a controlled font strategy and a type scale that remains readable if the preferred font has not arrived yet.",
        ],
      },
      {
        heading: "Keep interaction work proportionate",
        paragraphs: [
          "Long JavaScript tasks make a page feel unresponsive even after it looks complete. Reduce client-side code, avoid unnecessary hydration and move work to the server when the interaction does not need browser state.",
          "Animation should rely on efficient properties and respect reduced-motion preferences. A decorative effect should never block navigation or form input.",
        ],
      },
      {
        heading: "Measure in context",
        paragraphs: [
          "Laboratory tests are useful during development because conditions are repeatable. Field data adds the variation of real devices, networks and journeys. Use both, then investigate individual templates rather than treating one site-wide score as the whole story.",
          "Performance budgets help prevent regressions. Define limits for page weight, major images and third-party scripts, and review them whenever a new tool or campaign tag is proposed.",
        ],
      },
    ],
    relatedSlugs: ["accessible-website-project-wcag-22", "website-brief-that-gets-useful-proposals"],
  },
  {
    slug: "website-brief-that-gets-useful-proposals",
    title: "How to write a website brief that gets useful proposals",
    description:
      "A concise website brief template focused on audiences, outcomes, evidence, constraints and ownership.",
    category: "Business technology",
    publishedAt: "2026-12-07",
    intro:
      "A useful brief gives a development partner enough context to ask better questions. It does not need to prescribe every page or technology before discovery has tested the assumptions.",
    sections: [
      {
        heading: "Describe the business and the change you need",
        paragraphs: [
          "Explain what the business does, who it serves and why the website matters now. Name the operational or commercial problem behind the project: unclear enquiries, difficult publishing, an outdated offer or a journey that no longer reflects the service.",
          "If a current site exists, include evidence such as common customer questions, search performance, support requests or analytics that you are permitted to share. Evidence is more useful than a request to make the site feel modern.",
        ],
      },
      {
        heading: "Prioritise audiences and outcomes",
        paragraphs: [
          "List the main visitor groups and what each needs to understand or do. Choose a small number of outcomes that can guide decisions, such as better-qualified enquiries, clearer service comparison or fewer support questions.",
          "Avoid turning the brief into a fixed sitemap too early. Share known content and required journeys, then allow the structure to emerge from discovery.",
        ],
      },
      {
        heading: "State constraints openly",
        paragraphs: [
          "Include timing, budget range, compliance needs, existing systems, approval responsibilities and any platform that must remain. A constraint does not weaken the brief; it prevents unsuitable proposals and helps the team shape a realistic first release.",
        ],
        bullets: [
          "Who owns the domain, hosting and current source files?",
          "Which systems or APIs must the site connect to?",
          "Who supplies and approves copy, imagery and legal content?",
          "Is there a fixed event or operational deadline?",
        ],
      },
      {
        heading: "Ask how the work will be verified",
        paragraphs: [
          "A proposal should explain how accessibility, responsive behaviour, forms, performance and deployment will be tested. It should distinguish assumptions from confirmed integrations and describe what the business needs to provide before launch.",
          "Finally, agree ownership after release: documentation, account access, support boundaries and how future changes will be evaluated.",
        ],
      },
    ],
    relatedSlugs: ["plan-bespoke-business-system", "core-web-vitals-practical-guide"],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getArticleReadingTime(article: Article) {
  const text = [
    article.title,
    article.description,
    article.intro,
    ...article.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
  ].join(" ");
  return estimateReadingTime(text);
}

export function getRelatedArticles(article: Article) {
  return article.relatedSlugs
    .map((slug) => getArticle(slug))
    .filter((item): item is Article => Boolean(item));
}
