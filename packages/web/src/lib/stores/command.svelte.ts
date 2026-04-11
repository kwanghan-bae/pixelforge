// packages/web/src/lib/stores/command.svelte.ts
export class CommandStore {
  isOpen = $state(false);
  query = $state('');

  toggle() { this.isOpen = !this.isOpen; this.query = ''; }
  open() { this.isOpen = true; this.query = ''; }
  close() { this.isOpen = false; this.query = ''; }
  setQuery(q: string) { this.query = q; }
}
