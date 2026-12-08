<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    label: string;
    children: Snippet;
  }
  let { label, children }: Props = $props();
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard users can scroll the board) -->
<section class="nn-interactive" aria-label={label} tabindex="0">
  {@render children()}
</section>

<style>
  section {
    display: flex;
    align-items: stretch;
    gap: 9px;
    overflow-x: auto;
    padding: 3px;
    border-radius: var(--nn-panel-radius);
  }
</style>
