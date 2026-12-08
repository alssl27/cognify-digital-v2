export const siteConfig = {
  name: "Cognify Digital",
  legalName: "Cognify Digital",
  description:
    "UK website development, bespoke software, CRM systems and automation built around the way your business works.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.cognifydigital.uk",
  email: "hello@cognifydigital.co.uk",
  location: "Oldham, Greater Manchester",
  serviceArea: "United Kingdom",
  tagline: "Technology that works the way your business works.",
} as const;

export const mainNavigation = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
