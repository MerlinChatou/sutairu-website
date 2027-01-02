<script>
  import { tick } from "svelte";

  // The address is written backwards, and only put together on a click: neither
  // the page nor the source holds it in a form that address harvesters read.
  const PARTS = ["uotahc.nilrem", "moc.liamg"];

  let address = $state("");
  /** @type {HTMLAnchorElement | undefined} */
  let link = $state();

  async function show() {
    address = PARTS.map((part) => [...part].reverse().join("")).join("@");
    await tick();
    link?.focus(); // The button that had the focus is gone
  }
</script>

{#if address}<a bind:this={link} href={"mailto:" + address}>{address}</a>{:else}<button type="button" class="btn btn-link p-0" onclick={show}>Show email address</button><noscript> (needs JavaScript)</noscript>{/if}
