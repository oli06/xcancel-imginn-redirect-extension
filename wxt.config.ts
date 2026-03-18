import { defineConfig } from "wxt";

// See https://wxt.dev/api/config.html
export default defineConfig({
  manifest: {
    permissions: ["storage"],
    host_permissions: ["https://x.com/*", "https://instagram.com/*"],
  },
  modules: ["@wxt-dev/auto-icons"],
});
