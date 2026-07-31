import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";
import work1 from "@/assets/work-1.jpg";
import work2 from "@/assets/work-2.jpg";
import work3 from "@/assets/work-3.jpg";
import work4 from "@/assets/work-4.jpg";
import work5 from "@/assets/work-5.jpg";
import work6 from "@/assets/work-6.jpg";

const FILTERS = ["All", "Web Development", "E-Commerce", "Marketing", "Ads"] as const;

const PROJECTS = [
  {
    image: work1,
    title: "Vertex Labs SaaS Platform",
    category: "Web Development",
    result: "2.4x signup rate",
  },
  {
    image: work2,
    title: "Nexa Retail Fashion Store",
    category: "E-Commerce",
    result: "+180% online sales",
  },
  {
    image: work3,
    title: "Urbanest Social Campaign",
    category: "Marketing",
    result: "1.2M organic reach",
  },
  { image: work4, title: "Kiro Foods Ads Engine", category: "Ads", result: "6.8x ROAS" },
  {
    image: work5,
    title: "Aurea Studio Corporate Site",
    category: "Web Development",
    result: "-42% bounce rate",
  },
  {
    image: work6,
    title: "Zentro Sneaker Shopify",
    category: "E-Commerce",
    result: "₹1.4Cr revenue",
  },
];

export function Portfolio() {
  const [active, setActive] = useState<(typeof FILTERS)[number]>("All");
  const visible = PROJECTS.filter((p) => active === "All" || p.category === active);

  return (
    <section id="portfolio" className="section-y">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Portfolio
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl">
              Work that moved the numbers
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                  active === filter
                    ? "border-transparent bg-primary text-primary-foreground shadow-glow"
                    : "border-border bg-card text-muted-foreground hover:border-primary hover:text-primary",
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal as="li" key={project.title} delay={(i % 3) * 90}>
              <article className="card-hover group h-full overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.category} project by Brinq`}
                    width={900}
                    height={700}
                    loading="lazy"
                    className="aspect-[9/7] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                    {project.category}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 p-6">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold">{project.title}</h3>
                    <p className="mt-1 text-sm text-primary">{project.result}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
