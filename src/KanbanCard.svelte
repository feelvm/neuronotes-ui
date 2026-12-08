<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    title: string;
    description?: string;
    onopen?: () => void;
    children?: Snippet;
  }

  let { title, description, onopen, children }: Props = $props();
</script>

<article>
  {#if onopen}
    <button type="button" class="nn-interactive" onclick={onopen}>{title}</button>
  {:else}
    <strong>{title}</strong>
  {/if}
  {#if description}<p>{description}</p>{/if}
  {@render children?.()}
</article>

<style>
  article {
    display: grid;
    justify-items: start;
    gap: 6px;
    padding: 8px 10px;
    min-inline-size: 0;
    border: 1px solid var(--nn-border);
    border-radius: var(--nn-radius);
    background: var(--nn-surface);
    color: var(--nn-text);
    font: 0.8125rem/1.4 var(--nn-font);
    overflow-wrap: anywhere;
  }
  button {
    padding: 0;
    border: 0;
    border-radius: 3px;
    background: transparent;
    color: inherit;
    font: 650 0.8125rem/1.4 var(--nn-font);
    text-align: start;
    cursor: pointer;
  }
  button:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  p {
    color: var(--nn-muted);
    margin: 0;
  }
</style>
