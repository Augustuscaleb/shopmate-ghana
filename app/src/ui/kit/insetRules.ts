/**
 * Safe-area rules (Stage 1C-3.5, decision S-1). Pure, so they are unit-tested; the insets come from
 * `react-native-safe-area-context` (useInsets.tsx). The device reports the real status bar,
 * navigation bar, camera cut-out, notch / Dynamic Island and home indicator on every edge, in
 * portrait and landscape. There are NO fixed allowances: an inset of 0 means nothing is there.
 */
export type Insets = { top: number; right: number; bottom: number; left: number };

export const NO_INSETS: Insets = { top: 0, right: 0, bottom: 0, left: 0 };

/** Horizontal padding that also clears a notch or cut-out on the left or right (landscape). */
export function sidePadding(pad: number, insets: Insets): { paddingLeft: number; paddingRight: number } {
  return { paddingLeft: pad + insets.left, paddingRight: pad + insets.right };
}

/** Top padding under the status bar, notch or Dynamic Island. */
export function topPadding(extra: number, insets: Insets): number {
  return extra + insets.top;
}

/**
 * Bottom padding above the navigation bar or home indicator. Content that sits above the tab bar
 * doesn't touch the screen's bottom edge (the tab bar takes the inset), so it adds nothing.
 */
export function bottomPadding(extra: number, insets: Insets, touchesBottom: boolean): number {
  return extra + (touchesBottom ? insets.bottom : 0);
}

/**
 * The tallest a sheet may be: the window height less the top inset and a small gap, so its top
 * (title and Close) never goes under the status bar or Dynamic Island, in either orientation.
 */
export function sheetMaxHeight(windowHeight: number, insets: Insets, gap: number): number {
  return Math.max(0, windowHeight - insets.top - gap);
}
