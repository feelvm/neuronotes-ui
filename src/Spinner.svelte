<script lang="ts">
  interface Props {
    label?: string;
    size?: number;
  }

  let { label, size = 16 }: Props = $props();
</script>

<span
  class="spinner"
  role={label ? 'status' : undefined}
  aria-hidden={label ? undefined : true}
  style:--size={size + 'px'}
>
  {#if label}<span class="label">{label}</span>{/if}
</span>

<style>
  .spinner {
    display: inline-block;
    box-sizing: border-box;
    inline-size: var(--size);
    block-size: var(--size);
    flex: none;
    border: 2px solid currentColor;
    border-inline-end-color: transparent;
    border-radius: 100%;
    animation: spin 0.8s linear infinite;
  }
  .label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .spinner {
      animation: none;
    }
  }
</style>
