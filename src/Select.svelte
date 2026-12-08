<script lang="ts">
  import type { HTMLSelectAttributes } from 'svelte/elements';
  import Field from './Field.svelte';
  import type { Choice } from './types.js';

  interface Props extends Omit<HTMLSelectAttributes, 'multiple' | 'value' | 'children' | 'size'> {
    label: string;
    hint?: string;
    error?: string;
    options: readonly Choice[];
    placeholder?: string;
    value?: string;
  }

  let {
    label,
    hint,
    error,
    id,
    required,
    'aria-describedby': describedBy,
    class: className,
    options,
    placeholder,
    value = $bindable(),
    ...rest
  }: Props = $props();
</script>

<Field {label} {hint} {error} {id} {required} {describedBy}>
  {#snippet children(attributes)}
    <select {...rest} {...attributes} class={['nn-input', className]} bind:value>
      {#if placeholder}<option value="" disabled>{placeholder}</option>{/if}
      {#each options as option (option.value)}
        <option value={option.value} disabled={option.disabled}>{option.label}</option>
      {/each}
    </select>
  {/snippet}
</Field>
