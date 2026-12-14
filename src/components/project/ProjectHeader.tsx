import { LocalizedLink } from "@/i18n/LocalizedLink";
import { ProjectNumber, Tag } from "@/components/typography";
import type { ItemId } from "@/content/portfolio";
import { cn } from "@/lib/utils";

/** Shared text block for featured project compositions. */
export function ProjectHeader({
  itemId,
  category,
  title,
  description,
  tags,
  inverse,
  cta,
}: {
  itemId: ItemId;
  category: string;
  title: string[];
  description: string;
  tags: string[];
  inverse?: boolean | undefined;
  cta?: { to: "/work" | "/lab" | "/academic"; label: string } | undefined;
}) {
  return (
    <div>
      <div className="flex items-end gap-5">
        <ProjectNumber
          n={itemId.slice(-2)}
          className={inverse ? "text-graphite-foreground/20" : "text-foreground/10"}
        />
        <span className="label-mono mb-3 text-primary md:mb-5">
          {itemId} / {category}
        </span>
      </div>
      <h3 className="display-lg mt-2">
        {title.map((t) => (
          <span key={t} className="block">
            {t}
          </span>
        ))}
      </h3>
      <p
        className={cn(
          "mt-6 max-w-md text-lg leading-relaxed",
          inverse ? "text-graphite-foreground/70" : "text-muted-foreground",
        )}
      >
        {description}
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map((t) => (
          <Tag key={t} inverse={inverse}>
            {t}
          </Tag>
        ))}
      </div>
      {cta && (
        <div className="mt-10">
          <LocalizedLink
            to={cta.to}
            className="label-mono group inline-flex items-center gap-3 border-b-2 border-primary pb-1 text-[12px]"
          >
            {cta.label}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </LocalizedLink>
        </div>
      )}
    </div>
  );
}
