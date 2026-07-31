import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function PageLoader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setDone(true), 700);
    return () => clearTimeout(id);
  }, []);

  return (
    <div
      aria-hidden
      className={cn(
        "fixed inset-0 z-[60] grid place-items-center bg-background transition-opacity duration-500",
        done && "pointer-events-none opacity-0",
      )}
    >
      <div className="flex flex-col items-center gap-4">
        <span className="grid h-14 w-14 animate-pulse place-items-center rounded-2xl bg-primary font-display text-2xl font-bold text-primary-foreground shadow-glow">
          B
        </span>
        <span className="h-1 w-32 overflow-hidden rounded-full bg-secondary">
          <span className="block h-full w-1/2 animate-marquee rounded-full bg-accent" />
        </span>
      </div>
    </div>
  );
}
