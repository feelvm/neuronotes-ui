<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';

  interface Props {
    title: string;
    name?: string;
    open?: boolean;
    children: Snippet;
  }

  let { title, name, open = $bindable(false), children }: Props = $props();
</script>

<details {name} bind:open>
  <summary class="nn-interactive"><Icon name="chevron-right" />{title}</summary>
  <div>{@render children()}</div>
</details>

<style>
  details {
    border: 1px solid var(--nn-border);
    border-radius: var(--nn-radius);
    background: var(--nn-surface);
    color: var(--nn-text);
    font: 0.875rem/1.4 var(--nn-font);
  }
  summary {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px 12px;
    border-radius: inherit;
    font-weight: 600;
    cursor: pointer;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  details[open] summary :global(svg) {
    rotate: 90deg;
  }
  div {
    border-block-start: 1px solid var(--nn-border);
    padding: 10px 12px;
    color: var(--nn-muted);
  }
</style>
