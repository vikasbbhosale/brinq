import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";

export function CtaBanner() {
  return (
    <section className="px-4 pb-4 sm:px-6">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-4xl bg-primary px-6 py-14 text-center shadow-lift sm:px-12 lg:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-10 -top-10 h-56 w-56 rounded-full bg-accent/40 blur-3xl animate-float-slow"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-16 right-0 h-64 w-64 rounded-full bg-accent/25 blur-3xl animate-float-slow"
            style={{ animationDelay: "2s" }}
          />
          <h2 className="relative text-3xl font-bold text-primary-foreground sm:text-4xl lg:text-5xl">
            Ready to Grow Your Business?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Get a free 30-minute strategy call and a clear plan for your next quarter of growth.
          </p>
          <a
            href="#contact"
            className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
          >
            Book Free Consultation <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
