import {
  Code2,
  ShoppingCart,
  Megaphone,
  MonitorPlay,
  Search,
  Share2,
  LineChart,
  Target,
} from "lucide-react";
import { Reveal } from "./Reveal";

const SERVICES = [
  {
    icon: Code2,
    title: "Website Development",
    desc: "Fast, accessible, conversion-first websites built on modern frameworks.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Development",
    desc: "Shopify and custom storefronts engineered to sell around the clock.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    desc: "Full-funnel strategy that turns attention into measurable revenue.",
  },
  {
    icon: MonitorPlay,
    title: "Meta Ads",
    desc: "Creative-led Facebook & Instagram campaigns with profitable ROAS.",
  },
  {
    icon: Target,
    title: "Google Ads",
    desc: "Search, Shopping and Performance Max built around buying intent.",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    desc: "Content systems that grow communities and keep brands top of mind.",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    desc: "Technical, on-page and content SEO that compounds month over month.",
  },
  {
    icon: LineChart,
    title: "Lead Generation",
    desc: "Qualified pipeline through landing pages, funnels and automation.",
  },
];

export function Services() {
  return (
    <section id="services" className="section-y relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Services</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
            Everything you need to grow online
          </h2>
          <p className="mt-4 text-muted-foreground">
            One team for design, development and performance marketing — so strategy and execution
            never drift apart.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => (
            <Reveal as="li" key={service.title} delay={(i % 4) * 80}>
              <article className="card-hover group h-full rounded-3xl border border-border bg-card p-6 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
