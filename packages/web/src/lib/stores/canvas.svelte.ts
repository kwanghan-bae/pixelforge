// packages/web/src/lib/stores/canvas.svelte.ts
export class CanvasStore {
  zoom = $state(8);
  gridVisible = $state(false);
  canvasSize = $state(64);

  zoomIn() { this.zoom = Math.min(20, this.zoom + 1); }
  zoomOut() { this.zoom = Math.max(1, this.zoom - 1); }
  toggleGrid() { this.gridVisible = !this.gridVisible; }
  setSize(size: number) { this.canvasSize = size; }
}
