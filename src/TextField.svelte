<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import Field from './Field.svelte';

  interface Props extends Omit<HTMLInputAttributes, 'type' | 'value' | 'size'> {
    label: string;
    hint?: string;
    error?: string;
    value?: string;
    type?:
      'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'date' | 'time' | 'datetime-local';
  }

  let {
    label,
    hint,
    error,
    id,
    required,
    'aria-describedby': describedBy,
    class: className,
    type = 'text',
    value = $bindable(),
    ...rest
  }: Props = $props();
</script>

<Field {label} {hint} {error} {id} {required} {describedBy}>
  {#snippet children(attributes)}
    <input {...rest} {...attributes} class={['nn-input', className]} {type} bind:value />
  {/snippet}
</Field>
