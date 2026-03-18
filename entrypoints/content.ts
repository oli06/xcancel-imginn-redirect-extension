import { storage } from "#imports";

export default defineContentScript({
runAt: 'document_start',
matches: [
"*://x.com/*",
"*://*.x.com/*",
"*://instagram.com/*",
"*://*.instagram.com/*"
],
  async main(ctx: ContextScriptContext) {
console.log('Hello content2.', window.location.href);
    const disabled = await storage.getItem<boolean>("local:disableMomentarily");
if (disabled) {
console.log("x - Extension temporarily disabled");
return;
} else {
console.log("x - enabled");
}

if (/x\.com/.test(window.location.href)) {
console.log("matches window href..." );
window.location.href = window.location.href.replace("x.com", "xcancel.com");
} else if(/instagram\.com/.test(window.location.href)) {
  console.log('match 2 window href')
  window.location.href = window.location.href.replace('instagram.com', 'imginn.com');
}
},
});
