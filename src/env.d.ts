/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface Window {
  /** Not in every browser, nor in the types of TypeScript */
  CloseWatcher?: new () => EventTarget & { destroy: () => void };
}
