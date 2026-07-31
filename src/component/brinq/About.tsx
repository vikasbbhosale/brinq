import { Check, Compass, Rocket } from "lucide-react";
import { Reveal } from "./Reveal";
import { useCountUp } from "@/hooks/use-reveal";

const STATS = [
  { value: 100, suffix: "+", label: "Projects" },
  { value: 50, suffix: "+", label: "Happy Clients" },
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 10, suffix: "M+", label: "Ad Spend Managed" },
];

const REASONS = [
  "Senior team on every project — no juniors learning on your budget",
  "Transparent reporting with revenue, not vanity metrics",
  "Design, build and ads under one roof",
  "Fast turnarounds with weekly delivery cycles",
];

function Stat({ value, suffix, label }: (typeof STATS)[number]) {
  const { ref, value: count } = useCountUp(value);
  return (
    <div ref={ref} className="rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
      <p className="font-display text-3xl font-bold text-primary sm:text-4xl">
        {count}
        {suffix}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="section-y bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">About</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
              A growth partner, not just another agency
            </h2>
            <p className="mt-4 text-muted-foreground">
              Brinq is a digital growth studio helping ambitious brands build and scale online. We
              pair sharp design and clean engineering with performance marketing that is measured in
              revenue — not impressions.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <Rocket className="h-5 w-5 text-primary" />
                <h3 className="mt-4 text-base font-semibold">Our Mission</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Make world-class digital growth accessible to businesses of every size.
                </p>
              </div>
              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <Compass className="h-5 w-5 text-primary" />
                <h3 className="mt-4 text-base font-semibold">Our Vision</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  To be the growth engine behind 1,000 brands that think beyond the ordinary.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-border bg-card p-7 shadow-soft">
              <h3 className="text-lg font-semibold">Why choose Brinq</h3>
              <ul className="mt-5 space-y-4">
                {REASONS.map((reason) => (
                  <li key={reason} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                      <Check className="h-3 w-3" />
                    </span>
                    {reason}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {STATS.map((stat) => (
                <Stat key={stat.label} {...stat} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
