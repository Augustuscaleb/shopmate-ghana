import { describe, expect, it } from 'vitest';
import { NO_INSETS, bottomPadding, sheetMaxHeight, sidePadding, topPadding, type Insets } from './insetRules';

// Fictitious but realistic insets (dp): an iPhone with a Dynamic Island held sideways, an Android phone
const IPHONE_LANDSCAPE: Insets = { top: 0, right: 47, bottom: 21, left: 47 };
const IPHONE_PORTRAIT: Insets = { top: 47, right: 0, bottom: 34, left: 0 };
const ANDROID_THREE_BUTTON: Insets = { top: 28, right: 0, bottom: 48, left: 0 };

describe('Safe-area rules (Stage 1C-3.5, decision S-1)', () => {
  it('INS-01: side padding adds the real left and right insets (notch, cut-out) to the screen padding', () => {
    expect(sidePadding(16, IPHONE_LANDSCAPE)).toEqual({ paddingLeft: 63, paddingRight: 63 });
    expect(sidePadding(16, IPHONE_PORTRAIT)).toEqual({ paddingLeft: 16, paddingRight: 16 });
    expect(sidePadding(24, { ...NO_INSETS, left: 30 })).toEqual({ paddingLeft: 54, paddingRight: 24 });
  });

  it('INS-02: top padding clears the status bar, notch or Dynamic Island', () => {
    expect(topPadding(8, IPHONE_PORTRAIT)).toBe(55);
    expect(topPadding(8, ANDROID_THREE_BUTTON)).toBe(36);
    expect(topPadding(8, IPHONE_LANDSCAPE)).toBe(8);
  });

  it('INS-03: bottom padding clears the navigation bar or home indicator only where the content touches the bottom edge', () => {
    expect(bottomPadding(8, ANDROID_THREE_BUTTON, true)).toBe(56);
    expect(bottomPadding(8, IPHONE_PORTRAIT, true)).toBe(42);
    // Above the tab bar, which takes the inset itself: nothing added twice
    expect(bottomPadding(8, ANDROID_THREE_BUTTON, false)).toBe(8);
  });

  it('INS-04: no fixed allowances: with no insets reported, nothing is added', () => {
    expect(sidePadding(16, NO_INSETS)).toEqual({ paddingLeft: 16, paddingRight: 16 });
    expect(topPadding(0, NO_INSETS)).toBe(0);
    expect(bottomPadding(0, NO_INSETS, true)).toBe(0);
  });

  it('INS-05: a sheet is never taller than the window below the top inset (it scrolls instead)', () => {
    expect(sheetMaxHeight(926, IPHONE_PORTRAIT, 16)).toBe(863);
    expect(sheetMaxHeight(428, IPHONE_LANDSCAPE, 16)).toBe(412);
    expect(sheetMaxHeight(10, IPHONE_PORTRAIT, 16)).toBe(0);
  });
});
