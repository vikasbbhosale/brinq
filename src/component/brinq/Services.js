import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Code2, ShoppingCart, Megaphone, MonitorPlay, Search, Share2, LineChart, Target, } from "lucide-react";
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
    return (_jsx("section", { id: "services", className: "section-y relative", children: _jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6", children: [_jsxs(Reveal, { className: "max-w-2xl", children: [_jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.2em] text-primary", children: "Services" }), _jsx("h2", { className: "mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl", children: "Everything you need to grow online" }), _jsx("p", { className: "mt-4 text-muted-foreground", children: "One team for design, development and performance marketing \u2014 so strategy and execution never drift apart." })] }), _jsx("ul", { className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4", children: SERVICES.map((service, i) => (_jsx(Reveal, { as: "li", delay: (i % 4) * 80, children: _jsxs("article", { className: "card-hover group h-full rounded-3xl border border-border bg-card p-6 shadow-soft", children: [_jsx("span", { className: "grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground", children: _jsx(service.icon, { className: "h-5 w-5" }) }), _jsx("h3", { className: "mt-5 text-lg font-semibold", children: service.title }), _jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: service.desc })] }) }, service.title))) })] }) }));
}
