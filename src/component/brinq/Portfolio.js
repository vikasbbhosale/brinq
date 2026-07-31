import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
const FILTERS = ["All", "Web Development", "E-Commerce", "Marketing", "Ads"];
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
    const [active, setActive] = useState("All");
    const visible = PROJECTS.filter((p) => active === "All" || p.category === active);
    return (_jsx("section", { id: "portfolio", className: "section-y", children: _jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6", children: [_jsxs(Reveal, { className: "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between", children: [_jsxs("div", { className: "max-w-2xl", children: [_jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.2em] text-primary", children: "Portfolio" }), _jsx("h2", { className: "mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl", children: "Work that moved the numbers" })] }), _jsx("div", { className: "flex flex-wrap gap-2", children: FILTERS.map((filter) => (_jsx("button", { type: "button", onClick: () => setActive(filter), className: cn("rounded-full border px-4 py-2 text-sm font-medium transition-all", active === filter
                                    ? "border-transparent bg-primary text-primary-foreground shadow-glow"
                                    : "border-border bg-card text-muted-foreground hover:border-primary hover:text-primary"), children: filter }, filter))) })] }), _jsx("ul", { className: "mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: visible.map((project, i) => (_jsx(Reveal, { as: "li", delay: (i % 3) * 90, children: _jsxs("article", { className: "card-hover group h-full overflow-hidden rounded-3xl border border-border bg-card shadow-soft", children: [_jsxs("div", { className: "relative overflow-hidden", children: [_jsx("img", { src: project.image, alt: `${project.title} — ${project.category} project by Brinq`, width: 900, height: 700, loading: "lazy", className: "aspect-[9/7] w-full object-cover transition-transform duration-500 group-hover:scale-105" }), _jsx("span", { className: "absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground", children: project.category })] }), _jsxs("div", { className: "flex items-start justify-between gap-4 p-6", children: [_jsxs("div", { className: "min-w-0", children: [_jsx("h3", { className: "truncate text-base font-semibold", children: project.title }), _jsx("p", { className: "mt-1 text-sm text-primary", children: project.result })] }), _jsx(ArrowUpRight, { className: "h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" })] })] }) }, project.title))) })] }) }));
}
