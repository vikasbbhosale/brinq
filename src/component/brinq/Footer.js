import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Logo } from "./Logo";
function LinkedinIcon({ className }) {
    return (_jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: className, children: [_jsx("path", { d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" }), _jsx("rect", { width: "4", height: "12", x: "2", y: "9" }), _jsx("circle", { cx: "4", cy: "4", r: "2" })] }));
}
function FacebookIcon({ className }) {
    return (_jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: className, children: _jsx("path", { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" }) }));
}
function InstagramIcon({ className }) {
    return (_jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: className, children: [_jsx("rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5" }), _jsx("path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" }), _jsx("line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5" })] }));
}
function TwitterIcon({ className }) {
    return (_jsxs("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: className, children: [_jsx("path", { d: "M4 4l16 16M4 20L20 4" }), _jsx("path", { d: "M4 4l4.5 4.5M20 4l-4.5 4.5M4 20l6-6m6-6 4 4" })] }));
}
const QUICK = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
];
const SERVICES = [
    "Website Development",
    "E-Commerce Development",
    "Digital Marketing",
    "Meta Ads",
    "Google Ads",
    "SEO Optimization",
];
const SOCIALS = [
    { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com" },
    { icon: FacebookIcon, label: "Facebook", href: "https://facebook.com" },
    { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com" },
    { icon: TwitterIcon, label: "X", href: "https://x.com" },
];
export function Footer() {
    return (_jsx("footer", { className: "border-t border-border bg-surface", children: _jsxs("div", { className: "mx-auto max-w-7xl px-4 py-14 sm:px-6", children: [_jsxs("div", { className: "grid gap-10 sm:grid-cols-2 lg:grid-cols-4", children: [_jsxs("div", { children: [_jsx(Logo, {}), _jsx("p", { className: "mt-4 max-w-xs text-sm text-muted-foreground", children: "A digital growth studio building high-converting websites and profitable campaigns." }), _jsx("div", { className: "mt-5 flex gap-2", children: SOCIALS.map((social) => (_jsx("a", { href: social.href, target: "_blank", rel: "noopener noreferrer", "aria-label": social.label, className: "grid h-10 w-10 place-items-center rounded-full border border-border bg-card transition-colors hover:border-primary hover:text-primary", children: _jsx(social.icon, { className: "h-4 w-4" }) }, social.label))) })] }), _jsxs("nav", { "aria-label": "Quick links", children: [_jsx("h3", { className: "text-sm font-semibold uppercase tracking-[0.16em]", children: "Quick Links" }), _jsx("ul", { className: "mt-4 space-y-2.5 text-sm text-muted-foreground", children: QUICK.map((link) => (_jsx("li", { children: _jsx("a", { href: link.href, className: "transition-colors hover:text-primary", children: link.label }) }, link.label))) })] }), _jsxs("nav", { "aria-label": "Services", children: [_jsx("h3", { className: "text-sm font-semibold uppercase tracking-[0.16em]", children: "Services" }), _jsx("ul", { className: "mt-4 space-y-2.5 text-sm text-muted-foreground", children: SERVICES.map((service) => (_jsx("li", { children: _jsx("a", { href: "#services", className: "transition-colors hover:text-primary", children: service }) }, service))) })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-sm font-semibold uppercase tracking-[0.16em]", children: "Get in touch" }), _jsxs("ul", { className: "mt-4 space-y-2.5 text-sm text-muted-foreground", children: [_jsx("li", { children: _jsx("a", { href: "mailto:hello@brinq.agency", className: "hover:text-primary", children: "hello@brinq.agency" }) }), _jsx("li", { children: _jsx("a", { href: "tel:+919999999999", className: "hover:text-primary", children: "+91 99999 99999" }) })] }), _jsx("a", { href: "#contact", className: "mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground", children: "Free Consultation" })] })] }), _jsxs("p", { className: "mt-12 border-t border-border pt-6 text-center text-sm text-muted-foreground", children: ["\u00A9 ", new Date().getFullYear(), " Brinq. Think Beyond. All rights reserved."] })] }) }));
}
