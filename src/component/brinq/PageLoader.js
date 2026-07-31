import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
export function PageLoader() {
    const [done, setDone] = useState(false);
    useEffect(() => {
        const id = setTimeout(() => setDone(true), 700);
        return () => clearTimeout(id);
    }, []);
    return (_jsx("div", { "aria-hidden": true, className: cn("fixed inset-0 z-[60] grid place-items-center bg-background transition-opacity duration-500", done && "pointer-events-none opacity-0"), children: _jsxs("div", { className: "flex flex-col items-center gap-4", children: [_jsx("span", { className: "grid h-14 w-14 animate-pulse place-items-center rounded-2xl bg-primary font-display text-2xl font-bold text-primary-foreground shadow-glow", children: "B" }), _jsx("span", { className: "h-1 w-32 overflow-hidden rounded-full bg-secondary", children: _jsx("span", { className: "block h-full w-1/2 animate-marquee rounded-full bg-accent" }) })] }) }));
}
