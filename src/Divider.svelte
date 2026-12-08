<script lang="ts">
  let { vertical = false }: { vertical?: boolean } = $props();
</script>

{#if vertical}
  <span role="separator" aria-orientation="vertical"></span>
{:else}
  <hr />
{/if}

<style>
  hr {
    border: 0;
    block-size: 1px;
    min-inline-size: 1px;
    margin: 0;
    background: var(--nn-border);
  }
  span {
    display: inline-block;
    inline-size: 1px;
    min-block-size: 1.25em;
    background: var(--nn-border);
  }
</style>
