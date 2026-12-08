<script lang="ts">
  import type { Snippet } from 'svelte';
  import FileIcon from './FileIcon.svelte';
  import type { FileKind } from './types.js';

  interface Props {
    name: string;
    description?: string;
    kind?: FileKind;
    active?: boolean;
    href?: string;
    onactivate?: () => void;
    actions?: Snippet;
  }

  let {
    name,
    description,
    kind = 'note',
    active = false,
    href,
    onactivate,
    actions
  }: Props = $props();
</script>

{#snippet file()}
  <FileIcon {kind} />
  <span class="copy">
    <strong>{name}</strong>
    {#if description}<small>{description}</small>{/if}
  </span>
{/snippet}

<div class="row" data-active={active || undefined}>
  {#if href}
    <a class="entry nn-interactive" {href} aria-current={active ? 'page' : undefined}>
      {@render file()}
    </a>
  {:else if onactivate}
    <button
      class="entry nn-interactive"
      type="button"
      aria-current={active || undefined}
      onclick={onactivate}
    >
      {@render file()}
    </button>
  {:else}
    <div class="entry">{@render file()}</div>
  {/if}
  {#if actions}<div class="actions">{@render actions()}</div>{/if}
</div>

<style>
  .row {
    display: flex;
    align-items: center;
    min-inline-size: 0;
    border: 1px solid transparent;
    border-radius: var(--nn-radius);
    color: var(--nn-text);
  }
  .row:has(.nn-interactive:hover) {
    background: var(--nn-inset);
  }
  .row[data-active] {
    border-color: color-mix(in srgb, var(--nn-accent) 30%, var(--nn-border));
    background: var(--nn-accent-bg);
  }
  .entry {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 8px;
    min-inline-size: 0;
    min-block-size: 40px;
    box-sizing: border-box;
    padding: 5px 7px;
    border: 0;
    border-radius: inherit;
    background: transparent;
    color: inherit;
    text-decoration: none;
    text-align: start;
    font: 0.875rem/1.35 var(--nn-font);
  }
  a,
  button {
    cursor: pointer;
  }
  .copy {
    display: grid;
    min-inline-size: 0;
    gap: 2px;
  }
  strong,
  small {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  small {
    font-size: 0.75rem;
    color: var(--nn-muted);
  }
  .actions {
    display: flex;
    align-items: center;
    padding-inline-end: 4px;
  }
</style>
