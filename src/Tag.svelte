<script lang="ts">
  import Icon from './Icon.svelte';
  import IconButton from './IconButton.svelte';

  interface Props {
    label: string;
    onselect?: () => void;
    onremove?: () => void;
    removeLabel?: string;
  }

  let { label, onselect, onremove, removeLabel = 'Remove ' + label }: Props = $props();
</script>

<span class="tag">
  {#if onselect}
    <button class="nn-interactive" type="button" onclick={onselect}>{label}</button>
  {:else}
    <span class="label">{label}</span>
  {/if}
  {#if onremove}
    <IconButton label={removeLabel} onclick={onremove}><Icon name="close" size={12} /></IconButton>
  {/if}
</span>

<style>
  .tag {
    display: inline-flex;
    align-items: center;
    min-height: 28px;
    max-width: 100%;
    border: 1px solid var(--nn-border);
    border-radius: var(--nn-radius);
    background: var(--nn-inset);
    color: var(--nn-muted);
    font: 0.8125rem/1.3 var(--nn-font);
  }
  .label,
  button {
    padding: 4px 8px;
    overflow-wrap: anywhere;
  }
  button {
    background: transparent;
    border: 0;
    border-radius: inherit;
    color: inherit;
    font: inherit;
    cursor: pointer;
    min-block-size: 28px;
  }
  button:hover {
    color: var(--nn-text);
  }
</style>
