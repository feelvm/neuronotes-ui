<script lang="ts">
  import Dialog from './Dialog.svelte';
  import Icon from './Icon.svelte';
  import Kbd from './Kbd.svelte';
  import type { CommandItem } from './types.js';

  interface Props {
    open?: boolean;
    title?: string;
    label?: string;
    placeholder?: string;
    emptyMessage?: string;
    commands: readonly CommandItem[];
    onselect: (command: CommandItem) => void;
  }

  let {
    open = $bindable(false),
    title = 'Command palette',
    label = 'Search commands',
    placeholder = 'Type a command',
    emptyMessage = 'No matching commands.',
    commands,
    onselect
  }: Props = $props();
  const uid = $props.id();
  const listId = uid + '-results';
  let query = $state('');
  let focusedId = $state<string>();
  let visible = $derived(
    commands.filter((command) =>
      query
        .toLocaleLowerCase()
        .trim()
        .split(/\s+/)
        .every((word) =>
          [command.label, command.description ?? '', ...(command.keywords ?? [])]
            .join(' ')
            .toLocaleLowerCase()
            .includes(word)
        )
    )
  );
  let enabled = $derived(visible.filter((command) => !command.disabled));
  let active = $derived(enabled.find((command) => command.id === focusedId) ?? enabled[0]);

  function optionId(command: CommandItem): string {
    return uid + '-option-' + encodeURIComponent(command.id);
  }

  function run(command: CommandItem) {
    open = false;
    onselect(command);
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.isComposing || !active) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      run(active);
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const index = enabled.indexOf(active);
      const next = enabled[(index + direction + enabled.length) % enabled.length];
      focusedId = next.id;
      document.getElementById(optionId(next))?.scrollIntoView({ block: 'nearest' });
    }
  }

  function reset() {
    query = '';
    focusedId = undefined;
  }
</script>

<Dialog bind:open {title} onclose={reset}>
  <div class="search">
    <Icon name="search" />
    <!-- svelte-ignore a11y_autofocus (the user opens the palette to type a command) -->
    <input
      autofocus
      class="nn-input"
      role="combobox"
      aria-label={label}
      aria-expanded={visible.length > 0}
      aria-controls={listId}
      aria-autocomplete="list"
      aria-activedescendant={active ? optionId(active) : undefined}
      autocomplete="off"
      {placeholder}
      value={query}
      oninput={(event) => {
        query = event.currentTarget.value;
        focusedId = undefined;
      }}
      onkeydown={handleKeydown}
    />
  </div>
  <ul id={listId} role="listbox" aria-label={label} hidden={!visible.length}>
    {#each visible as command (command.id)}
      <li role="presentation">
        <button
          type="button"
          role="option"
          id={optionId(command)}
          aria-selected={active?.id === command.id}
          disabled={command.disabled}
          tabindex="-1"
          onpointermove={() => {
            if (!command.disabled) focusedId = command.id;
          }}
          onclick={() => run(command)}
        >
          <span>
            <strong>{command.label}</strong>
            {#if command.description}<small>{command.description}</small>{/if}
          </span>
          {#if command.shortcut}<Kbd>{command.shortcut}</Kbd>{/if}
        </button>
      </li>
    {/each}
  </ul>
  {#if !visible.length}<p role="status">{emptyMessage}</p>{/if}
</Dialog>

<style>
  .search {
    display: flex;
    align-items: center;
    gap: var(--nn-gap);
    color: var(--nn-muted);
  }
  ul {
    list-style: none;
    padding: 3px;
    margin: 6px 0 0;
    max-height: 43vh;
    overflow-y: auto;
  }
  button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    gap: var(--nn-gap);
    background: transparent;
    color: var(--nn-text);
    border: 1px solid transparent;
    border-radius: var(--nn-radius);
    padding: 6px 8px;
    text-align: start;
    font: inherit;
    cursor: pointer;
  }
  button[aria-selected='true'] {
    border-color: var(--nn-border);
    background: var(--nn-accent-bg);
  }
  button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  small {
    display: block;
    color: var(--nn-muted);
  }
  p {
    margin: 10px 0 0;
    color: var(--nn-muted);
  }
</style>
