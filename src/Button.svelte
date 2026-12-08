<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import type { ButtonVariant, ControlSize } from './types.js';

  interface Props extends HTMLButtonAttributes {
    variant?: ButtonVariant;
    size?: ControlSize;
  }

  let {
    children,
    class: className,
    variant = 'secondary',
    size = 'md',
    type = 'button',
    ...rest
  }: Props = $props();
</script>

<button {...rest} class={['nn-button', className]} data-variant={variant} data-size={size} {type}>
  {@render children?.()}
</button>
