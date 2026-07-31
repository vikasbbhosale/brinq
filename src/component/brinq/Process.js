import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Reveal } from "./Reveal";
const STEPS = [
    { title: "Discovery", desc: "We audit your business, market and funnel to find the real levers." },
    { title: "Strategy", desc: "A prioritised roadmap with targets, channels and timelines." },
    { title: "Development", desc: "Design and build of the site, store or landing system." },
    { title: "Marketing", desc: "Campaigns go live with creative testing and tight tracking." },
    { title: "Growth", desc: "Iterate weekly, scale what works, and compound the results." },
];
export function Process() {
    return (_jsx("section", { className: "section-y", children: _jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6", children: [_jsxs(Reveal, { className: "max-w-2xl", children: [_jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.2em] text-primary", children: "Process" }), _jsx("h2", { className: "mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl", children: "How we work" })] }), _jsx("ol", { className: "mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5", children: STEPS.map((step, i) => (_jsx(Reveal, { as: "li", delay: i * 90, children: _jsxs("div", { className: "card-hover relative h-full rounded-3xl border border-border bg-card p-6 shadow-soft", children: [_jsx("span", { className: "font-display text-4xl font-bold text-accent", children: String(i + 1).padStart(2, "0") }), _jsx("h3", { className: "mt-3 text-base font-semibold", children: step.title }), _jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: step.desc })] }) }, step.title))) })] }) }));
}
