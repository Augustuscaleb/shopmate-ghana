/**
 * Layout classes (Stage 1C-3 plan §6.1; spec 08 §6.2). Pure, so they are unit-tested; the hook is
 * in useLayout.ts. Measured in density-independent pixels (dp; points on iOS), as React Native's
 * useWindowDimensions reports them, and re-evaluated on every rotation and split-screen change.
 *
 * The breakpoints are PROVISIONAL until measured on real devices (plan §6.5); they are kept in this
 * one constant so they can be tuned without touching any screen.
 */
export const BREAKPOINTS = {
  /** Width at or above this is medium (below is compact). */
  medium: 600,
  /** Width at or above this is expanded. */
  expanded: 840,
  /** Height below this is short (phones held sideways). */
  shortHeight: 480,
  /** The narrowest list pane in a two-pane layout. */
  minListPane: 320,
} as const;

export type WidthClass = 'compact' | 'medium' | 'expanded';

export type LayoutClass = {
  width: WidthClass;
  short: boolean;
  /** Width and height in dp, rounded (shown by the gallery's development overlay). */
  dp: { width: number; height: number };
  orientation: 'portrait' | 'landscape';
};

export function widthClass(width: number): WidthClass {
  if (width >= BREAKPOINTS.expanded) return 'expanded';
  if (width >= BREAKPOINTS.medium) return 'medium';
  return 'compact';
}

export function isShort(height: number): boolean {
  return height < BREAKPOINTS.shortHeight;
}

export function layoutClass(width: number, height: number): LayoutClass {
  if (!(width > 0) || !(height > 0)) throw new Error('invalid window size');
  return {
    width: widthClass(width),
    short: isShort(height),
    dp: { width: Math.round(width), height: Math.round(height) },
    orientation: width > height ? 'landscape' : 'portrait',
  };
}

/**
 * Owner decision D-1 (1C-3.5): an expanded but short screen (a large phone held sideways, e.g. the
 * iPhone 13 Pro Max at 926 × 428) is laid out like a medium screen. The two-pane list-and-Details
 * layout is kept for tablet-sized screens.
 */
export function effectiveWidth(l: LayoutClass): WidthClass {
  return l.width === 'expanded' && l.short ? 'medium' : l.width;
}

/** The list pane in a two-pane layout: about 40 % of the width, and at least 320 dp. */
export function listPaneWidth(width: number): number {
  return Math.round(Math.max(width * 0.4, BREAKPOINTS.minListPane));
}

/**
 * Whether the Products list and Product Details are shown side by side (plan §6.2): expanded
 * width and NOT short (D-1), with room for both panes (each at least 320 dp).
 */
export function allowsTwoPanes(l: LayoutClass): boolean {
  if (l.width !== 'expanded' || l.short) return false;
  return listPaneWidth(l.dp.width) <= l.dp.width - BREAKPOINTS.minListPane;
}

/**
 * Columns of the Products list (plan §6.2): one on compact screens; a two-column grid on medium
 * screens and on expanded-but-short phones (D-1); one in the narrow list pane of a two-pane layout.
 */
export function productColumns(l: LayoutClass): 1 | 2 {
  if (allowsTwoPanes(l)) return 1;
  return effectiveWidth(l) === 'compact' ? 1 : 2;
}

/**
 * The grid row that holds a product, after the column count changes (owner decision D-2: the
 * list keeps its place by the first visible product when rotating between one and two columns).
 */
export function rowOfItem(index: number, columns: number): number {
  if (!(index >= 0) || !(columns >= 1)) return 0;
  return Math.floor(index / columns);
}

/**
 * D-2: where the list goes after its column count changes. `first` is the index of the first
 * product that was visible; near the top (search and filters still in view) the list stays at the
 * top instead, so the controls aren't scrolled away. Returns the grid row to scroll to, or null.
 */
export function restoreRow(first: number | null, columns: number, nearTop: boolean): number | null {
  if (nearTop || first === null || first <= 0) return null;
  return rowOfItem(first, columns);
}

/** Today (plan §6.2): two columns on expanded, not-short screens; the stat tiles in one row except on compact screens. */
export function todayLayout(l: LayoutClass): { columns: 1 | 2; tilesInOneRow: boolean; compactHero: boolean } {
  const columns = l.width === 'expanded' && !l.short ? 2 : 1;
  return { columns, tilesInOneRow: effectiveWidth(l) !== 'compact' || l.short, compactHero: l.short };
}

/** Product Details (plan §6.2): on short screens the hero is reduced and the stats sit in one row. */
export function detailsLayout(l: LayoutClass): { compactHero: boolean; statsInOneRow: boolean } {
  return { compactHero: l.short, statsInOneRow: l.short || effectiveWidth(l) !== 'compact' };
}

/** Sheets (plan §6.2): full width on compact screens; centred and at most 640 dp wide otherwise. */
export function sheetMaxWidth(l: LayoutClass): number | undefined {
  return effectiveWidth(l) === 'compact' ? undefined : 640;
}

/** Side-by-side figures stack on compact screens at large text sizes (spec 08 §4). */
export function figuresPerRow(l: LayoutClass, fontScale: number): number {
  const w = effectiveWidth(l);
  if (w === 'compact') return fontScale >= 1.3 ? 1 : 2;
  if (w === 'medium') return fontScale >= 1.6 ? 2 : 4;
  return 4;
}
