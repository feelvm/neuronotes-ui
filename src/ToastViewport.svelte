<script lang="ts">
  import Icon from './Icon.svelte';
  import IconButton from './IconButton.svelte';
  import type { ToastStore } from './toasts.js';

  interface Props {
    store: ToastStore;
    label?: string;
    dismissLabel?: string;
  }
  let { store, label = 'Notifications', dismissLabel = 'Dismiss notification' }: Props = $props();
</script>

<section aria-label={label} aria-live="polite">
  {#each $store as item (item.id)}
    <div class="nn-tone toast" data-tone={item.tone}>
      <span class="dot" aria-hidden="true"></span>
      <span class="message">{item.message}</span>
      <IconButton label={dismissLabel} onclick={() => store.dismiss(item.id)}
        ><Icon name="close" size={14} /></IconButton
      >
    </div>
  {/each}
</section>

<style>
  section {
    position: fixed;
    inset-block-start: var(--nn-toast-offset, 52px);
    inset-inline-end: 16px;
    z-index: var(--nn-toast-layer);
    display: grid;
    gap: 8px;
    max-inline-size: min(24rem, calc(100vw - 32px));
    pointer-events: none;
  }
  .toast {
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 5px 6px 5px 12px;
    border-radius: var(--nn-radius);
    border: 1px solid color-mix(in srgb, var(--nn-tone) 30%, var(--nn-border));
    color: var(--nn-text);
    background: var(--nn-surface);
    box-shadow: var(--nn-shadow);
    font: 0.8125rem/1.4 var(--nn-font);
  }
  .message {
    flex: 1;
    white-space: pre-line;
    overflow-wrap: anywhere;
  }
  .dot {
    width: 8px;
    height: 8px;
    flex: none;
    border-radius: 50%;
    background: var(--nn-tone);
  }
  @media (max-width: 600px) {
    section {
      inset-block-start: auto;
      inset-block-end: calc(16px + env(safe-area-inset-bottom, 0px));
      inset-inline: 16px;
      max-inline-size: none;
    }
  }
</style>
