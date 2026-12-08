<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLInputAttributes, 'type' | 'role' | 'indeterminate'> {
    label: string;
    hint?: string;
  }

  const uid = $props.id();
  let {
    label,
    hint,
    id: suppliedId,
    checked = $bindable(),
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
    role="switch"
    aria-describedby={description}
    bind:checked
  />
  <span
    >{label}{#if hint}<small id={id + '-hint'} aria-hidden="true">{hint}</small>{/if}</span
  >
</label>

<style>
  input {
    appearance: none;
    width: 32px;
    height: 18px;
    border-radius: 20px;
    border: 1px solid var(--nn-border);
    background: var(--nn-inset);
    display: inline-flex;
    align-items: center;
    padding: 2px;
  }
  input::before {
    content: '';
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: var(--nn-muted);
  }
  input:checked {
    background: var(--nn-primary);
    border-color: var(--nn-primary);
    justify-content: flex-end;
  }
  input:checked::before {
    background: var(--nn-on-primary);
  }
  input:disabled {
    opacity: 0.55;
  }
  @media (forced-colors: active) {
    input {
      appearance: auto;
    }
    input::before {
      content: none;
    }
  }
</style>
