import { useEffect, useRef, useState } from "react";
/** Adds `is-visible` once the element scrolls into view. */
export function useReveal(threshold = 0.15) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el || visible)
            return;
        const observer = new IntersectionObserver((entries) => {
            if (entries.some((e) => e.isIntersecting)) {
                setVisible(true);
                observer.disconnect();
            }
        }, { threshold, rootMargin: "0px 0px -60px 0px" });
        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold, visible]);
    return { ref, visible };
}
/** Counts up to `target` when the element enters the viewport. */
export function useCountUp(target, duration = 1600) {
    const { ref, visible } = useCountRef();
    const [value, setValue] = useState(0);
    useEffect(() => {
        if (!visible)
            return;
        let frame = 0;
        const start = performance.now();
        const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setValue(Math.round(target * eased));
            if (p < 1)
                frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [visible, target, duration]);
    return { ref, value };
}
function useCountRef() {
    return useReveal(0.4);
}
