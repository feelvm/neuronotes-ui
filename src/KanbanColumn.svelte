<script lang="ts">
  import type { Snippet } from 'svelte';
  import Badge from './Badge.svelte';
  import type { Tone } from './types.js';

  interface Props {
    title: string;
    count?: number;
    tone?: Tone;
    actions?: Snippet;
    children?: Snippet;
  }

  const uid = $props.id();
  let { title, count, tone = 'neutral', actions, children }: Props = $props();
</script>

<section class="nn-tone" data-tone={tone} aria-labelledby={uid}>
  <header>
    <h3 id={uid}>{title}</h3>
    {#if count !== undefined}<Badge {tone}>{count}</Badge>{/if}
    {#if actions}<div class="actions">{@render actions()}</div>{/if}
  </header>
  <div class="cards">{@render children?.()}</div>
</section>

<style>
  section {
    flex: 1 0 var(--nn-column-width, 13rem);
    min-inline-size: 0;
    border: 1px solid var(--nn-border);
    border-block-start: 2px solid color-mix(in srgb, var(--nn-tone) 50%, var(--nn-border));
    border-radius: var(--nn-panel-radius);
    padding: 8px;
    background: var(--nn-inset);
    color: var(--nn-text);
  }
  header {
    display: flex;
    align-items: center;
    gap: var(--nn-gap);
    min-block-size: 28px;
    padding: 0 2px 6px;
  }
  h3 {
    margin: 0;
    font: 650 0.875rem/1.4 var(--nn-font);
  }
  .actions {
    margin-inline-start: auto;
  }
  .cards {
    display: grid;
    gap: 6px;
  }
</style>
