import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export const NAV = [
  { label: "Work", hash: "work" },
  { label: "Academic", hash: "academic" },
  { label: "Lab", hash: "lab" },
  { label: "Experience", hash: "experience" },
  { label: "About", hash: "about" },
] as const;

// Placeholder — replace with real profile URL.
export const GITHUB_URL = "https://github.com/";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-sm">
      <div className="container-edit flex h-14 items-center justify-between">
        <Link to="/" className="font-display text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
          BM<span className="text-primary">/</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" onMouseLeave={() => setHovered(null)}>
          {NAV.map((item) => (
            <Link
              key={item.hash}
              to="/"
              hash={item.hash}
              onMouseEnter={() => setHovered(item.hash)}
              className="label-mono relative px-4 py-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
              {hovered === item.hash && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-x-4 -bottom-[9px] h-[2px] bg-primary"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
            </Link>
          ))}
        </nav>

        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="label-mono hidden hover:text-primary md:block"
        >
          GitHub ↗
        </a>

        <button
          className="label-mono md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? "Close / ×" : `Menu / 0${NAV.length}`}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 top-14 bottom-0 bg-background md:hidden"
          >
            <nav className="container-edit flex flex-col pt-6">
              {NAV.map((item, i) => (
                <Link
                  key={item.hash}
                  to="/"
                  hash={item.hash}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b py-5"
                >
                  <span className="font-display text-4xl font-medium tracking-tight">{item.label}</span>
                  <span className="label-mono text-primary">0{i + 1}</span>
                </Link>
              ))}
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="label-mono mt-8">
                GitHub ↗
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
