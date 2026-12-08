<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    id?: string | null;
    label: string;
    hint?: string;
    error?: string;
    required?: boolean | null;
    describedBy?: string | null;
    children: Snippet<
      [
        attributes: {
          id: string;
          'aria-describedby': string | undefined;
          'aria-invalid': true | undefined;
          required: boolean;
        }
      ]
    >;
  }

  const uid = $props.id();
  let { id: suppliedId, label, hint, error, required, describedBy, children }: Props = $props();
  let id = $derived(suppliedId || uid);
  let description = $derived(
    [describedBy, hint && id + '-hint', error && id + '-error'].filter(Boolean).join(' ') ||
      undefined
  );
</script>

<div class="field">
  <label for={id}
    >{label}{#if required}
      <span aria-hidden="true">*</span>{/if}</label
  >
  {@render children({
    id,
    'aria-describedby': description,
    'aria-invalid': error ? true : undefined,
    required: required === true
  })}
  {#if hint}<small id={id + '-hint'}>{hint}</small>{/if}
  {#if error}<small class="error" id={id + '-error'}>{error}</small>{/if}
</div>

<style>
  .field {
    min-width: 0;
    display: grid;
    gap: 5px;
    font: 0.875rem/1.4 var(--nn-font);
  }
  label {
    color: var(--nn-text);
    font-weight: 600;
  }
  small {
    font-size: 0.8125rem;
    color: var(--nn-muted);
  }
  .error,
  span {
    color: var(--nn-danger);
  }
</style>
