import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <main id="main-content" className="grid min-h-[70dvh] place-items-center pt-24">
      <div className="shell max-w-2xl text-center">
        <p className="eyebrow">Page not found</p>
        <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight text-white sm:text-7xl">This route has moved beyond the map.</h1>
        <p className="mt-6 text-base leading-8 text-violet-100/60">Return to the homepage or explore the services Cognify Digital can shape around your business.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><ButtonLink href="/">Homepage</ButtonLink><ButtonLink href="/services" variant="secondary">Explore Services</ButtonLink></div>
      </div>
    </main>
  );
}
