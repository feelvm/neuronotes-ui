<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import IconButton from './IconButton.svelte';

  interface Props {
    open?: boolean;
    title: string;
    description?: string;
    placement?: 'center' | 'bottom' | 'end';
    closeLabel?: string;
    hideClose?: boolean;
    closeOnBackdrop?: boolean;
    onclose?: (returnValue: string) => void;
    children?: Snippet;
    footer?: Snippet;
  }

  const uid = $props.id();
  let {
    open = $bindable(false),
    title,
    description,
    placement = 'center',
    closeLabel = 'Close',
    hideClose = false,
    closeOnBackdrop = false,
    onclose,
    children,
    footer
  }: Props = $props();
  let dialog = $state<HTMLDialogElement>();
  let pressedBackdrop = false;

  $effect(() => {
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.returnValue = '';
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  });

  function handleClose() {
    if (!dialog || dialog.open) return;
    open = false;
    onclose?.(dialog.returnValue);
  }

  function handlePointerDown(event: PointerEvent) {
    pressedBackdrop = event.target === dialog;
  }

  function handleClick(event: MouseEvent) {
    if (closeOnBackdrop && pressedBackdrop && event.target === dialog) dialog?.close();
    pressedBackdrop = false;
  }
</script>

<dialog
  bind:this={dialog}
  data-placement={placement}
  aria-labelledby={uid + '-title'}
  aria-describedby={description ? uid + '-description' : undefined}
  onclose={handleClose}
  onpointerdown={handlePointerDown}
  onclick={handleClick}
>
  <div class="surface">
    <header>
      <div>
        <h2 id={uid + '-title'}>{title}</h2>
        {#if description}<p id={uid + '-description'}>{description}</p>{/if}
      </div>
      {#if !hideClose}
        <IconButton label={closeLabel} onclick={() => dialog?.close()}
          ><Icon name="close" /></IconButton
        >
      {/if}
    </header>
    {#if children}<div class="body">{@render children()}</div>{/if}
    {#if footer}<footer>{@render footer()}</footer>{/if}
  </div>
</dialog>

<style>
  dialog {
    box-sizing: border-box;
    inline-size: min(var(--nn-dialog-width, 28rem), calc(100% - 24px));
    max-block-size: calc(100% - 24px);
    padding: 0;
    border: 1px solid var(--nn-border);
    border-radius: var(--nn-panel-radius);
    background: var(--nn-surface);
    color: var(--nn-text);
    color-scheme: var(--nn-color-scheme);
    box-shadow: var(--nn-shadow);
    font: 0.875rem/1.5 var(--nn-font);
  }
  dialog::backdrop {
    background: rgb(0 0 0 / 55%);
  }
  dialog[data-placement='bottom'] {
    margin-block-end: 0;
    inline-size: min(var(--nn-dialog-width, 40rem), 100%);
    border-radius: var(--nn-panel-radius) var(--nn-panel-radius) 0 0;
  }
  dialog[data-placement='end'] {
    margin-inline-end: 0;
    margin-block: 0;
    max-block-size: 100%;
    block-size: 100%;
    border-radius: 0;
  }
  header,
  .body,
  footer {
    padding: 14px 16px;
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--nn-gap);
  }
  .body {
    border-block-start: 1px solid var(--nn-border);
  }
  footer {
    display: flex;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: var(--nn-gap);
    border-block-start: 1px solid var(--nn-border);
  }
  h2 {
    font-size: 1.125rem;
    line-height: 1.35;
    margin: 0;
  }
  p {
    color: var(--nn-muted);
    margin: 4px 0 0;
  }
</style>
