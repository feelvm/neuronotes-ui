<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Field from './Field.svelte';

  interface Props extends Omit<HTMLInputAttributes, 'type' | 'value'> {
    label: string;
    hint?: string;
    value?: number;
    showValue?: boolean;
  }

  let {
    label,
    hint,
    id,
    min = 0,
    max = 100,
    step = 1,
    class: className,
    'aria-describedby': describedBy,
    showValue = true,
    value = $bindable(),
    ...rest
  }: Props = $props();
</script>

<Field {label} {hint} {id} {describedBy}>
  {#snippet children(attributes)}
    <div class="range">
      <input
        {...rest}
        {...attributes}
        class={['nn-range', className]}
        type="range"
        {min}
        {max}
        {step}
        bind:value
      />
      {#if showValue}<span aria-hidden="true">{value ?? ''}</span>{/if}
    </div>
  {/snippet}
</Field>

<style>
  .range {
    display: flex;
    align-items: center;
    gap: var(--nn-gap);
  }
  input {
    flex: 1;
    min-inline-size: 0;
  }
  span {
    min-inline-size: 3ch;
    text-align: end;
    color: var(--nn-muted);
    font-variant-numeric: tabular-nums;
  }
</style>
