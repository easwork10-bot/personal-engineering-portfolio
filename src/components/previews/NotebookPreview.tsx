/** Tablet/notebook concept for the AI math tutor. */
export function NotebookPreview() {
  return (
    <div className="rounded-xl bg-foreground p-3 md:p-4">
      <div className="grid-lines relative overflow-hidden rounded-lg bg-surface text-foreground">
        <div className="flex items-center justify-between border-b bg-surface px-5 py-3">
          <span className="label-mono">Notebook / Algebra</span>
          <span className="label-mono text-muted-foreground">Page 04</span>
        </div>
        <div className="grid gap-6 p-6 md:grid-cols-[1fr_260px] md:p-10">
          <div>
            <div className="font-display text-5xl font-medium tracking-tight md:text-7xl">
              12 × 12 =
            </div>
            <svg viewBox="0 0 220 40" className="mt-4 h-8 w-52 text-foreground/60" fill="none">
              <path d="M4 30 C 40 10, 70 34, 100 18 S 160 8, 216 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div className="mt-6 font-display text-2xl text-muted-foreground">(10 + 2) × 12</div>
          </div>
          <div className="self-end rounded-md border-l-2 border-primary bg-background p-4">
            <div className="label-mono text-primary">Next step</div>
            <p className="mt-2 text-sm leading-relaxed">
              Break the multiplication into a simpler expression before calculating the final value.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
