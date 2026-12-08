<script lang="ts">
  import type { Snippet } from 'svelte';
  let { children }: { children: Snippet } = $props();
</script>

<kbd>{@render children()}</kbd>

<style>
  kbd {
    display: inline-block;
    padding: 2px 5px;
    background: var(--nn-inset);
    border: 1px solid var(--nn-border);
    border-block-end-width: 2px;
    border-radius: 4px;
    color: var(--nn-muted);
    font: 0.75rem/1.2 var(--nn-mono);
    white-space: nowrap;
  }
</style>
