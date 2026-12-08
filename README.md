# NeuroNotes UI

A Svelte 5 component library based on the NeuroNotes workspace. It includes the app’s
nine color themes, compact toolbar controls, form fields, and building blocks for
file lists, boards, calendars, and tables.

## Install

Clone the repository and build the npm archive.

```sh
git clone https://github.com/feelvm/neuronotes-ui.git
cd neuronotes-ui
npm ci
npm pack
```

Copy the archive into your Svelte project and install it there.

```sh
npm install ./neuronotes-ui-0.1.0.tgz
```

Import the stylesheet once, then import the components you use.

```svelte
<script lang="ts">
  import 'neuronotes-ui/styles.css';
  import { Button, TextField, ThemeScope } from 'neuronotes-ui';

  let title = $state('Field notes');
  let savedTitle = $state('');

  function save(event: SubmitEvent) {
    event.preventDefault();
    savedTitle = title;
  }
</script>

<ThemeScope theme="parchment">
  <form onsubmit={save}>
    <TextField name="title" label="Note title" bind:value={title} required />
    <Button type="submit" variant="primary">Save note</Button>
  </form>
  {#if savedTitle}<p role="status">Saved {savedTitle}.</p>{/if}
</ThemeScope>
```

## Component catalog

| Use case              | Exports                                                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Theme and icons       | `ThemeScope`, `Icon`, `FileIcon`                                                                                       |
| Actions               | `Button`, `IconButton`, `LinkButton`, `Toolbar`, `Kbd`                                                                 |
| Forms                 | `Field`, `TextField`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `RangeField`                           |
| Surfaces and feedback | `Card`, `Badge`, `Tag`, `Avatar`, `Alert`, `EmptyState`, `Divider`, `Progress`, `Spinner`, `Skeleton`, `ToastViewport` |
| Navigation            | `Breadcrumbs`, `Tabs`, `Disclosure`, `Pagination`                                                                      |
| Overlays              | `Dialog`, `Popover`, `MenuItem`, `Tooltip`, `CommandPalette`                                                           |
| Workspace             | `FileRow`, `KanbanBoard`, `KanbanColumn`, `KanbanCard`, `DataTable`, `CalendarMonth`                                   |

### Common API

- Buttons support `primary`, `secondary`, `ghost`, and `danger` variants and
  `sm`, `md`, and `lg` sizes. `Button` defaults to `type="button"` and
  accepts native button attributes. Give each `IconButton` a `label` and use
  `pressed` for toggle controls.
- `TextField`, `Textarea`, `Select`, `RadioGroup`, and `RangeField` support
  `bind:value`. `Checkbox` and `Switch` support `bind:checked`. Input
  wrappers accept native attributes such as `name`, `autocomplete`, and
  `required`. Use `Field` with a `children(attributes)` snippet when
  you need to label a custom control.
- Set `tone` to `neutral`, `accent`, `success`, `warning`, or
  `danger` on feedback components that support it. Pair status colors
  with text so the meaning is visible across themes.
- `Dialog` supports `bind:open`, optional `description` and `footer`,
  and `placement="bottom"` or `placement="end"` for sheets. A nested
  `<form method="dialog">` can supply a return value to `onclose`.
  Escape and focus handling use the native dialog.
- `Popover` uses the browser’s native popover and passes a `close` function
  to its content snippet. Use `MenuItem` for action buttons and call
  `close()` when an action is chosen. On browsers with CSS anchor positioning,
  the popover aligns to its trigger.
- `Tooltip` passes a description ID to its trigger snippet. Forward it to
  your trigger’s `aria-describedby` and give the trigger its own accessible
  name.
- `CommandPalette` accepts `commands` and an `onselect` callback. Use
  `bind:open` to connect your own button or keyboard shortcut.
- Create a notification store with `createToasts()` and pass it to
  `<ToastViewport {store} />`. Call
  `store.show('Note saved.', { tone: 'success' })`. Set `duration` in
  milliseconds for automatic dismissal. Call `store.clear()` to dismiss
  all notifications and cancel their timers.
- `Tabs` takes `items`, a `panel(item)` snippet, and an optional
  `bind:selected`. Use stable IDs without whitespace for tabs and commands.
- `FileRow` takes a file `kind` and can render a link with `href` or
  a button with `onactivate`. Put secondary controls in its `actions`
  snippet. Board components compose as
  `KanbanBoard` → `KanbanColumn` → `KanbanCard`.
- `DataTable` takes `rows`, `columns`, a `rowKey` function and a
  `cell(row, column)` snippet. For sortable tables, mark columns as
  `sortable` and pass the current `sort` and your `onsort` callback.
  Keep row order, persistence, and drag and drop in the consuming app.
- `CalendarMonth` accepts a `Date` for `month`, optionally emits
  `onmonthchange` and `onselect`, and supports a `dayContent(day)`
  snippet for events. `dateKey(date)` returns a local calendar key in
  `YYYY-MM-DD` format.

### Themes

Available theme keys are `default` (Charcoal), `contrast`, `macchiato`,
`parchment`, `ledger`, `onedark`, `boardroom`, `sybil`, and
`crimson`. Use `themeNames` to populate a theme picker.

Use `ThemeScope` to apply the theme, background, and type to a section, or
set `data-nn-theme` on an ancestor to change tokens only. Override
`--nn-*` CSS properties on the scope to customize a theme. Useful starting
points are `--nn-bg`, `--nn-surface`, `--nn-text`, `--nn-primary`,
`--nn-on-primary`, `--nn-focus`, `--nn-font`, `--nn-gap`, and
`--nn-radius`. Set the matching hover and foreground variables when you
supply a custom primary button color.

The component sources use Svelte 5 snippets and runes. The distribution
includes TypeScript declarations and the stylesheet. Native popovers
need a browser with Popover API support.

## Develop and pack

From this package directory:

```sh
npm ci
npm run dev
npm run check
npm run build:catalog
npm pack
```

The catalog includes live examples for every exported component. `npm pack`
builds the library and writes `neuronotes-ui-0.1.0.tgz` in this directory.
