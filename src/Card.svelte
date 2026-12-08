<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';

  interface Props extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    title?: string;
    description?: string;
    actions?: Snippet;
    footer?: Snippet;
  }

  let { title, description, actions, footer, children, ...rest }: Props = $props();
</script>

<article {...rest}>
  {#if title || description || actions}
    <header>
      <div>
        {#if title}<h3>{title}</h3>{/if}
        {#if description}<p>{description}</p>{/if}
      </div>
      {@render actions?.()}
    </header>
  {/if}
  {@render children?.()}
  {#if footer}<footer>{@render footer()}</footer>{/if}
</article>

<style>
  article {
    box-sizing: border-box;
    min-width: 0;
    border: 1px solid var(--nn-border);
    border-radius: var(--nn-panel-radius);
    background: var(--nn-surface);
    color: var(--nn-text);
    padding: 14px;
    display: grid;
    gap: 12px;
  }
  header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--nn-gap);
  }
  h3 {
    margin: 0;
    font: 650 1rem/1.35 var(--nn-font);
  }
  p {
    margin: 4px 0 0;
    font: 0.875rem/1.45 var(--nn-font);
    color: var(--nn-muted);
  }
  footer {
    padding-block-start: 10px;
    border-block-start: 1px solid var(--nn-border);
  }
</style>
