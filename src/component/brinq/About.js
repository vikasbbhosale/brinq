import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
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
function Stat({ value, suffix, label }) {
    const { ref, value: count } = useCountUp(value);
    return (_jsxs("div", { ref: ref, className: "rounded-3xl border border-border bg-card p-6 text-center shadow-soft", children: [_jsxs("p", { className: "font-display text-3xl font-bold text-primary sm:text-4xl", children: [count, suffix] }), _jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: label })] }));
}
export function About() {
    return (_jsx("section", { id: "about", className: "section-y bg-surface", children: _jsx("div", { className: "mx-auto max-w-7xl px-4 sm:px-6", children: _jsxs("div", { className: "grid gap-12 lg:grid-cols-2 lg:items-start", children: [_jsxs(Reveal, { children: [_jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.2em] text-primary", children: "About" }), _jsx("h2", { className: "mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl", children: "A growth partner, not just another agency" }), _jsx("p", { className: "mt-4 text-muted-foreground", children: "Brinq is a digital growth studio helping ambitious brands build and scale online. We pair sharp design and clean engineering with performance marketing that is measured in revenue \u2014 not impressions." }), _jsxs("div", { className: "mt-8 grid gap-4 sm:grid-cols-2", children: [_jsxs("div", { className: "rounded-3xl border border-border bg-card p-6 shadow-soft", children: [_jsx(Rocket, { className: "h-5 w-5 text-primary" }), _jsx("h3", { className: "mt-4 text-base font-semibold", children: "Our Mission" }), _jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Make world-class digital growth accessible to businesses of every size." })] }), _jsxs("div", { className: "rounded-3xl border border-border bg-card p-6 shadow-soft", children: [_jsx(Compass, { className: "h-5 w-5 text-primary" }), _jsx("h3", { className: "mt-4 text-base font-semibold", children: "Our Vision" }), _jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "To be the growth engine behind 1,000 brands that think beyond the ordinary." })] })] })] }), _jsxs(Reveal, { delay: 120, children: [_jsxs("div", { className: "rounded-3xl border border-border bg-card p-7 shadow-soft", children: [_jsx("h3", { className: "text-lg font-semibold", children: "Why choose Brinq" }), _jsx("ul", { className: "mt-5 space-y-4", children: REASONS.map((reason) => (_jsxs("li", { className: "flex gap-3 text-sm text-muted-foreground", children: [_jsx("span", { className: "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground", children: _jsx(Check, { className: "h-3 w-3" }) }), reason] }, reason))) })] }), _jsx("div", { className: "mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4", children: STATS.map((stat) => (_jsx(Stat, { ...stat }, stat.label))) })] })] }) }) }));
}
