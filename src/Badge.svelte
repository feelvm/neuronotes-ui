<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { Tone } from './types.js';

  interface Props {
    children: Snippet;
    tone?: Tone;
    dot?: boolean;
  }

  let { children, tone = 'neutral', dot = false }: Props = $props();
</script>

<span class="nn-tone" data-tone={tone}>
  {#if dot}<span class="dot" aria-hidden="true"></span>{/if}
  {@render children()}
</span>

<style>
  .nn-tone {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    inline-size: fit-content;
    max-inline-size: 100%;
    padding: 2px 7px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--nn-tone) 10%, var(--nn-surface));
    border: 1px solid color-mix(in srgb, var(--nn-tone) 28%, var(--nn-border));
    color: var(--nn-tone);
    font: 600 0.75rem/1.4 var(--nn-font);
  }
  .dot {
    height: 6px;
    width: 6px;
    flex: none;
    border-radius: 50%;
    background: currentColor;
  }
</style>
