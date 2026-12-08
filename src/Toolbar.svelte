<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends HTMLAttributes<HTMLDivElement> {
    label: string;
  }

  let { children, label, ...rest }: Props = $props();
</script>

<div {...rest} role="group" aria-label={label}>
  {@render children?.()}
</div>

<style>
  div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
  }
</style>
