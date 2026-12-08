<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { TabItem } from './types.js';

  interface Props {
    label: string;
    items: readonly TabItem[];
    selected?: string;
    onchange?: (id: string) => void;
    panel: Snippet<[item: TabItem]>;
  }

  const uid = $props.id();
  let { label, items, selected = $bindable(), onchange, panel }: Props = $props();
  let enabled = $derived(items.filter((item) => !item.disabled));
  let active = $derived(enabled.find((item) => item.id === selected) ?? enabled[0]);

  function select(id: string) {
    selected = id;
    onchange?.(id);
  }

  function navigate(event: KeyboardEvent, id: string) {
    const index = enabled.findIndex((item) => item.id === id);
    const rtl = getComputedStyle(event.currentTarget as HTMLElement).direction === 'rtl';
    let next: TabItem | undefined;
    switch (event.key) {
      case 'Home':
        next = enabled[0];
        break;
      case 'End':
        next = enabled.at(-1);
        break;
      case 'ArrowLeft':
      case 'ArrowRight': {
        const offset = (event.key === 'ArrowRight') !== rtl ? 1 : -1;
        next = enabled[(index + offset + enabled.length) % enabled.length];
        break;
      }
    }
    if (!next) return;
    event.preventDefault();
    document.getElementById(uid + '-tab-' + next.id)?.focus();
    select(next.id);
  }
</script>

<div class="tabs" role="tablist" aria-label={label}>
  {#each items as item (item.id)}
    <button
      class="nn-interactive"
      type="button"
      role="tab"
      id={uid + '-tab-' + item.id}
      aria-selected={active?.id === item.id}
      aria-controls={uid + '-panel-' + item.id}
      disabled={item.disabled}
      tabindex={active?.id === item.id ? 0 : -1}
      onclick={() => select(item.id)}
      onkeydown={(event) => navigate(event, item.id)}>{item.label}</button
    >
  {/each}
</div>
{#each items as item (item.id)}
  <div
    class="nn-interactive panel"
    role="tabpanel"
    id={uid + '-panel-' + item.id}
    aria-labelledby={uid + '-tab-' + item.id}
    hidden={active?.id !== item.id}
    tabindex={active?.id === item.id ? 0 : -1}
  >
    {@render panel(item)}
  </div>
{/each}

<style>
  .tabs {
    display: flex;
    gap: 4px;
    overflow-x: auto;
    padding: 3px;
    border-block-end: 1px solid var(--nn-border);
  }
  button {
    flex: none;
    padding: 6px 10px;
    border: 1px solid transparent;
    border-radius: var(--nn-radius);
    background: transparent;
    color: var(--nn-muted);
    font: 600 0.8125rem/1.3 var(--nn-font);
    cursor: pointer;
  }
  button:not(:disabled):hover {
    color: var(--nn-text);
    background: var(--nn-inset);
  }
  button[aria-selected='true'] {
    color: var(--nn-text);
    background: var(--nn-accent-bg);
    border-color: var(--nn-border);
  }
  button:disabled {
    opacity: 0.55;
    cursor: default;
  }
  .panel {
    padding-block-start: 12px;
    color: var(--nn-text);
    font: 0.875rem/1.45 var(--nn-font);
  }
</style>
