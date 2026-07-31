import { ArrowRight, PlayCircle, Star } from "lucide-react";
import image from "@/assets/image.png";

const LOGOS = ["Nexa Retail", "Vertex Labs", "Urbanest", "Kiro Foods", "Aurea Studio", "Zentro"];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-28 lg:pb-24 lg:pt-36">
      {/* Animated background elements */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary/25 blur-3xl animate-float-slow" />
        <div
          className="absolute -right-16 top-40 h-80 w-80 rounded-full bg-accent/40 blur-3xl animate-float-slow"
          style={{ animationDelay: "1.5s" }}
        />
        <div className="absolute inset-x-0 top-0 h-[520px] [background:var(--gradient-spot)] opacity-60" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-13 mb-3 px-1 sm:px-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-fade-in">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground shadow-soft">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Think Beyond
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl xl:text-7xl">
            Think Beyond <span className="text-gradient">Digital Growth</span>
          </h1>

          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            We build high-converting websites, run profitable ad campaigns, and help businesses
            scale online.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              <PlayCircle className="h-4 w-4" /> View Portfolio
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
              <span className="ml-1 font-semibold text-foreground">5.0</span> from 50+ clients
            </span>
            <span className="hidden h-4 w-px bg-border sm:block" />
            <span>₹10M+ ad spend managed</span>
          </div>
        </div>

        <div className="relative">
          <div className="glass rounded-4xl p-1 shadow-lift">
            <img
              src={image}
              alt="Abstract 3D shapes representing Brinq's digital growth services"
              width={1000}
              height={1000}
              fetchPriority="high"
              className="w-full rounded-3xl object-cover h-130"
            />
          </div>
          <div className="glass absolute -bottom-6 left-4 rounded-2xl px-5 py-4 shadow-soft sm:left-8">
            <p className="font-display text-2xl font-bold text-primary">+300%</p>
            <p className="text-xs text-muted-foreground">Average revenue lift</p>
          </div>
          <div className="glass absolute -top-4 right-2 hidden rounded-2xl px-5 py-4 shadow-soft sm:block">
            <p className="font-display text-2xl font-bold">100+</p>
            <p className="text-xs text-muted-foreground">Projects delivered</p>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative mt-20 overflow-hidden border-y border-border py-5">
        <div className="flex w-max animate-marquee gap-12 pr-12">
          {[...LOGOS, ...LOGOS].map((logo, i) => (
            <span
              key={i}
              className="whitespace-nowrap font-display text-lg font-semibold text-muted-foreground/70"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
