import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { NAV } from "@/components/navigation/portfolio-navigation";
import { ACADEMIC_ARCHIVE, AI_LAB, FLYTTRADAR, SNABBPROV, THESIS } from "@/content/portfolio";

describe("global portfolio shell", () => {
  it.each([
    ["/", null, null],
    ...NAV.map(({ to }) => [to, to, "page"] as const),
    ["/work/snabbprov/demo", "/work", "location"],
    ["/work/snabbprov/demo/qr", "/work", "location"],
    ["/work/flyttradar/demo", "/work", "location"],
  ] as const)("renders exactly one shared layout for %s", async (path, current, currentType) => {
    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: [path] }),
      context: { queryClient: new QueryClient() },
    });
    await router.load();

    const document = new DOMParser().parseFromString(
      renderToString(<RouterProvider router={router} />),
      "text/html",
    );
    const shell = document.querySelector(".portfolio-shell");
    expect(shell).not.toBeNull();
    expect(document.querySelectorAll(".site-header")).toHaveLength(1);
    expect(document.querySelectorAll(".portfolio-footer")).toHaveLength(1);
    expect(document.querySelectorAll(".portfolio-footer__rail")).toHaveLength(1);
    expect(document.querySelector(".portfolio-footer__rail > :last-child")?.textContent).toBe(
      "End",
    );
    expect(
      Array.from(document.querySelectorAll(".portfolio-footer__contact a"), (link) =>
        link.getAttribute("href"),
      ),
    ).toEqual([
      "mailto:easwork10@gmail.com",
      "https://www.linkedin.com/in/eas-alghiad-82a508259/",
      "https://github.com/easwork10-bot",
      "tel:+46724427800",
    ]);
    expect(Array.from(shell!.children, (element) => element.tagName)).toEqual([
      "HEADER",
      "DIV",
      "FOOTER",
    ]);
    expect(shell!.querySelectorAll(".portfolio-shell__content main")).toHaveLength(1);
    const active = document.querySelectorAll(".site-desktop-nav [aria-current]");
    expect(active).toHaveLength(current ? 1 : 0);
    expect(active[0]?.getAttribute("href") ?? null).toBe(current);
    expect(active[0]?.getAttribute("aria-current") ?? null).toBe(currentType);

    if (path === "/academic") {
      expect(document.querySelector(".academic-hero__eyebrow")?.textContent).toContain(
        THESIS.itemId,
      );
      const entries = ACADEMIC_ARCHIVE.flatMap(({ projects }) => projects);
      const rows = Array.from(document.querySelectorAll(".academic-archive__project"), (row) => [
        row.querySelector(".academic-archive__id")?.textContent,
        row.querySelector("h4")?.textContent,
      ]);
      expect(rows).toEqual(entries.map(({ itemId, name }) => [itemId, name]));
    }
    if (path === "/work") {
      expect(document.querySelector(".sp-work__eyebrow")?.textContent).toContain(SNABBPROV.itemId);
      expect(document.querySelector(".fr-work__eyebrow")?.textContent).toContain(FLYTTRADAR.itemId);
    }
    if (path === "/lab") {
      expect(document.querySelector(".lab-showcase__heading")?.textContent).toBe(`${AI_LAB.name}.`);
      expect(document.querySelector(".infra-lab-showcase__rail")?.textContent).not.toContain("End");
    }
  });
});
