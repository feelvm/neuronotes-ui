<script lang="ts">
  interface Props {
    width?: string;
    height?: string;
  }
  let { width = '100%', height = '1em' }: Props = $props();
</script>

<span aria-hidden="true" style:inline-size={width} style:block-size={height}></span>

<style>
  span {
    display: block;
    max-inline-size: 100%;
    background: color-mix(in srgb, var(--nn-text) 10%, var(--nn-surface));
    border-radius: var(--nn-radius);
  }
</style>
