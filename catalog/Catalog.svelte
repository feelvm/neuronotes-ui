<script lang="ts">
  import {
    Alert,
    Avatar,
    Badge,
    Breadcrumbs,
    Button,
    CalendarMonth,
    Card,
    Checkbox,
    CommandPalette,
    DataTable,
    Dialog,
    Disclosure,
    Divider,
    EmptyState,
    Field,
    FileIcon,
    FileRow,
    Icon,
    IconButton,
    KanbanBoard,
    KanbanCard,
    KanbanColumn,
    Kbd,
    LinkButton,
    MenuItem,
    Pagination,
    Popover,
    Progress,
    RadioGroup,
    RangeField,
    Select,
    Skeleton,
    Spinner,
    Switch,
    Tabs,
    Tag,
    Textarea,
    TextField,
    ThemeScope,
    ToastViewport,
    Toolbar,
    Tooltip,
    createToasts,
    themeNames,
    type CommandItem,
    type FileKind,
    type TableColumn,
    type ThemeName
  } from '../src/index.js';

  const sectionLinks = [
    { id: 'controls', label: 'Controls' },
    { id: 'forms', label: 'Forms' },
    { id: 'navigation', label: 'Navigation' },
    { id: 'overlays', label: 'Overlays' },
    { id: 'feedback', label: 'Feedback' },
    { id: 'workspace', label: 'Workspace' }
  ];
  const themeOptions = Object.entries(themeNames).map(([value, label]) => ({ value, label }));
  const files: { name: string; kind: FileKind; description: string }[] = [
    { name: 'Research', kind: 'folder', description: '3 items' },
    { name: 'Field notes', kind: 'note', description: 'Edited just now' },
    { name: 'Reading log', kind: 'sheet', description: '12 rows' },
    { name: 'Release checklist', kind: 'board', description: '3 tasks' },
    { name: 'Reference packet', kind: 'pdf', description: '8 pages' }
  ];
  const columns: TableColumn[] = [
    { id: 'name', heading: 'Note', rowHeader: true, sortable: true },
    { id: 'owner', heading: 'Owner' },
    { id: 'status', heading: 'Status', align: 'end' }
  ];
  const rows = [
    { id: 'field-notes', name: 'Field notes', owner: 'Avery', status: 'Draft' },
    { id: 'reading-log', name: 'Reading log', owner: 'Sam', status: 'Ready' },
    { id: 'checklist', name: 'Release checklist', owner: 'Morgan', status: 'Ready' }
  ];
  const commands: CommandItem[] = [
    {
      id: 'new',
      label: 'New note',
      description: 'Create a blank note',
      keywords: ['write'],
      shortcut: 'N'
    },
    { id: 'template', label: 'Browse templates', description: 'Choose a starting point' },
    { id: 'calendar', label: 'Open calendar', description: 'See this month' },
    { id: 'sync', label: 'Sync workspace', disabled: true }
  ];
  const tabs = [
    { id: 'files', label: 'Files' },
    { id: 'recent', label: 'Recent' },
    { id: 'shared', label: 'Shared', disabled: true }
  ];
  const visibility = [
    { value: 'private', label: 'Private' },
    { value: 'workspace', label: 'Workspace' }
  ];
  const toasts = createToasts();
  const today = new Date();
  let theme = $state('default');
  let file = $state('Field notes');
  let bold = $state(false);
  let title = $state('Field notes');
  let kind = $state('note');
  let notes = $state('');
  let pinned = $state(false);
  let reminders = $state(true);
  let access = $state('private');
  let zoom = $state(75);
  let selectedTab = $state('files');
  let page = $state(1);
  let dialog = $state(false);
  let sheet = $state(false);
  let palette = $state(false);
  let tagVisible = $state(true);
  let month = $state(today);
  let selectedDay = $state('');
  let sortDirection = $state<'ascending' | 'descending'>('ascending');
  let sortedRows = $derived(
    [...rows].sort((a, b) =>
      sortDirection === 'ascending' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
    )
  );

  function announce(message: string) {
    toasts.show(message, { tone: 'success', duration: 5000 });
  }
</script>

