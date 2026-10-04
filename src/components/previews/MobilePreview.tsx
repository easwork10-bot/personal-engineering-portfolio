/** Concept mobile app frame. Values are illustrative, not live data. */
export function MobilePreview() {
  const rows = [
    { k: "Navigering", v: 72 },
    { k: "Säkerhet", v: 48 },
    { k: "Fordon", v: 31 },
  ];
  return (
    <div className="relative mx-auto w-[260px] rounded-[38px] bg-graphite p-[10px] md:w-[290px]">
      <div className="overflow-hidden rounded-[30px] bg-surface">
        <div className="flex items-center justify-between px-6 pt-4 pb-2">
          <span className="label-mono text-[10px]">09:41</span>
          <span className="h-5 w-20 rounded-full bg-graphite" />
          <span className="label-mono text-[10px]">5G</span>
        </div>
        <div className="px-5 pt-4 pb-8">
          <div className="label-mono text-primary">Delprov 1</div>
          <div className="mt-2 font-display text-2xl font-medium tracking-tight">Fortsätt plugga</div>
          <div className="mt-5 rounded-md bg-primary p-4 text-primary-foreground">
            <div className="label-mono text-[10px] opacity-80">Nästa lektion</div>
            <div className="mt-1 text-sm font-medium">Väjningsplikt i korsning</div>
            <div className="label-mono mt-4 text-[10px]">Starta →</div>
          </div>
          <div className="mt-6 space-y-4">
            {rows.map((r) => (
              <div key={r.k}>
                <div className="label-mono flex justify-between text-[10px]">
                  <span>{r.k}</span>
                  <span className="text-muted-foreground">{r.v}%</span>
                </div>
                <div className="mt-1.5 h-[3px] bg-muted">
                  <div className="h-full bg-foreground" style={{ width: `${r.v}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-7 grid grid-cols-2 gap-2">
            <div className="rounded-xs border p-3">
              <div className="label-mono text-[9px] text-muted-foreground">Checkpoint</div>
              <div className="mt-1 text-sm font-medium">Ämne 2</div>
            </div>
            <div className="rounded-xs border p-3">
              <div className="label-mono text-[9px] text-muted-foreground">Provtest</div>
              <div className="mt-1 text-sm font-medium">Fullt prov</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
