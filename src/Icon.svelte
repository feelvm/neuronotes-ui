<script lang="ts">
  import { iconPaths, type IconName } from './icons.js';

  interface Props {
    name: IconName;
    size?: number | string;
    label?: string;
    class?: string;
  }

  let { name, size = 16, label, class: className }: Props = $props();
</script>

<svg
  class={className}
  viewBox="0 0 20 20"
  width={size}
  height={size}
  fill="none"
  stroke="currentColor"
  stroke-width="1.45"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden={label ? undefined : true}
  aria-label={label}
  role={label ? 'img' : undefined}
  focusable="false"
>
  <path d={iconPaths[name]} />
</svg>
