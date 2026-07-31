import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";
const REVIEWS = [
    {
        quote: "Brinq completely transformed our online presence. Sales increased by 300%.",
        name: "Rahul Sharma",
        role: "Founder, Nexa Retail",
        initials: "RS",
    },
    {
        quote: "Best digital marketing agency we've worked with.",
        name: "Priya Verma",
        role: "Marketing Head, Urbanest",
        initials: "PV",
    },
    {
        quote: "Our Shopify store now generates consistent sales every month.",
        name: "Aman Gupta",
        role: "Owner, Zentro",
        initials: "AG",
    },
    {
        quote: "Google Ads campaigns delivered excellent ROI.",
        name: "Neha Singh",
        role: "Director, Kiro Foods",
        initials: "NS",
    },
];
export function Testimonials() {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const go = useCallback((dir) => {
        setIndex((i) => (i + dir + REVIEWS.length) % REVIEWS.length);
    }, []);
    useEffect(() => {
        if (paused)
            return;
        const id = setInterval(() => go(1), 5000);
        return () => clearInterval(id);
    }, [paused, go]);
    return (_jsx("section", { id: "reviews", className: "section-y bg-surface", children: _jsxs("div", { className: "mx-auto max-w-5xl px-4 sm:px-6", children: [_jsxs(Reveal, { className: "text-center", children: [_jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.2em] text-primary", children: "Reviews" }), _jsx("h2", { className: "mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl", children: "Loved by founders and marketing teams" })] }), _jsxs("div", { className: "relative mt-12", onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false), "aria-roledescription": "carousel", children: [_jsx("div", { className: "overflow-hidden rounded-4xl", children: _jsx("div", { className: "flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]", style: { transform: `translateX(-${index * 100}%)` }, children: REVIEWS.map((review) => (_jsxs("figure", { className: "glass w-full shrink-0 rounded-4xl p-8 shadow-lift sm:p-12", children: [_jsx(Quote, { className: "h-8 w-8 text-primary/40" }), _jsx("div", { className: "mt-4 flex gap-1", "aria-label": "5 out of 5 stars", children: Array.from({ length: 5 }).map((_, i) => (_jsx(Star, { className: "h-4 w-4 fill-accent text-accent" }, i))) }), _jsxs("blockquote", { className: "mt-5 font-display text-xl font-medium leading-snug sm:text-2xl", children: ["\u201C", review.quote, "\u201D"] }), _jsxs("figcaption", { className: "mt-7 flex items-center gap-3", children: [_jsx("span", { className: "grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary font-semibold text-primary-foreground", children: review.initials }), _jsxs("span", { className: "min-w-0", children: [_jsx("span", { className: "block truncate font-semibold", children: review.name }), _jsx("span", { className: "block truncate text-sm text-muted-foreground", children: review.role })] })] })] }, review.name))) }) }), _jsxs("div", { className: "mt-7 flex items-center justify-center gap-4", children: [_jsx("button", { type: "button", onClick: () => go(-1), "aria-label": "Previous review", className: "grid h-10 w-10 place-items-center rounded-full border border-border bg-card transition-colors hover:border-primary hover:text-primary", children: _jsx(ChevronLeft, { className: "h-4 w-4" }) }), _jsx("div", { className: "flex gap-2", children: REVIEWS.map((review, i) => (_jsx("button", { type: "button", onClick: () => setIndex(i), "aria-label": `Go to review ${i + 1}`, className: cn("h-2 rounded-full transition-all", i === index ? "w-7 bg-primary" : "w-2 bg-border") }, review.name))) }), _jsx("button", { type: "button", onClick: () => go(1), "aria-label": "Next review", className: "grid h-10 w-10 place-items-center rounded-full border border-border bg-card transition-colors hover:border-primary hover:text-primary", children: _jsx(ChevronRight, { className: "h-4 w-4" }) })] })] })] }) }));
}
