/** Placeholders for future media: gallery, video, live demo. UI structure only. */
export function ScreenshotGallery({ count = 3 }: { count?: number }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="grid aspect-[9/16] place-items-center rounded-md border border-dashed bg-surface">
          <span className="label-mono text-muted-foreground">Screen 0{i + 1}</span>
        </div>
      ))}
    </div>
  );
}

export function VideoPlaceholder({ label = "Walkthrough video" }: { label?: string }) {
  return (
    <div className="grid aspect-video place-items-center rounded-lg bg-graphite text-graphite-foreground">
      <div className="text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-line-dark">▶</div>
        <div className="label-mono mt-3 opacity-70">{label} / Pending</div>
      </div>
    </div>
  );
}

export function LiveDemoPlaceholder() {
  return (
    <div className="flex items-center justify-between rounded-md border border-dashed p-5">
      <div>
        <div className="label-mono text-muted-foreground">Live demo</div>
        <div className="mt-1 font-medium">Embedded preview — coming soon</div>
      </div>
      <span className="label-mono text-primary">Status / Planned</span>
    </div>
  );
}
