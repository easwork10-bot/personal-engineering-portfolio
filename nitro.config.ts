import { defineConfig } from "nitro";

export default defineConfig({
  // Keep the generated Cloudflare Worker compatible with the locked local runtime.
  compatibilityDate: "2026-10-08",
});
