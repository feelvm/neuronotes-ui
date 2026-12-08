<script lang="ts">
  import Icon from './Icon.svelte';
  import type { FileKind } from './types.js';

  interface Props {
    kind?: FileKind;
    size?: number;
  }
  let { kind = 'note', size = 30 }: Props = $props();
</script>

<span data-kind={kind} style:--size={size + 'px'}>
  <Icon name={kind} size={size * 0.6} />
</span>

<style>
  span {
    --ink: var(--nn-note-accent);
    --fill: var(--nn-note-bg);
    display: inline-grid;
    place-items: center;
    flex: none;
    inline-size: var(--size);
    block-size: var(--size);
    border-radius: 7px;
    color: var(--ink);
    background: var(--fill);
  }
  [data-kind='folder'] {
    --ink: var(--nn-folder-accent);
    --fill: var(--nn-folder-bg);
  }
  [data-kind='sheet'] {
    --ink: var(--nn-sheet-accent);
    --fill: var(--nn-sheet-bg);
  }
  [data-kind='memo'] {
    --ink: var(--nn-memo-accent);
    --fill: var(--nn-memo-bg);
  }
  [data-kind='board'],
  [data-kind='canvas'] {
    --ink: var(--nn-board-accent);
    --fill: var(--nn-board-bg);
  }
</style>
