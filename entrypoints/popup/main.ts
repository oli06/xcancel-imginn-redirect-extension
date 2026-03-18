import "./style.css";
import { storage } from "#imports";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div>
    <p class="content-description">
      This extension replaces x.com and instagram.com urls with xcancel.com and imginn.com for a better and more privacy-friendly web.
      <br>
      It does this only after you clicked on a x.com or instagram.com link. Therefore, x.com and instagram.com are still able to track you for a brief moment. 
      <br>
      This extension is only operating on x.com and instagram.com websites and does not track you in any way.
    </p>
	<label>
	<input type="checkbox" id="disable-checkbox" />
		Disable
	</label>
  </div>
`;
const checkbox = document.querySelector<HTMLInputElement>("#disable-checkbox");

async function init() {
  const disabled = await storage.getItem<boolean>("local:disableMomentarily");

  if (checkbox) {
    checkbox.checked = !!disabled;
  }
}

init();

checkbox?.addEventListener("change", async () => {
  await browser.storage.local.set({
    disableMomentarily: checkbox.checked,
  });
});
