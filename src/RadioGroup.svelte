<script lang="ts">
  import type { Choice } from './types.js';

  interface Props {
    legend: string;
    name?: string;
    options: readonly Choice[];
    value?: string;
    disabled?: boolean;
    required?: boolean;
  }

  const uid = $props.id();
  let {
    legend,
    name = uid,
    options,
    value = $bindable(),
    disabled = false,
    required = false
  }: Props = $props();
</script>

<fieldset {disabled}>
  <legend>{legend}</legend>
  {#each options as option (option.value)}
    <label class="nn-choice-label">
      <input
        type="radio"
        class="nn-check"
        {name}
        {required}
        value={option.value}
        disabled={option.disabled}
        bind:group={value}
      />
      {option.label}
    </label>
  {/each}
</fieldset>

<style>
  fieldset {
    display: grid;
    gap: var(--nn-gap);
    min-inline-size: 0;
    border: 0;
    padding: 0;
    margin: 0;
  }
  legend {
    color: var(--nn-text);
    font: 600 0.875rem/1.4 var(--nn-font);
    padding: 0 0 6px;
  }
</style>
