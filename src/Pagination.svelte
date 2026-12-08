<script lang="ts">
  import Icon from './Icon.svelte';
  import IconButton from './IconButton.svelte';

  interface Props {
    page: number;
    totalPages: number;
    onchange: (page: number) => void;
    label?: string;
    previousLabel?: string;
    nextLabel?: string;
    pageLabel?: (page: number, totalPages: number) => string;
  }

  let {
    page,
    totalPages,
    onchange,
    label = 'Pagination',
    previousLabel = 'Previous page',
    nextLabel = 'Next page',
    pageLabel = (index, total) => index + ' of ' + total
  }: Props = $props();
  let total = $derived(Math.max(0, Math.trunc(totalPages)));
  let current = $derived(Math.min(Math.max(1, Math.trunc(page)), total));
</script>

<nav aria-label={label}>
  <IconButton label={previousLabel} disabled={current <= 1} onclick={() => onchange(current - 1)}
    ><Icon name="chevron-left" /></IconButton
  >
  <span aria-live="polite">{pageLabel(current, total)}</span>
  <IconButton label={nextLabel} disabled={current >= total} onclick={() => onchange(current + 1)}
    ><Icon name="chevron-right" /></IconButton
  >
</nav>

<style>
  nav {
    display: inline-flex;
    align-items: center;
    gap: var(--nn-gap);
    color: var(--nn-muted);
    font: 0.8125rem/1.4 var(--nn-font);
    font-variant-numeric: tabular-nums;
  }
</style>
