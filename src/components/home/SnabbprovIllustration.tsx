import { useCopy } from "@/i18n/use-copy";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { SnabbprovDelivery, SnabbprovPlatformCrew } from "./SnabbprovCrew";
import { SnabbprovPlatform } from "./SnabbprovPlatform";
import { useSnabbprovEngagement } from "./useSnabbprovEngagement";
import "./snabbprov-dialogue.css";

const artwork = { width: 1060, height: 550 };
const workers = [
  {
    id: "tablet",
    label: "Tablet worker",
    lines: ["Checking available times…", "Another refresh? Really?", "The slots are hiding."],
    rareLine: "Slot-spotting champion.",
    head: [355, 62],
    target: [366, 112, 56, 109],
  },
  {
    id: "slot",
    label: "Slot technician",
    lines: ["Slot 07 found!", "Mind the aligned pixels.", "I was told fewer bugs."],
    rareLine: "I fixed it with a pixel.",
    head: [616, 106],
    target: [633, 144, 90, 83],
  },
  {
    id: "delivery",
    label: "Delivery worker",
    lines: ["Passing the update along!", "Package sent. Mostly.", "I took the scenic route."],
    rareLine: "Is this production?",
    head: [739, 411],
    target: [734, 466, 66, 108],
  },
] as const;

type Worker = (typeof workers)[number];
type WorkerId = Worker["id"];
type Dialogue = { workerId: WorkerId; line: string };

const x = (value: number) => `${(100 * value) / artwork.width}%`;
const y = (value: number) => `${(100 * value) / artwork.height}%`;

function SlotCallout({ compact = false }: { compact?: boolean }) {
  const t = useCopy();
  return (
    <g
      className={compact ? "snabbprov-callout-compact" : "snabbprov-callout-wide"}
      aria-hidden="true"
    >
      <path
        d={compact ? "M527 225C650 218 706 148 757 98" : "M527 225c127-5 243-11 370-43"}
        fill="none"
        stroke="var(--snabbprov-signal)"
        strokeWidth={compact ? 3 : 1.9}
        strokeDasharray={compact ? "4 8" : "2 5"}
        strokeLinecap="round"
      />
      <circle cx="527" cy="225" r="3" fill="var(--snabbprov-signal)" />
      <circle
        cx={compact ? 721 : 836}
        cy={compact ? 134 : 196}
        r={compact ? 6 : 4}
        fill="var(--snabbprov-signal)"
        stroke="#fbf5f4"
        strokeWidth="1.5"
      />
      <g transform={compact ? "translate(757 38) scale(1.83)" : "translate(897 146)"}>
        <rect
          width="151"
          height="66"
          fill="#f9f3f3"
          stroke="var(--snabbprov-signal)"
          strokeWidth="1.8"
        />
        <text x="16" y="25" fill="var(--snabbprov-signal)" fontSize="15" fontWeight="500">
          {t("SLOT 07")}
        </text>
        <text x="16" y="51" fill="#221c20" fontSize="23" fontWeight="600">
          {t("FOUND")}
        </text>
      </g>
    </g>
  );
}

