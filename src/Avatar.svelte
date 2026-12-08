<script lang="ts">
  interface Props {
    name: string;
    src?: string;
    size?: number;
    decorative?: boolean;
  }

  let { name, src, size = 32, decorative = false }: Props = $props();
  let failedSource = $state<string>();
  let initials = $derived(
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => Array.from(part)[0] ?? '')
      .join('')
      .toLocaleUpperCase()
  );
</script>

<span
  role={decorative ? undefined : 'img'}
  aria-label={decorative ? undefined : name}
  aria-hidden={decorative || undefined}
  style:--size={size + 'px'}
>
  {#if src && src !== failedSource}
    <img
      alt=""
      {src}
      onload={() => {
        failedSource = undefined;
      }}
      onerror={() => {
        failedSource = src;
      }}
    />
  {:else}
    {initials}
  {/if}
</span>

<style>
  span {
    display: inline-grid;
    place-items: center;
    flex: none;
    inline-size: var(--size);
    block-size: var(--size);
    overflow: hidden;
    border-radius: 50%;
    border: 1px solid var(--nn-border);
    color: var(--nn-text);
    background: color-mix(in srgb, var(--nn-accent) 15%, var(--nn-inset));
    font: 650 calc(var(--size) * 0.38)/1 var(--nn-font);
  }
  img {
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
  }
</style>
