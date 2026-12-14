import { Link, type LinkComponentProps, type RegisteredRouter } from "@tanstack/react-router";
import type { PortfolioPath } from "./locale";
import { languageRoute } from "./route-language";
import { useLocale } from "./use-copy";

type Destination = ReturnType<typeof languageRoute>["to"];
type Props = Omit<
  LinkComponentProps<"a", RegisteredRouter, string, Destination>,
  "to" | "params"
> & {
  to: PortfolioPath;
};

export function LocalizedLink({ to, ...props }: Props) {
  const locale = useLocale();
  return <Link {...props} {...languageRoute(to, locale)} />;
}
