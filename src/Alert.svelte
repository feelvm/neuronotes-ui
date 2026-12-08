<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import type { Tone } from './types.js';

  interface Props {
    title: string;
    tone?: Tone;
    announce?: 'polite' | 'assertive';
    children?: Snippet;
  }

  let { title, tone = 'neutral', announce, children }: Props = $props();
</script>

<div class="nn-tone alert" data-tone={tone} aria-live={announce}>
  <span class="icon"
    ><Icon
      name={tone === 'success'
        ? 'check'
        : tone === 'warning' || tone === 'danger'
          ? 'warning'
          : 'info'}
    /></span
  >
  <div>
    <strong>{title}</strong>
    {#if children}<div class="detail">{@render children()}</div>{/if}
  </div>
</div>

<style>
  .alert {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    padding: 10px 12px;
    border: 1px solid color-mix(in srgb, var(--nn-tone) 35%, var(--nn-border));
    border-radius: var(--nn-radius);
    background: color-mix(in srgb, var(--nn-tone) 7%, var(--nn-surface));
    color: var(--nn-text);
    font: 0.875rem/1.4 var(--nn-font);
  }
  .icon {
    display: inline-flex;
    margin-block-start: 2px;
    color: var(--nn-tone);
  }
  .detail {
    margin-block-start: 3px;
    color: var(--nn-muted);
  }
</style>
