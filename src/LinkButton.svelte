<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import type { ButtonVariant, ControlSize } from './types.js';

  interface Props extends HTMLAnchorAttributes {
    href: string;
    variant?: ButtonVariant;
    size?: ControlSize;
  }

  let { children, class: className, variant = 'secondary', size = 'md', ...rest }: Props = $props();
</script>

<a {...rest} class={['nn-button', className]} data-variant={variant} data-size={size}>
  {@render children?.()}
</a>
