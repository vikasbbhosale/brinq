export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        aria-hidden
        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary font-display text-lg font-bold text-primary-foreground shadow-glow"
      >
        B
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span className="font-display text-xl font-bold tracking-tight">Brinq</span>
        {!compact && (
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Think Beyond
          </span>
        )}
      </span>
    </span>
  );
}
