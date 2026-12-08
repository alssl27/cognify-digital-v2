import Link from "next/link";
import { services } from "@/lib/content/services";
import { mainNavigation, siteConfig } from "@/lib/site";
import { Logo } from "@/components/ui/logo";
import { CookieSettingsButton } from "@/components/consent/cookie-settings-button";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0910]">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="max-w-md">
            <Logo />
            <p className="mt-6 font-display text-2xl leading-snug font-medium tracking-tight text-white">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 text-sm leading-7 text-violet-100/55">
              Website development, bespoke software, CRM systems and automation for businesses across the UK.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-violet-300 uppercase">Explore</p>
            <ul className="mt-5 space-y-3 text-sm text-violet-100/65">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link className="transition hover:text-white" href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-violet-300 uppercase">Services</p>
            <ul className="mt-5 space-y-3 text-sm text-violet-100/65">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link className="transition hover:text-white" href={`/services/${service.slug}`}>
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-7 text-sm text-violet-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}. {siteConfig.location}.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link className="hover:text-white" href="/privacy">Privacy</Link>
            <Link className="hover:text-white" href="/cookies">Cookies</Link>
            <CookieSettingsButton />
            <a className="hover:text-white" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
