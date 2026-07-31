import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "./Reveal";
export function Contact() {
    const [sending, setSending] = useState(false);
    const onSubmit = (e) => {
        e.preventDefault();
        setSending(true);
        const form = e.currentTarget;
        setTimeout(() => {
            setSending(false);
            form.reset();
            toast.success("Thanks! Our team will reach out within 24 hours.");
        }, 700);
    };
    return (_jsx("section", { id: "contact", className: "section-y", children: _jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]", children: [_jsxs(Reveal, { children: [_jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.2em] text-primary", children: "Contact" }), _jsx("h2", { className: "mt-3 text-3xl font-bold sm:text-4xl lg:text-5xl", children: "Let's build your growth plan" }), _jsx("p", { className: "mt-4 text-muted-foreground", children: "Tell us where you are today and where you want to be. We'll reply within one business day." }), _jsxs("ul", { className: "mt-8 space-y-4 text-sm", children: [_jsxs("li", { className: "flex items-center gap-3", children: [_jsx("span", { className: "grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-secondary text-primary", children: _jsx(Phone, { className: "h-4 w-4" }) }), _jsx("a", { href: "tel:+919999999999", className: "hover:text-primary", children: "+91 99999 99999" })] }), _jsxs("li", { className: "flex items-center gap-3", children: [_jsx("span", { className: "grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-secondary text-primary", children: _jsx(Mail, { className: "h-4 w-4" }) }), _jsx("a", { href: "mailto:hello@brinq.agency", className: "hover:text-primary", children: "hello@brinq.agency" })] }), _jsxs("li", { className: "flex items-center gap-3", children: [_jsx("span", { className: "grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-secondary text-primary", children: _jsx(MapPin, { className: "h-4 w-4" }) }), _jsx("span", { className: "text-muted-foreground", children: "Remote-first \u00B7 Serving clients worldwide" })] })] })] }), _jsx(Reveal, { delay: 120, children: _jsxs("form", { onSubmit: onSubmit, className: "rounded-4xl border border-border bg-card p-6 shadow-soft sm:p-8", children: [_jsxs("div", { className: "grid gap-5 sm:grid-cols-2", children: [_jsx(Field, { id: "name", label: "Name", placeholder: "Your full name" }), _jsx(Field, { id: "email", label: "Email", type: "email", placeholder: "you@company.com" }), _jsx("div", { className: "sm:col-span-2", children: _jsx(Field, { id: "phone", label: "Phone", type: "tel", placeholder: "+91 00000 00000" }) }), _jsxs("div", { className: "sm:col-span-2", children: [_jsx("label", { htmlFor: "message", className: "mb-2 block text-sm font-medium", children: "Message" }), _jsx("textarea", { id: "message", name: "message", required: true, rows: 5, placeholder: "Tell us about your project and goals", className: "w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" })] })] }), _jsxs("button", { type: "submit", disabled: sending, className: "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.01] disabled:opacity-60 sm:w-auto", children: [sending ? "Sending…" : "Submit", " ", _jsx(Send, { className: "h-4 w-4" })] })] }) })] }) }));
}
function Field({ id, label, type = "text", placeholder, }) {
    return (_jsxs("div", { children: [_jsx("label", { htmlFor: id, className: "mb-2 block text-sm font-medium", children: label }), _jsx("input", { id: id, name: id, type: type, required: true, placeholder: placeholder, className: "w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring" })] }));
}
