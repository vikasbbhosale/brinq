import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
export function ThemeToggle() {
    const [dark, setDark] = useState(false);
    useEffect(() => {
        const stored = localStorage.getItem("brinq-theme");
        const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const isDark = stored ? stored === "dark" : prefers;
        setDark(isDark);
        document.documentElement.classList.toggle("dark", isDark);
    }, []);
    const toggle = () => {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("brinq-theme", next ? "dark" : "light");
    };
    return (_jsx("button", { type: "button", onClick: toggle, "aria-label": dark ? "Switch to light mode" : "Switch to dark mode", className: "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary hover:text-primary", children: dark ? _jsx(Moon, { className: "h-4 w-4" }) : _jsx(Sun, { className: "h-4 w-4" }) }));
}
