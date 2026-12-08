<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements';
  import Field from './Field.svelte';

  interface Props extends HTMLTextareaAttributes {
    label: string;
    hint?: string;
    error?: string;
  }

  let {
    label,
    hint,
    error,
    id,
    required,
    'aria-describedby': describedBy,
    class: className,
    rows = 4,
    children,
    value = $bindable(),
    ...rest
  }: Props = $props();
</script>

<Field {label} {hint} {error} {id} {required} {describedBy}>
  {#snippet children(attributes)}
    <textarea {...rest} {...attributes} class={['nn-input', className]} {rows} bind:value
    ></textarea>
  {/snippet}
</Field>
