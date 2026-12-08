<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import type { IconName } from './icons.js';
  import Icon from './Icon.svelte';
  import Kbd from './Kbd.svelte';

  interface Props extends Omit<HTMLButtonAttributes, 'children' | 'type'> {
    label: string;
    description?: string;
    icon?: IconName;
    shortcut?: string;
    danger?: boolean;
  }

  let {
    label,
    description,
    icon,
    shortcut,
    danger = false,
    class: className,
    ...rest
  }: Props = $props();
</script>

<button
  {...rest}
  class={['nn-interactive', className]}
  type="button"
  data-danger={danger || undefined}
>
  {#if icon}<span class="icon"><Icon name={icon} /></span>{/if}
  <span class="copy">
    <strong>{label}</strong>
    {#if description}<small>{description}</small>{/if}
  </span>
  {#if shortcut}<Kbd>{shortcut}</Kbd>{/if}
</button>

<style>
  button {
    box-sizing: border-box;
    width: 100%;
    min-height: 36px;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 5px 8px;
    border: 1px solid transparent;
    border-radius: var(--nn-radius);
    background: transparent;
    color: var(--nn-text);
    text-align: start;
    font: 0.8125rem/1.35 var(--nn-font);
    cursor: pointer;
  }
  button:not(:disabled):hover {
    background: var(--nn-inset);
    border-color: var(--nn-border);
  }
  button:disabled {
    opacity: 0.55;
    cursor: default;
  }
  button[data-danger] {
    color: var(--nn-danger);
  }
  .icon {
    width: 25px;
    height: 25px;
    flex: none;
    display: grid;
    place-items: center;
    border: 1px solid var(--nn-border);
    border-radius: 7px;
    background: var(--nn-inset);
  }
  .copy {
    display: grid;
    flex: 1;
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }
  small {
    color: var(--nn-muted);
    font: 0.75rem/1.35 var(--nn-font);
  }
</style>
