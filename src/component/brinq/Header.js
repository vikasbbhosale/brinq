import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";
const NAV = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
];
export function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return (_jsxs("header", { className: cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", scrolled ? "glass shadow-soft" : "border-b border-transparent bg-transparent"), children: [_jsxs("div", { className: "mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:py-4", children: [_jsx("a", { href: "#home", className: "min-w-0", "aria-label": "Brinq home", children: _jsx("img", { src: logo, alt: "Brinq Logo", className: "h-20 w-20 " }) }), _jsxs("div", { className: "flex items-center gap-2 lg:gap-6", children: [_jsx("nav", { "aria-label": "Main", className: "hidden items-center gap-1 lg:flex", children: NAV.map((item) => (_jsx("a", { href: item.href, className: "rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground", children: item.label }, item.href))) }), _jsx(ThemeToggle, {}), _jsxs("a", { href: "#contact", className: "hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03] sm:inline-flex", children: [_jsx(Sparkles, { className: "h-4 w-4" }), "Free Consultation"] }), _jsx("button", { type: "button", onClick: () => setOpen((v) => !v), "aria-label": open ? "Close menu" : "Open menu", "aria-expanded": open, className: "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-card lg:hidden", children: open ? _jsx(X, { className: "h-5 w-5" }) : _jsx(Menu, { className: "h-5 w-5" }) })] })] }), open && (_jsxs("nav", { "aria-label": "Mobile", className: "glass animate-fade-in border-t border-border px-4 pb-5 pt-2 lg:hidden", children: [_jsx("ul", { className: "flex flex-col", children: NAV.map((item) => (_jsx("li", { children: _jsx("a", { href: item.href, onClick: () => setOpen(false), className: "block rounded-xl px-3 py-3 text-base font-medium transition-colors hover:bg-secondary", children: item.label }) }, item.href))) }), _jsxs("a", { href: "#contact", onClick: () => setOpen(false), className: "mt-3 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground", children: [_jsx(Sparkles, { className: "h-4 w-4" }), " Free Consultation"] })] }))] }));
}
