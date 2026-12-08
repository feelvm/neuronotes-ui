<script lang="ts" generics="Row">
  import type { Snippet } from 'svelte';
  import type { TableColumn } from './types.js';
  import Icon from './Icon.svelte';

  interface Props {
    label: string;
    columns: readonly TableColumn[];
    rows: readonly Row[];
    rowKey: (row: Row) => string | number;
    cell: Snippet<[row: Row, column: TableColumn]>;
    empty?: Snippet;
    sort?: { id: string; direction: 'ascending' | 'descending' };
    onsort?: (column: TableColumn) => void;
  }

  let { label, columns, rows, rowKey, cell, empty, sort, onsort }: Props = $props();
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard users can scroll wide tables) -->
<div class="nn-interactive scroll" role="region" aria-label={label} tabindex="0">
  <table aria-label={label}>
    <thead>
      <tr>
        {#each columns as column (column.id)}
          <th
            scope="col"
            data-align={column.align}
            aria-sort={sort?.id === column.id ? sort.direction : undefined}
          >
            {#if column.sortable && onsort}
              <button type="button" class="nn-interactive" onclick={() => onsort?.(column)}>
                {column.heading}
                <span
                  data-ascending={(sort?.id === column.id && sort.direction === 'ascending') ||
                    undefined}
                >
                  <Icon name="chevron-down" size={12} />
                </span>
              </button>
            {:else}
              {column.heading}
            {/if}
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as row (rowKey(row))}
        <tr>
          {#each columns as column (column.id)}
            {#if column.rowHeader}
              <th scope="row" data-align={column.align}>{@render cell(row, column)}</th>
            {:else}
              <td data-align={column.align}>{@render cell(row, column)}</td>
            {/if}
          {/each}
        </tr>
      {:else}
        {#if empty && columns.length}
          <tr><td colspan={columns.length}>{@render empty()}</td></tr>
        {/if}
      {/each}
    </tbody>
  </table>
</div>

<style>
  .scroll {
    overflow-x: auto;
    border: 1px solid var(--nn-border);
    border-radius: var(--nn-radius);
    color: var(--nn-text);
  }
  table {
    width: 100%;
    border-collapse: collapse;
    background: var(--nn-surface);
    font: 0.8125rem/1.4 var(--nn-font);
  }
  thead {
    background: var(--nn-inset);
    color: var(--nn-muted);
  }
  th,
  td {
    padding: 7px 10px;
    border-block-end: 1px solid var(--nn-border);
    text-align: start;
  }
  tbody tr:last-child > * {
    border-block-end: 0;
  }
  [data-align='center'] {
    text-align: center;
  }
  [data-align='end'] {
    text-align: end;
  }
  button {
    display: inline-flex;
    gap: 4px;
    align-items: center;
    padding: 0;
    border: 0;
    border-radius: 3px;
    color: inherit;
    background: none;
    font: inherit;
    cursor: pointer;
  }
  button:hover {
    color: var(--nn-text);
  }
  button span {
    display: inline-flex;
  }
  [data-ascending] {
    rotate: 180deg;
  }
</style>
