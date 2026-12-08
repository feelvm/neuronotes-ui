<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLInputAttributes, 'type' | 'indeterminate'> {
    label: string;
    hint?: string;
    indeterminate?: boolean;
  }

  const uid = $props.id();
  let {
    label,
    hint,
    id: suppliedId,
    checked = $bindable(),
    indeterminate = $bindable(),
    class: className,
    'aria-describedby': describedBy,
    ...rest
  }: Props = $props();
  let id = $derived(suppliedId || uid);
  let description = $derived(
    [describedBy, hint && id + '-hint'].filter(Boolean).join(' ') || undefined
  );
</script>

<label class="nn-choice-label" for={id}>
  <input
    {...rest}
    class={['nn-check', className]}
    {id}
    type="checkbox"
    aria-describedby={description}
    bind:checked
    bind:indeterminate
  />
  <span
    >{label}{#if hint}<small id={id + '-hint'} aria-hidden="true">{hint}</small>{/if}</span
  >
</label>
