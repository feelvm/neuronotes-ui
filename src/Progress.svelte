<script lang="ts">
  interface Props {
    label: string;
    value?: number;
    max?: number;
    showLabel?: boolean;
  }

  let { label, value, max = 100, showLabel = true }: Props = $props();
</script>

<div>
  {#if showLabel}<span>{label}</span>{/if}
  <progress aria-label={label} {value} {max}></progress>
</div>

<style>
  div {
    display: grid;
    gap: 5px;
    color: var(--nn-muted);
    font: 0.8125rem/1.4 var(--nn-font);
  }
  progress {
    inline-size: 100%;
    block-size: 8px;
    accent-color: var(--nn-primary);
  }
</style>
