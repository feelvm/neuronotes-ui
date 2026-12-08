<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    text: string;
    children: Snippet<[descriptionId: string]>;
  }

  let { text, children }: Props = $props();
  const id = $props.id();
  let dismissed = $state(false);
  let container: HTMLSpanElement;

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && container?.matches(':hover, :focus-within') && !dismissed) {
      dismissed = true;
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />
<!-- svelte-ignore a11y_no_static_element_interactions (the wrapper monitors hover and focus on its trigger) -->
<span
  bind:this={container}
  data-dismissed={dismissed || undefined}
  onpointerenter={() => {
    dismissed = false;
  }}
  onfocusin={() => {
    dismissed = false;
  }}
>
  {@render children(id)}
  <span class="tooltip" {id} role="tooltip">{text}</span>
</span>

<style>
  span:not(.tooltip) {
    display: inline-flex;
    position: relative;
  }
  .tooltip {
    visibility: hidden;
    position: absolute;
    z-index: 1;
    inset-block-end: 100%;
    inset-inline-start: 0;
    inline-size: max-content;
    max-inline-size: min(14rem, 80vw);
    padding: 4px 8px;
    border-radius: 5px;
    border: 1px solid var(--nn-border);
    color: var(--nn-text);
    background: var(--nn-surface);
    box-shadow: var(--nn-shadow);
    font: 0.75rem/1.4 var(--nn-font);
  }
  span:not([data-dismissed]):is(:hover, :focus-within) > .tooltip {
    visibility: visible;
  }
</style>
