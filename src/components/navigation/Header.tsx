import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PERSON } from "@/content/portfolio";
import { HOME_SECTIONS, getActiveHomeSection, type HomeSection } from "./home-navigation";
import { HeaderPanelGeometry } from "./HeaderPanelGeometry";
import { NAV, getCurrentPortfolioLink } from "./portfolio-navigation";
import "./header.css";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [homeSection, setHomeSection] = useState<HomeSection | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const router = useRouter();
  const pathname = useRouterState({
    select: (state) => (state.resolvedLocation ?? state.location).pathname,
  });
  const currentLink = getCurrentPortfolioLink(pathname, homeSection);

  useEffect(
    () =>
      router.subscribe("onBeforeNavigate", ({ pathChanged }) => {
        setOpen(false);
        if (pathChanged) setHomeSection(null);
      }),
    [router],
  );

  useEffect(() => {
    if (pathname !== "/") return;

    const main = document.querySelector("main");
    const sections = HOME_SECTIONS.map(([path, selector]) => ({
      path,
      element: main?.querySelector(selector),
    }));
    let frame: number | null = null;

    function update() {
      frame = null;
      const activationLine = (headerRef.current?.getBoundingClientRect().bottom ?? 0) + 16;
      setHomeSection(
        getActiveHomeSection(
          sections.flatMap(({ path, element }) =>
            element ? [{ path, top: element.getBoundingClientRect().top }] : [],
          ),
          activationLine,
        ),
      );
    }

    function scheduleUpdate() {
      frame ??= window.requestAnimationFrame(update);
    }

    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(scheduleUpdate);
    if (main) observer?.observe(main);
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("pageshow", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("popstate", scheduleUpdate);
    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("pageshow", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      window.removeEventListener("popstate", scheduleUpdate);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    const root = document.documentElement;
    const previousGutter = root.style.scrollbarGutter;
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = "stable";
    document.body.style.overflow = "hidden";
    const handleMenuKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }

      if (event.key !== "Tab") return;
      const items = headerRef.current?.querySelectorAll<HTMLElement>(
        ".site-brand, .site-menu-toggle, .site-mobile-nav a",
      );
      if (!items?.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    };
    const closeOnDesktop = () => {
      if (menuButtonRef.current?.getClientRects().length === 0) setOpen(false);
    };
    window.addEventListener("keydown", handleMenuKey);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      document.body.style.overflow = previous;
      root.style.scrollbarGutter = previousGutter;
      window.removeEventListener("keydown", handleMenuKey);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="site-header">
      <div className="site-header-inner">
        <HeaderPanelGeometry />
        <div className="site-brand-group">
          <Link
            to="/"
            aria-label={`${PERSON.name} — Home`}
            className="site-brand"
            onClick={() => setOpen(false)}
          >
            {`${PERSON.short}/`}
          </Link>
          <span className="site-portfolio-identity">Software Portfolio</span>
        </div>

        <nav
          aria-label="Main navigation"
          className="site-desktop-nav"
          onMouseLeave={() => setHovered(null)}
        >
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onMouseEnter={() => setHovered(item.label)}
              activeOptions={{ exact: true, includeSearch: false }}
              aria-current={currentLink?.to === item.to ? currentLink.current : undefined}
              className="site-nav-link"
            >
              <span className="site-nav-number">
                {item.sectionId}
                <span className="site-nav-separator"> /</span>
              </span>
              <span className="site-nav-label">{item.label}</span>
              {hovered === item.label && (
                <motion.span
                  {...(reduce ? {} : { layoutId: "nav-indicator" })}
                  className="site-nav-hover-line"
                  transition={
                    reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }
                  }
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="site-header-meta">
          <div className="site-identity">
            <span>{PERSON.name}</span>
            <span>Software Engineer</span>
          </div>
        </div>

        <Button
          ref={menuButtonRef}
          type="button"
          variant="ghost"
          size="icon"
          className="site-menu-toggle"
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
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            {...(reduce ? { transition: { duration: 0 } } : {})}
            id="mobile-navigation"
            className="site-mobile-panel"
          >
            <nav aria-label="Mobile navigation" className="site-mobile-nav container-edit">
              {NAV.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: true, includeSearch: false }}
                  aria-current={currentLink?.to === item.to ? currentLink.current : undefined}
                  className="site-mobile-link"
                >
                  <span className="site-mobile-number">{item.sectionId}</span>
                  <span className="site-mobile-label">{item.label}</span>
                  <span aria-hidden="true" className="site-mobile-arrow">
                    →
                  </span>
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