<ThemeScope theme={theme as ThemeName}>
  <div class="catalog">
    <aside>
      <a class="wordmark nn-interactive" href="#start"><FileIcon kind="note" />NeuroNotes UI</a>
      <nav aria-label="Components">
        {#each sectionLinks as link (link.id)}
          <a class="nn-interactive" href={'#' + link.id}>{link.label}</a>
        {/each}
      </nav>
      <Select label="Theme" options={themeOptions} bind:value={theme} />
    </aside>

    <main id="start">
      <header class="intro">
        <h1>NeuroNotes UI</h1>
        <p>Components for writing, organizing, and reviewing a workspace.</p>
        <code>npm install ./neuronotes-ui-0.1.0.tgz</code>
      </header>

      <section id="controls">
        <h2>Controls</h2>
        <div class="row">
          <Button variant="primary" onclick={() => announce('Note saved.')}>Save note</Button>
          <Button onclick={() => announce('Share action selected.')}>Share</Button>
          <Button variant="ghost" onclick={() => announce('Preview action selected.')}
            >Preview</Button
          >
          <Button variant="danger" onclick={() => announce('Delete action selected.')}
            >Delete</Button
          >
          <Button disabled>Syncing</Button>
          <LinkButton href="#workspace">Go to workspace</LinkButton>
        </div>
        <Toolbar label="Formatting">
          <IconButton
            label="Bold"
            pressed={bold}
            onclick={() => {
              bold = !bold;
            }}><strong>B</strong></IconButton
          >
          <Divider vertical />
          <Tooltip text="Insert a link">
            {#snippet children(describedBy)}
              <IconButton
                label="Insert link"
                aria-describedby={describedBy}
                onclick={() => announce('Insert link action selected.')}
                ><Icon name="link" /></IconButton
              >
            {/snippet}
          </Tooltip>
          <Kbd>Ctrl</Kbd><Kbd>K</Kbd>
        </Toolbar>
      </section>

      <section id="forms">
        <h2>Forms</h2>
        <form
          class="paired"
          onsubmit={(event) => {
            event.preventDefault();
            announce('Note settings saved.');
          }}
        >
          <div class="stack">
            <TextField label="Note title" name="title" bind:value={title} required />
            <Select
              label="Note type"
              name="kind"
              bind:value={kind}
              options={files.slice(1).map((item) => ({
                value: item.kind,
                label: item.kind === 'note' ? 'Text note' : item.name
              }))}
            />
            <Textarea
              label="Summary"
              name="summary"
              placeholder="Add a short summary"
              rows={2}
              bind:value={notes}
            />
            <div class="row"><Button variant="primary" type="submit">Save settings</Button></div>
          </div>
          <div class="stack">
            <Checkbox label="Pin this note" name="pinned" bind:checked={pinned} />
            <Switch
              label="Reminders"
              name="reminders"
              hint="Show reminders for this workspace"
              bind:checked={reminders}
            />
            <RadioGroup
              legend="Visibility"
              name="access"
              options={visibility}
              bind:value={access}
            />
            <RangeField label="Note zoom" min={50} max={150} step={5} bind:value={zoom} />
          </div>
        </form>
        <Field label="Workspace URL" error="Enter a URL that starts with https://.">
          {#snippet children(attributes)}
            <input class="nn-input" type="url" value="workspace" {...attributes} />
          {/snippet}
        </Field>
      </section>

      <section id="navigation">
        <h2>Navigation</h2>
        <Breadcrumbs
          items={[
            { label: 'Workspace', href: '#workspace' },
            { label: 'Research', href: '#workspace' },
            { label: file }
          ]}
        />
        <Tabs label="Workspace views" items={tabs} bind:selected={selectedTab}>
          {#snippet panel(tab)}
            {#if tab.id === 'files'}Browse all workspace files.{:else}Browse recently opened files.{/if}
          {/snippet}
        </Tabs>
        <Pagination
          {page}
          totalPages={5}
          onchange={(next) => {
            page = next;
          }}
        />
        <Disclosure title="Show keyboard shortcuts"
          >Use arrow keys to move between tabs. Press Escape to close an open dialog.</Disclosure
        >
      </section>

      <section id="overlays">
        <h2>Overlays</h2>
        <div class="row">
          <Button
            onclick={() => {
              dialog = true;
            }}>Rename note</Button
          >
          <Button
            onclick={() => {
              sheet = true;
            }}>Open details sheet</Button
          >
          <Button
            onclick={() => {
              palette = true;
            }}>Open command palette</Button
          >
          <Popover label="Note actions">
            {#snippet children(close)}
              <MenuItem
                label="Duplicate note"
                icon="duplicate"
                onclick={() => {
                  close();
                  announce('Note duplicated.');
                }}
              />
              <MenuItem
                label="Move to trash"
                icon="trash"
                danger
                onclick={() => {
                  close();
                  dialog = true;
                }}
              />
            {/snippet}
          </Popover>
        </div>
        <Dialog
          bind:open={dialog}
          title="Rename note"
          description="Choose a name for this note."
          closeOnBackdrop
        >
          <TextField label="New title" bind:value={title} />
          {#snippet footer()}
            <Button
              onclick={() => {
                dialog = false;
              }}>Cancel</Button
            >
            <Button
              variant="primary"
              onclick={() => {
                dialog = false;
                file = title;
                announce('Note renamed.');
              }}>Rename</Button
            >
          {/snippet}
        </Dialog>
        <Dialog bind:open={sheet} placement="bottom" title="Note details" description={file}>
          <div class="row"><Avatar name="Avery Chen" />Edited by Avery Chen</div>
        </Dialog>
        <CommandPalette
          bind:open={palette}
          {commands}
          onselect={(command) => announce(command.label + ' selected.')}
        />
      </section>

      <section id="feedback">
        <h2>Feedback</h2>
        <div class="row">
          <Badge tone="success" dot>Synced</Badge>
          <Badge tone="warning">Offline</Badge>
          <Badge tone="accent">Draft</Badge>
          {#if tagVisible}<Tag
              label="#research"
              onselect={() => announce('Research selected.')}
              onremove={() => {
                tagVisible = false;
              }}
            />{/if}
          <Button onclick={() => announce('Backup created.')}>Show notification</Button>
        </div>
        <Alert tone="warning" title="Sync paused">Your edits are saved on this device.</Alert>
        <div class="paired">
          <Card title="Importing workspace">
            <Progress label="12 of 20 notes" value={12} max={20} />
            <div class="row"><Spinner label="Import in progress" />Reading note attachments</div>
          </Card>
          <Card title="Loading notes">
            <Skeleton width="80%" />
            <Skeleton width="58%" />
            <Skeleton width="70%" />
          </Card>
        </div>
        <ToastViewport store={toasts} />
      </section>

      <section id="workspace">
        <h2>Workspace</h2>
        <div class="paired">
          <Card title="Files" description="Field research">
            {#snippet actions()}
              <IconButton
                label="New note"
                onclick={() => {
                  palette = true;
                }}><Icon name="add" /></IconButton
              >
            {/snippet}
            <div>
              {#each files as item (item.name)}
                <FileRow
                  {...item}
                  active={file === item.name}
                  onactivate={() => {
                    file = item.name;
                  }}
                />
              {/each}
            </div>
            {#snippet footer()}<small>Selected file: {file}</small>{/snippet}
          </Card>
          <Card title="Templates">
            <EmptyState
              title="No saved templates"
              description="Save a note as a template to use it again."
              icon="template"
            >
              <Button
                onclick={() => {
                  palette = true;
                }}>Find a command</Button
              >
            </EmptyState>
          </Card>
        </div>
        <KanbanBoard label="Release checklist">
          <KanbanColumn title="To do" count={1}>
            <KanbanCard title="Review field notes" description="Check citations and links." />
          </KanbanColumn>
          <KanbanColumn title="In progress" tone="warning" count={1}>
            <KanbanCard title="Summarize interviews"
              ><Badge tone="warning">Review</Badge></KanbanCard
            >
          </KanbanColumn>
          <KanbanColumn title="Done" tone="success" count={1}>
            <KanbanCard title="Compile references" description="Reading log updated." />
          </KanbanColumn>
        </KanbanBoard>
        <DataTable
          label="Workspace activity"
          {columns}
          rows={sortedRows}
          rowKey={(row) => row.id}
          sort={{ id: 'name', direction: sortDirection }}
          onsort={() => {
            sortDirection = sortDirection === 'ascending' ? 'descending' : 'ascending';
          }}
        >
          {#snippet cell(row, column)}
            {#if column.id === 'name'}{row.name}
            {:else if column.id === 'owner'}{row.owner}
            {:else}<Badge tone={row.status === 'Ready' ? 'success' : 'neutral'}>{row.status}</Badge
              >{/if}
          {/snippet}
        </DataTable>
        <CalendarMonth
          {month}
          {today}
          selected={selectedDay}
          onmonthchange={(next) => {
            month = next;
          }}
          onselect={(day) => {
            selectedDay = day.key;
          }}
        >
          {#snippet dayContent(day)}
            {#if day.inMonth && day.date.getDate() === 4}<span class="event">Review</span>{/if}
          {/snippet}
        </CalendarMonth>
      </section>
    </main>
  </div>
</ThemeScope>

<style>
  :global(body) {
    margin: 0;
  }
  .catalog {
    display: grid;
    grid-template-columns: 196px minmax(0, 1fr);
    min-block-size: 100vh;
    max-inline-size: 1200px;
    margin-inline: auto;
  }
  aside {
    position: sticky;
    inset-block-start: 0;
    align-self: start;
    padding: 27px 14px;
    display: grid;
    gap: 20px;
  }
  aside nav {
    display: grid;
    gap: 2px;
  }
  aside a {
    color: var(--nn-muted);
    font-weight: 600;
    text-decoration: none;
    border-radius: var(--nn-radius);
    padding: 5px 8px;
  }
  aside nav a:hover {
    color: var(--nn-text);
    background: var(--nn-inset);
  }
  .wordmark {
    display: flex;
    align-items: center;
    gap: 7px;
    color: var(--nn-text);
  }
  main {
    border-inline-start: 1px solid var(--nn-border);
    padding: 26px clamp(14px, 4vw, 48px) 48px;
  }
  .intro {
    padding-block: 8px 26px;
  }
  h1 {
    margin: 0;
    font-size: clamp(1.9rem, 3.5vw, 2.8rem);
    line-height: 1.15;
    letter-spacing: -0.035em;
  }
  .intro p {
    color: var(--nn-muted);
    margin: 8px 0 15px;
  }
  code {
    display: inline-block;
    padding: 4px 8px;
    border: 1px solid var(--nn-border);
    border-radius: 6px;
    background: var(--nn-inset);
    font: 0.79rem/1.5 var(--nn-mono);
    overflow-wrap: anywhere;
  }
  section {
    display: grid;
    gap: 12px;
    border-block-start: 1px solid var(--nn-border);
    padding-block: 18px 22px;
    scroll-margin-block-start: 16px;
  }
  h2 {
    margin: 0;
    font-size: 1.125rem;
  }
  .row {
    display: flex;
    gap: var(--nn-gap);
    align-items: center;
    flex-wrap: wrap;
  }
  .stack {
    display: grid;
    align-content: start;
    gap: 12px;
  }
  .paired {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
  .event {
    display: block;
    margin-block-start: 2px;
    padding: 2px 3px;
    border-radius: 4px;
    background: var(--nn-accent-bg);
    color: var(--nn-accent-text);
    font-size: 0.675rem;
  }
  @media (max-width: 760px) {
    .catalog {
      display: block;
    }
    aside {
      position: static;
      grid-template-columns: 1fr auto;
      align-items: center;
      padding: 12px 14px;
      gap: 8px 14px;
      border-block-end: 1px solid var(--nn-border);
    }
    aside nav {
      grid-row: 2;
      grid-column: span 2;
      display: flex;
      flex-wrap: wrap;
    }
    main {
      border: 0;
    }
  }
  @media (max-width: 540px) {
    .paired {
      grid-template-columns: 1fr;
    }
  }
</style>
