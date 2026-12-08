<script lang="ts">
  import Icon from './Icon.svelte';
  import type { BreadcrumbItem } from './types.js';

  interface Props {
    items: readonly BreadcrumbItem[];
    label?: string;
  }
  let { items, label = 'Breadcrumb' }: Props = $props();
</script>

<nav aria-label={label}>
  <ol>
    {#each items as item, index (item)}
      <li>
        {#if index > 0}<Icon name="chevron-right" size={12} />{/if}
        {#if item.href}
          <a
            class="nn-interactive"
            href={item.href}
            aria-current={index === items.length - 1 ? 'page' : undefined}>{item.label}</a
          >
        {:else}
          <span aria-current={index === items.length - 1 ? 'page' : undefined}>{item.label}</span>
        {/if}
      </li>
    {/each}
  </ol>
</nav>

<style>
  ol,
  li {
    display: flex;
    align-items: center;
    gap: 6px;
    color: var(--nn-muted);
  }
  ol {
    flex-wrap: wrap;
    list-style: none;
    padding: 0;
    margin: 0;
    font: 0.8125rem/1.4 var(--nn-font);
  }
  a {
    color: var(--nn-muted);
    border-radius: 3px;
    text-underline-offset: 3px;
  }
  [aria-current] {
    color: var(--nn-text);
    font-weight: 600;
  }
</style>
