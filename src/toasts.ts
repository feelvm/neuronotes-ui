import { writable, type Readable } from 'svelte/store';
import type { Tone } from './types.js';

export interface ToastItem {
  id: number;
  message: string;
  tone: Tone;
}

export interface ToastOptions {
  tone?: Tone;
  /** Zero keeps the toast visible until dismissed. */
  duration?: number;
}

export interface ToastStore extends Readable<readonly ToastItem[]> {
  show(message: string, options?: ToastOptions): number;
  dismiss(id: number): void;
  clear(): void;
}

export function createToasts({ limit = 4 }: { limit?: number } = {}): ToastStore {
  const capacity = Number.isFinite(limit) ? Math.max(1, Math.floor(limit)) : 4;
  const { subscribe, set } = writable<readonly ToastItem[]>([]);
  const timers = new Map<number, ReturnType<typeof setTimeout>>();
  let items: readonly ToastItem[] = [];
  let nextId = 0;

  function clearTimer(id: number) {
    clearTimeout(timers.get(id));
    timers.delete(id);
  }

  function dismiss(id: number) {
    clearTimer(id);
    items = items.filter((item) => item.id !== id);
    set(items);
  }

  function show(message: string, { tone = 'neutral', duration = 0 }: ToastOptions = {}) {
    const id = ++nextId;
    const dropCount = Math.max(0, items.length - capacity + 1);
    for (const dropped of items.slice(0, dropCount)) clearTimer(dropped.id);
    items = [...items.slice(dropCount), { id, message, tone }];
    if (duration > 0 && typeof window !== 'undefined') {
      timers.set(
        id,
        setTimeout(() => dismiss(id), duration)
      );
    }
    set(items);
    return id;
  }

  function clear() {
    for (const id of timers.keys()) clearTimer(id);
    items = [];
    set(items);
  }

  return { subscribe, show, dismiss, clear };
}