export function SnabbprovIllustration() {
  const t = useCopy();
  const id = useId();
  const stage = useRef<HTMLDivElement>(null);
  const pointerType = useRef("");
  const turns = useRef({ total: 0, lastRare: 0, nextLine: { tablet: 0, slot: 0, delivery: 0 } });
  const [mouseNearby, setMouseNearby] = useState(false);
  const [discovered, setDiscovered] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [hovered, setHovered] = useState<Dialogue | null>(null);
  const [focused, setFocused] = useState<Dialogue | null>(null);
  const [tapped, setTapped] = useState<Dialogue | null>(null);
  const current = hovered ?? tapped ?? focused;
  const engagedForMinute = useSnabbprovEngagement(stage, current?.workerId);
  const hintWorker = workers.find((worker) => worker.id === current?.workerId) ?? workers[0];

  function activate(worker: Worker): Dialogue {
    const progress = turns.current;
    const count = ++progress.total;
    const enoughTime = engagedForMinute();
    const rare =
      (count >= 15 || enoughTime) && (!progress.lastRare || count - progress.lastRare >= 5);
    let line: string = worker.rareLine;
    if (rare) {
      progress.lastRare = count;
    } else {
      const next = progress.nextLine[worker.id];
      const alreadyVisible = current?.workerId === worker.id && current.line === worker.lines[next];
      const index = alreadyVisible ? (next + 1) % worker.lines.length : next;
      line = worker.lines[index] ?? worker.lines[0];
      progress.nextLine[worker.id] = (index + 1) % worker.lines.length;
    }

    setDiscovered(true);
    setAnnouncement(`${t(worker.label)}: ${t(line)}`);
    return { workerId: worker.id, line };
  }

  useEffect(() => {
    if (!tapped) return;
    function dismissOutside(event: PointerEvent) {
      const character =
        event.target instanceof Element && event.target.closest("[data-snabbprov-character]");
      if (character && stage.current?.contains(character)) return;
      setTapped(null);
      setAnnouncement("");
    }
    document.addEventListener("pointerdown", dismissOutside, true);
    return () => document.removeEventListener("pointerdown", dismissOutside, true);
  }, [tapped]);

  return (
    <figure className="snabbprov-illustration">
      <div
        ref={stage}
        className="snabbprov-crew-stage"
        data-mouse-nearby={mouseNearby}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setMouseNearby(true);
        }}
        onPointerLeave={() => setMouseNearby(false)}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          setHovered(null);
          setFocused(null);
          setTapped(null);
          setAnnouncement("");
        }}
      >
        <svg
          viewBox={`0 0 ${artwork.width} ${artwork.height}`}
          role="img"
          aria-label={t(
            "Snabbprov concept illustration. A crew locates booking slot 07 on an isometric platform, with a service van and receiving station below.",
          )}
          focusable="false"
        >
          <path d="M13 416 530 151l324 160-505 223Z" fill="#e8e3df" opacity="0.28" />
          <SnabbprovPlatform />
          <SnabbprovPlatformCrew />
          <SnabbprovDelivery />
          <SlotCallout />
          <SlotCallout compact />
          <path
            d="M113 548h139m26 0h58m27 0h54m27 0h56m25 0h57m26 0h57m75 0h274"
            fill="none"
            stroke="#c6b5b5"
            strokeWidth="1"
          />
        </svg>
        {workers.map((worker) => (
          <div
            key={worker.id}
            data-snabbprov-character={worker.id}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") {
                setHovered((value) => (value?.workerId === worker.id ? null : value));
              }
            }}
          >
            <button
              type="button"
              className="snabbprov-worker-target"
              data-snabbprov-worker={worker.id}
              aria-label={t(worker.label)}
              aria-describedby={`${id}-${worker.id}`}
              aria-expanded={current?.workerId === worker.id}
              style={{
                left: x(worker.target[0]),
                top: y(worker.target[1]),
                width: x(worker.target[2]),
                height: y(worker.target[3]),
              }}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  setHovered((value) =>
                    value?.workerId === worker.id
                      ? value
                      : { workerId: worker.id, line: worker.lines[0] },
                  );
                }
              }}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) {
                  setFocused({ workerId: worker.id, line: worker.lines[0] });
                }
              }}
              onBlur={() => setFocused((value) => (value?.workerId === worker.id ? null : value))}
              onPointerDown={(event) => {
                pointerType.current = event.pointerType;
              }}
              onPointerCancel={() => {
                pointerType.current = "";
              }}
              onClick={(event) => {
                const kind = pointerType.current;
                pointerType.current = "";
                if (kind === "touch" || kind === "pen") {
                  setHovered(null);
                  setFocused(null);
                  if (tapped?.workerId === worker.id) {
                    setTapped(null);
                    setAnnouncement("");
                  } else {
                    setTapped(activate(worker));
                  }
                } else if (event.detail === 0) {
                  setHovered(null);
                  setTapped(null);
                  setFocused(activate(worker));
                } else {
                  setHovered(activate(worker));
                }
              }}
            />
            <span id={`${id}-${worker.id}`} hidden>
              {t(worker.lines[0])}
            </span>
            {current?.workerId === worker.id && (
              <span
                className="snabbprov-speech"
                aria-hidden="true"
                style={
                  {
                    left: x(worker.head[0]),
                    top: y(worker.head[1]),
                    "--snabbprov-typing-steps": current.line.length,
                  } as CSSProperties
                }
              >
                <span key={current.line}>{t(current.line)}</span>
              </span>
            )}
          </div>
        ))}
        {!discovered && (
          <span
            className="snabbprov-crew-hint"
            aria-hidden="true"
            style={{ left: x(hintWorker.head[0] - 25), top: y(hintWorker.head[1] + 33) }}
          >
            <span>{t("Say hello")}</span>
            <span>{t("Tap to chat")}</span>
          </span>
        )}
        <span className="sr-only" role="status">
          {t(announcement)}
        </span>
      </div>
      <figcaption className="label-mono">{t("Availability · Delivery · Receiving")}</figcaption>
    </figure>
  );
}
