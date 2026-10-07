import { Link } from "@tanstack/react-router";
import { NAV } from "@/components/navigation/Header";
import { PERSON } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="bg-surface">
      <div className="container-edit pt-24 pb-10 md:pt-32">
        <div className="label-mono text-muted-foreground">
          <span className="text-primary">—</span> / Index
        </div>
        <h2 className="display-xl mt-8">
          {PERSON.name.split(" ")[0]}
          <br />
          <span className="text-muted-foreground">{PERSON.name.split(" ")[1]}</span>
          <span className="text-primary">.</span>
        </h2>
        <nav className="mt-16 grid grid-cols-2 border-t md:grid-cols-5">
          {NAV.map((l, i) => (
            <Link
              key={l.label}
              to={l.to}
              {...(l.hash ? { hash: l.hash } : {})}
              className="group flex items-center justify-between border-b py-6 pr-6 md:border-b-0 md:border-r md:pl-6 md:first:pl-0 md:last:border-r-0"
            >
              <span className="label-mono text-[13px] transition-colors group-hover:text-primary">
                <span className="text-muted-foreground">0{i + 1} </span>
                {l.label}
              </span>
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
          ))}
        </nav>
        <div className="label-mono mt-16 flex flex-col justify-between gap-2 text-muted-foreground md:flex-row">
          <span>© 2026 {PERSON.name}</span>
          <span>{PERSON.education}</span>
        </div>
      </div>
    </footer>
  );
}
