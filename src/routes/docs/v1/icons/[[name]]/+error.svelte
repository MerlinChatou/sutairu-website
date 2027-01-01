<script>
  import { page } from "$app/state";
  import IconsPage from "../../components/Icons/IconsPage.svelte";
</script>

{#if page.status === 404}
  <IconsPage unknownName={page.params.name} />
{:else}
  <h1>{page.status}</h1>
  <p>{page.error?.message}</p>
{/if}
