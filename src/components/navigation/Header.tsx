import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PERSON } from "@/content/portfolio";

type NavItem = {
  label: string;
  to: "/" | "/work" | "/academic" | "/lab" | "/experience" | "/about";
};

export const NAV: NavItem[] = [
  { label: "Work", to: "/work" },
  { label: "Academic", to: "/academic" },
  { label: "Lab", to: "/lab" },
  { label: "Experience", to: "/experience" },
  { label: "About", to: "/about" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : "";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-sm">
      <div className="container-edit flex h-14 items-center justify-between">
        <Link
          to="/"
          aria-label="Eas Alghiad — Home"
          className="font-display text-lg font-semibold tracking-tight"
          onClick={() => setOpen(false)}
        >
          {PERSON.short}
          <span className="text-primary">/</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 md:flex"
          onMouseLeave={() => setHovered(null)}
        >
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onMouseEnter={() => setHovered(item.label)}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-foreground" }}
              className="label-mono relative px-3 py-2 text-muted-foreground transition-colors hover:text-foreground lg:px-4 [&.active]:after:absolute [&.active]:after:inset-x-3 [&.active]:after:-bottom-[9px] [&.active]:after:h-0.5 [&.active]:after:bg-primary"
            >
              {item.label}
              {hovered === item.label && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute inset-x-4 -bottom-[9px] h-[2px] bg-primary"
                  transition={{ type: "spring", stiffness: 500, damping: 40 }}
                />
              )}
            </Link>
          ))}
        </nav>

        <span className="label-mono hidden text-muted-foreground md:block">{PERSON.name}</span>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            id="mobile-navigation"
            className="fixed inset-x-0 top-14 z-50 h-[calc(100dvh-3.5rem)] overflow-y-auto bg-background md:hidden"
          >
            <nav aria-label="Mobile navigation" className="container-edit flex flex-col pt-6">
              {NAV.map((item, i) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b py-5"
                >
                  <span className="font-display text-4xl font-medium tracking-tight">
                    {item.label}
                  </span>
                  <span className="label-mono text-primary">0{i + 1}</span>
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
