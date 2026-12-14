import { describe, expect, it } from "vitest";
import { accountJourney } from "@/components/demo/accountJourney";
import { bankidJourney } from "@/components/demo/bankidJourney";
import { bookingReadJourney, bookingSyncJourney } from "@/components/demo/bookingJourney";
import { emailJourney } from "@/components/demo/emailJourney";
import { identityJourney } from "@/components/demo/identityJourney";
import { monitoringJourney } from "@/components/demo/monitoringJourney";
import { settingsJourneys } from "@/components/demo/settingsJourney";
import { watcherJourney } from "@/components/demo/watcherJourney";
import { ACADEMIC_ARCHIVE, PERSON, THESIS } from "@/content/portfolio";
import { renderErrorPage } from "@/lib/error-page";
import { localeFromPath, localizedPath, portfolioPath, portfolioPaths } from "./locale";
import { hasSwedishCopy, translate } from "./translations";

describe("portfolio localization", () => {
  it.each(portfolioPaths)("keeps equivalent English and Swedish routes for %s", (path) => {
    const english = localizedPath(path, "en");
    const swedish = localizedPath(path, "sv");
    expect(english).toBe(path);
    expect(localeFromPath(english)).toBe("en");
    expect(localeFromPath(swedish)).toBe("sv");
    expect(portfolioPath(swedish)).toBe(path);
  });

  it("localizes user-facing copy and preserves canonical project data", () => {
    expect(translate("en", PERSON.introduction)).toBe(PERSON.introduction);
    expect(translate("sv", PERSON.introduction)).toBe(
      "Utvecklar mjukvara, utforskar teknik och förverkligar idéer genom ingenjörsarbete.",
    );
    for (const { projects } of ACADEMIC_ARCHIVE) {
      for (const project of projects) {
        expect(hasSwedishCopy(project.description), project.itemId).toBe(true);
        expect(translate("sv", project.itemId)).toBe(project.itemId);
      }
    }
    expect(translate("sv", THESIS.itemId)).toBe("ACADEMIC.01");
    expect(translate("sv", "{count} times", { count: 3 })).toBe("3 tider");
  });

  it("covers every Snabbprov journey step in Swedish", () => {
    const stages = [
      ...accountJourney,
      ...emailJourney,
      ...identityJourney,
      ...bankidJourney,
      ...watcherJourney,
      ...monitoringJourney,
      ...bookingReadJourney,
      ...bookingSyncJourney,
      ...Object.values(settingsJourneys).flat(),
    ];
    const technicalNames = new Set([
      "JSON / HTTP",
      "Zod / registerSchema",
      "Zod / createWatcherSchema",
      "syncCurrentBookingsIfDue",
      "getCurrentBookingsSnapshot(userId)",
      "replaceCurrentBookingsSnapshot",
      "confirmRegistrationEmail → completeRegistrationEmailVerification",
      "requireAuth → updateProfile → updateUserProfile",
      "requireAuth → requireVerifiedEmail → blockIfSessionActive → qrStartLimiter.",
      "Next.js → React",
      "Next.js → Express",
      "Express → Next.js",
      "PostgreSQL → Express → Next.js → React",
      "/api/:path* → Express /api/:path*",
    ]);
    const missing = new Set<string>();
    for (const { title, transformation, why } of stages) {
      for (const copy of [title, transformation, why]) {
        const request = /^(GET|POST|PUT) \/[\w/:*-]+$/.test(copy);
        if (!hasSwedishCopy(copy) && !request && !technicalNames.has(copy)) missing.add(copy);
      }
    }
    expect([...missing]).toEqual([]);
  });

  it("uses Swedish and links back to the localized homepage on server errors", () => {
    const page = renderErrorPage("sv");
    expect(page).toContain('<html lang="sv">');
    expect(page).toContain("Sidan kunde inte laddas");
    expect(page).toContain('href="/sv">Till startsidan');
  });
});
