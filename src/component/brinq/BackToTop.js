import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
export function BackToTop() {
    const [show, setShow] = useState(false);
    useEffect(() => {
        const onScroll = () => setShow(window.scrollY > 600);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return (_jsx("button", { type: "button", "aria-label": "Back to top", onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }), className: cn("fixed bottom-24 right-6 z-40 grid h-11 w-11 place-items-center rounded-full border border-border bg-card shadow-soft transition-all", show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"), children: _jsx(ArrowUp, { className: "h-4 w-4" }) }));
}
