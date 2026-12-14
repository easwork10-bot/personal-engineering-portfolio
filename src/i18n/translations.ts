import type { Locale } from "./locale";
import { swedishInterface } from "./swedish-interface";
import { swedishContent } from "./swedish-content";
import { swedishDemos } from "./swedish-demos";

const swedish: Readonly<Record<string, string>> = {
  ...swedishContent,
  ...swedishInterface,
  ...swedishDemos,
};

type Localized<T> = T extends string ? string : T;

export function hasSwedishCopy(value: string): boolean {
  return Object.hasOwn(swedish, value);
}

/** Translate display copy at the rendering boundary. IDs and fixture values stay stable. */
export function translate<T>(
  locale: Locale,
  value: T,
  variables?: Readonly<Record<string, string | number>>,
): Localized<T> {
  if (typeof value !== "string") return value as Localized<T>;
  const message = locale === "sv" && hasSwedishCopy(value) ? swedish[value]! : value;
  return (
    variables
      ? message.replace(/\{(\w+)\}/g, (match, name) =>
          Object.hasOwn(variables, name) ? String(variables[name]) : match,
        )
      : message
  ) as Localized<T>;
}
