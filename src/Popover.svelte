<script lang="ts">
  import type { Snippet } from 'svelte';
  import Button from './Button.svelte';
  import type { ButtonVariant } from './types.js';

  interface Props {
    label: string;
    variant?: ButtonVariant;
    trigger?: Snippet;
    children: Snippet<[close: () => void]>;
  }

  let { label, variant = 'secondary', trigger, children }: Props = $props();
  const id = $props.id();
  const anchor = '--nn-popover-' + id;
  let element = $state<HTMLDivElement>();
</script>

<span class="trigger" style:--anchor={anchor}>
  <Button {variant} aria-label={label} popovertarget={id}>
    {#if trigger}{@render trigger()}{:else}{label}{/if}
  </Button>
</span>
<div bind:this={element} {id} popover="auto" style:--anchor={anchor}>
  {@render children(() => element?.hidePopover())}
</div>

<style>
  .trigger {
    display: inline-flex;
    anchor-name: var(--anchor);
  }
  [popover] {
    box-sizing: border-box;
    inline-size: max-content;
    min-inline-size: 12rem;
    max-inline-size: calc(100vw - 24px);
    max-block-size: min(60vh, 26rem);
    padding: 6px;
    color: var(--nn-text);
    background: var(--nn-surface);
    color-scheme: var(--nn-color-scheme);
    border: 1px solid var(--nn-border);
    border-radius: var(--nn-panel-radius);
    box-shadow: var(--nn-shadow);
    font: 0.875rem/1.4 var(--nn-font);
  }
  @supports (position-area: block-end span-inline-end) {
    [popover] {
      position-anchor: var(--anchor);
      position-area: block-end span-inline-end;
      position-try-fallbacks:
        flip-inline,
        flip-block,
        flip-block flip-inline;
      margin: 5px 0;
      align-self: start;
      justify-self: start;
    }
  }
</style>
