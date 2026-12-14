import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { localizedPath, portfolioPaths } from "@/i18n/locale";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each(portfolioPaths)("shares a route component between languages for %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const english = router.matchRoutes(path).at(-1);
    const swedish = router.matchRoutes(localizedPath(path, "sv")).at(-1);

    expect(english?.routeId).not.toBe(rootRouteId);
    expect(swedish?.routeId).toBe(english?.routeId);
    expect(swedish?.params).toMatchObject({ language: "sv" });
  });
});
