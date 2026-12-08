<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import type { IconName } from './icons.js';

  interface Props {
    title: string;
    description?: string;
    icon?: IconName;
    children?: Snippet;
  }

  let { title, description, icon = 'note', children }: Props = $props();
</script>

<div class="empty">
  <span class="icon"><Icon name={icon} size={22} /></span>
  <strong>{title}</strong>
  {#if description}<p>{description}</p>{/if}
  {@render children?.()}
</div>

<style>
  .empty {
    display: grid;
    justify-items: center;
    gap: var(--nn-gap);
    padding: 24px 12px;
    text-align: center;
    font: 0.875rem/1.4 var(--nn-font);
    color: var(--nn-text);
  }
  .icon {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    background: var(--nn-inset);
    border: 1px solid var(--nn-border);
    border-radius: var(--nn-panel-radius);
    color: var(--nn-accent);
  }
  p {
    margin: 0;
    max-width: 40ch;
    color: var(--nn-muted);
  }
</style>
