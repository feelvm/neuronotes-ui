<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import IconButton from './IconButton.svelte';
  import { localDate, monthWeeks } from './calendar.js';
  import type { CalendarDay } from './types.js';

  interface Props {
    month: Date;
    today?: Date;
    weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    locale?: string;
    selected?: string;
    previousLabel?: string;
    nextLabel?: string;
    onmonthchange?: (month: Date) => void;
    onselect?: (day: CalendarDay) => void;
    dayContent?: Snippet<[day: CalendarDay]>;
  }

  let {
    month,
    today,
    weekStartsOn = 1,
    locale = 'en',
    selected,
    onmonthchange,
    onselect,
    previousLabel = 'Previous month',
    nextLabel = 'Next month',
    dayContent
  }: Props = $props();
  const uid = $props.id();
  let weeks = $derived(monthWeeks(month, weekStartsOn, today));
  let monthLabel = $derived(
    new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(month)
  );
  let shortWeekday = $derived(new Intl.DateTimeFormat(locale, { weekday: 'short' }));
  let longWeekday = $derived(new Intl.DateTimeFormat(locale, { weekday: 'long' }));
  let fullDate = $derived(new Intl.DateTimeFormat(locale, { dateStyle: 'full' }));

  function shiftMonth(offset: number) {
    onmonthchange?.(localDate(month.getFullYear(), month.getMonth() + offset, 1));
  }
</script>

<section>
  <header>
    <h3 id={uid}>{monthLabel}</h3>
    {#if onmonthchange}
      <div>
        <IconButton label={previousLabel} onclick={() => shiftMonth(-1)}
          ><Icon name="chevron-left" /></IconButton
        >
        <IconButton label={nextLabel} onclick={() => shiftMonth(1)}
          ><Icon name="chevron-right" /></IconButton
        >
      </div>
    {/if}
  </header>
  <table aria-labelledby={uid}>
    <thead>
      <tr>
        {#each weeks[0] ?? [] as day (day.key)}
          <th scope="col" aria-label={longWeekday.format(day.date)}
            >{shortWeekday.format(day.date)}</th
          >
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each weeks as week (week[0].key)}
        <tr>
          {#each week as day (day.key)}
            <td data-outside={!day.inMonth || undefined}>
              {#if onselect}
                <button
                  type="button"
                  class="nn-interactive"
                  aria-label={fullDate.format(day.date)}
                  aria-current={day.today ? 'date' : undefined}
                  aria-pressed={selected === day.key}
                  onclick={() => onselect?.(day)}>{day.date.getDate()}</button
                >
              {:else}
                <time datetime={day.key} aria-current={day.today ? 'date' : undefined}
                  >{day.date.getDate()}</time
                >
              {/if}
              {@render dayContent?.(day)}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</section>

<style>
  section {
    border: 1px solid var(--nn-border);
    border-radius: var(--nn-panel-radius);
    background: var(--nn-surface);
    color: var(--nn-text);
    font: 0.8125rem/1.35 var(--nn-font);
  }
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--nn-gap);
    padding: 7px 10px;
    border-block-end: 1px solid var(--nn-border);
  }
  header div {
    display: flex;
  }
  h3 {
    margin: 0;
    font-size: 0.9375rem;
  }
  table {
    table-layout: fixed;
    inline-size: 100%;
    border-collapse: collapse;
  }
  th {
    padding: 6px 0;
    color: var(--nn-muted);
    font-weight: 600;
  }
  td {
    height: var(--nn-calendar-cell-height, 3.25rem);
    padding: 3px;
    border-block-start: 1px solid var(--nn-border);
    border-inline-end: 1px solid var(--nn-border);
    vertical-align: top;
    overflow-wrap: anywhere;
  }
  td:last-child {
    border-inline-end: 0;
  }
  [data-outside] {
    color: var(--nn-muted);
    background: var(--nn-inset);
  }
  time,
  button {
    display: inline-grid;
    place-items: center;
    min-width: 24px;
    min-height: 24px;
    border-radius: 6px;
    color: inherit;
    font: inherit;
  }
  button {
    border: 1px solid transparent;
    background: transparent;
    cursor: pointer;
  }
  button:hover {
    background: var(--nn-inset);
    border-color: var(--nn-border);
  }
  [aria-current='date'],
  [aria-pressed='true'] {
    background: var(--nn-accent-bg);
    color: var(--nn-accent-text);
    font-weight: 700;
  }
  [aria-pressed='true'] {
    border-color: var(--nn-accent);
  }
  @media (pointer: coarse) {
    time,
    button {
      min-width: 32px;
      min-height: 32px;
    }
  }
</style>
