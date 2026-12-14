import { createContext, useContext } from "react";
import type { Locale } from "./locale";
import { translate } from "./translations";

export const LocaleContext = createContext<Locale>("en");

// The default is English for standalone components and the English routes.
export function useLocale() {
  return useContext(LocaleContext);
}

export function useCopy() {
  const locale = useLocale();
  return <T>(value: T, variables?: Readonly<Record<string, string | number>>) =>
    translate(locale, value, variables);
}
