import { jsx as _jsx } from "react/jsx-runtime";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";
export function Reveal({ children, className, delay = 0, as: Tag = "div", }) {
    const { ref, visible } = useReveal();
    return (_jsx(Tag, { ref: ref, className: cn("reveal", visible && "is-visible", className), style: { transitionDelay: `${delay}ms` }, children: children }));
}
