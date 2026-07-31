import { Reveal } from "./Reveal";

const STEPS = [
  { title: "Discovery", desc: "We audit your business, market and funnel to find the real levers." },
  { title: "Strategy", desc: "A prioritised roadmap with targets, channels and timelines." },
  { title: "Development", desc: "Design and build of the site, store or landing system." },
  { title: "Marketing", desc: "Campaigns go live with creative testing and tight tracking." },
  { title: "Growth", desc: "Iterate weekly, scale what works, and compound the results." },
];

export function Process() {
  return (
    <section className="section-y">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Process</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">How we work</h2>
        </Reveal>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 90}>
              <div className="card-hover relative h-full rounded-3xl border border-border bg-card p-6 shadow-soft">
                <span className="font-display text-4xl font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
