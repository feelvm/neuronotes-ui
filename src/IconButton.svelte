<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import Button from './Button.svelte';
  import type { ButtonVariant, ControlSize } from './types.js';

  interface Props extends Omit<HTMLButtonAttributes, 'children' | 'aria-label'> {
    label: string;
    children: Snippet;
    pressed?: boolean;
    variant?: ButtonVariant;
    size?: ControlSize;
  }

  let {
    label,
    children,
    pressed,
    title = label,
    size = 'sm',
    variant = 'ghost',
    ...rest
  }: Props = $props();
</script>

<Button {...rest} aria-label={label} aria-pressed={pressed} {title} {size} {variant} data-icon>
  <span aria-hidden="true">{@render children()}</span>
</Button>

<style>
  span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
</style>
