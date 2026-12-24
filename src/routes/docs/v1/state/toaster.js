// The page's toaster, set by Toaster.svelte once it is mounted.
// Cards call showToast() to add a toast to it.

/** @type {import("@merlin-chatou/sutairu").Toaster | null} */
let toaster = null;

/** @param {import("@merlin-chatou/sutairu").Toaster | null} instance */
export function setToaster(instance) {
  toaster = instance;
}

/** @param {Parameters<import("@merlin-chatou/sutairu").Toaster["show"]>[0]} options */
export function showToast(options) {
  return toaster?.show(options);
}
