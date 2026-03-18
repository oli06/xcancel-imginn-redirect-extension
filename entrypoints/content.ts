import { storage } from "#imports";

export default defineContentScript({
  runAt: "document_start",
  matches: [
    "*://x.com/*",
    "*://*.x.com/*",
    "*://instagram.com/*",
    "*://*.instagram.com/*",
  ],
  async main(ctx: ContextScriptContext) {
    const disabled = await storage.getItem<boolean>("local:disableMomentarily");
    if (disabled) {
      return;
    }

    if (/x\.com/.test(window.location.href)) {
      window.location.href = window.location.href.replace(
        "x.com",
        "xcancel.com",
      );
    } else if (/instagram\.com/.test(window.location.href)) {
      window.location.href = window.location.href.replace(
        "instagram.com",
        "imginn.com",
      );
    }
  },
});
