<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import type { ThemeName } from './themes.js';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    theme?: ThemeName;
  }

  let { children, theme = 'default', class: className, ...rest }: Props = $props();
</script>

<div {...rest} class={['nn-scope', className]} data-nn-theme={theme}>
  {@render children?.()}
</div>
