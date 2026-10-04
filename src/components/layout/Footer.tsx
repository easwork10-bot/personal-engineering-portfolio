import { GITHUB_URL } from "@/components/navigation/Header";

// Placeholder links — replace with real destinations.
const LINKS = [
  { label: "GitHub", href: GITHUB_URL },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Email", href: "mailto:hello@example.com" },
  { label: "CV", href: "#" },
];

export function Footer() {
  return (
    <footer id="about" className="bg-surface">
      <div className="container-edit pt-24 pb-10 md:pt-36">
        <div className="label-mono text-muted-foreground">
          <span className="text-primary">06</span> / Contact
        </div>
        <h2 className="display-xl mt-8">
          Let’s build
          <br />
          something <span className="text-primary">useful.</span>
        </h2>
        <div className="mt-16 grid grid-cols-2 border-t md:grid-cols-4">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group flex items-center justify-between border-b py-6 pr-6 md:border-b-0 md:border-r md:pl-6 md:first:pl-0 md:last:border-r-0"
            >
              <span className="label-mono text-[13px] transition-colors group-hover:text-primary">{l.label}</span>
              <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
            </a>
          ))}
        </div>
        <div className="label-mono mt-16 flex flex-col justify-between gap-2 text-muted-foreground md:flex-row">
          <span>© 2026</span>
          <span>Designed as a system, not a template.</span>
        </div>
      </div>
    </footer>
  );
}
