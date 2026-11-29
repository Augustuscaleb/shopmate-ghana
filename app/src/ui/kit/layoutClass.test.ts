import { describe, expect, it } from 'vitest';
import {
  BREAKPOINTS, allowsTwoPanes, detailsLayout, effectiveWidth, figuresPerRow, isShort, layoutClass, listPaneWidth, productColumns, restoreRow,
  rowOfItem, sheetMaxWidth, todayLayout, widthClass,
} from './layoutClass';

describe('Layout classes (plan §6.1; provisional breakpoints)', () => {
  it('LAY-01: width classes: compact < 600, medium 600 – 839, expanded ≥ 840', () => {
    expect(widthClass(599)).toBe('compact');
    expect(widthClass(600)).toBe('medium');
    expect(widthClass(839)).toBe('medium');
    expect(widthClass(840)).toBe('expanded');
  });

  it('LAY-02: short is a height below 480 dp; 480 and above is not', () => {
    expect(isShort(479)).toBe(true);
    expect(isShort(480)).toBe(false);
  });

  it('LAY-03: the reference phones in both orientations', () => {
    // Galaxy A06 about 360 × 800; iPhone 13 Pro Max 428 × 926
    expect(layoutClass(360, 800)).toMatchObject({ width: 'compact', short: false, orientation: 'portrait' });
    expect(layoutClass(800, 360)).toMatchObject({ width: 'medium', short: true, orientation: 'landscape' });
    expect(layoutClass(428, 926)).toMatchObject({ width: 'compact', short: false, orientation: 'portrait' });
    expect(layoutClass(926, 428)).toMatchObject({ width: 'expanded', short: true, orientation: 'landscape' });
  });

  it('LAY-04: the class changes when width and height swap on rotation', () => {
    const portrait = layoutClass(428, 926);
    const landscape = layoutClass(926, 428);
    expect(portrait.width).not.toBe(landscape.width);
    expect(portrait.short).not.toBe(landscape.short);
  });

  it('LAY-05 (revised for D-1, 1C-3.5): two panes only on expanded screens that are not short; phones held sideways never', () => {
    expect(allowsTwoPanes(layoutClass(926, 428))).toBe(false);   // iPhone 13 Pro Max sideways (D-1)
    expect(allowsTwoPanes(layoutClass(800, 360))).toBe(false);   // Galaxy A06 sideways
    expect(allowsTwoPanes(layoutClass(1024, 768))).toBe(true);   // tablet landscape
    expect(allowsTwoPanes(layoutClass(800, 1280))).toBe(false);  // medium
    // Exact boundaries: 840 wide is expanded, 480 high is not short
    expect(allowsTwoPanes(layoutClass(840, 480))).toBe(true);
    expect(allowsTwoPanes(layoutClass(840, 479))).toBe(false);
    expect(allowsTwoPanes(layoutClass(839, 1000))).toBe(false);
  });

  it('LAY-06: side-by-side figures stack on a compact screen at large text', () => {
    const phone = layoutClass(360, 800);
    expect(figuresPerRow(phone, 1)).toBe(2);
    expect(figuresPerRow(phone, 1.3)).toBe(1);
    expect(figuresPerRow(layoutClass(800, 1280), 1)).toBe(4);
  });

  it('LAY-07: the breakpoints live in one constant and invalid sizes are refused', () => {
    expect(BREAKPOINTS).toEqual({ medium: 600, expanded: 840, shortHeight: 480, minListPane: 320 });
    expect(() => layoutClass(0, 100)).toThrow();
    expect(() => layoutClass(Number.NaN, 100)).toThrow();
  });

  it('LAY-08 (D-1): an expanded but short screen is laid out as medium; nothing else changes class', () => {
    expect(effectiveWidth(layoutClass(926, 428))).toBe('medium');
    expect(effectiveWidth(layoutClass(840, 479))).toBe('medium');
    expect(effectiveWidth(layoutClass(840, 480))).toBe('expanded');
    expect(effectiveWidth(layoutClass(599, 300))).toBe('compact');   // compact stays compact when short
    expect(effectiveWidth(layoutClass(700, 400))).toBe('medium');
  });

  it('LAY-09: Products columns at the width and height boundaries (one, a two-column grid, or the one-column list pane)', () => {
    expect(productColumns(layoutClass(599, 900))).toBe(1);
    expect(productColumns(layoutClass(600, 900))).toBe(2);
    expect(productColumns(layoutClass(839, 900))).toBe(2);
    expect(productColumns(layoutClass(840, 480))).toBe(1);   // two panes: the list pane is one column
    expect(productColumns(layoutClass(840, 479))).toBe(2);   // D-1: expanded but short → the medium grid
    // Reference phones in both orientations
    expect(productColumns(layoutClass(360, 800))).toBe(1);
    expect(productColumns(layoutClass(800, 360))).toBe(2);
    expect(productColumns(layoutClass(428, 926))).toBe(1);
    expect(productColumns(layoutClass(926, 428))).toBe(2);
  });

  it('LAY-10: the list pane is about 40 % of the width and never narrower than 320 dp', () => {
    expect(listPaneWidth(840)).toBe(336);
    expect(listPaneWidth(1280)).toBe(512);
    expect(listPaneWidth(700)).toBe(BREAKPOINTS.minListPane);
  });

  it('LAY-11 (D-2): after the column count changes, the list returns to the row of the first visible product', () => {
    expect(rowOfItem(0, 2)).toBe(0);
    expect(rowOfItem(7, 2)).toBe(3);
    expect(rowOfItem(7, 1)).toBe(7);
    expect(rowOfItem(-1, 2)).toBe(0);
    expect(restoreRow(9, 2, false)).toBe(4);   // one column → two: product 9 is in grid row 4
    expect(restoreRow(9, 1, false)).toBe(9);   // two columns → one
    expect(restoreRow(9, 2, true)).toBeNull(); // near the top: stay at the top, search and filters in view
    expect(restoreRow(null, 2, false)).toBeNull();
    expect(restoreRow(0, 2, false)).toBeNull();
  });

  it('LAY-12: Today: two columns only on expanded, not-short screens; tiles in one row from medium width or when short; a smaller hero when short', () => {
    expect(todayLayout(layoutClass(599, 900))).toEqual({ columns: 1, tilesInOneRow: false, compactHero: false });
    expect(todayLayout(layoutClass(600, 900))).toEqual({ columns: 1, tilesInOneRow: true, compactHero: false });
    expect(todayLayout(layoutClass(840, 480))).toEqual({ columns: 2, tilesInOneRow: true, compactHero: false });
    expect(todayLayout(layoutClass(840, 479))).toEqual({ columns: 1, tilesInOneRow: true, compactHero: true });
    expect(todayLayout(layoutClass(926, 428))).toEqual({ columns: 1, tilesInOneRow: true, compactHero: true });
    expect(todayLayout(layoutClass(800, 360))).toEqual({ columns: 1, tilesInOneRow: true, compactHero: true });
  });

  it('LAY-13: short-screen rules for Details and sheets', () => {
    expect(detailsLayout(layoutClass(360, 800))).toEqual({ compactHero: false, statsInOneRow: false });
    expect(detailsLayout(layoutClass(599, 479))).toEqual({ compactHero: true, statsInOneRow: true });
    expect(detailsLayout(layoutClass(599, 480))).toEqual({ compactHero: false, statsInOneRow: false });
    expect(detailsLayout(layoutClass(600, 480))).toEqual({ compactHero: false, statsInOneRow: true });
    expect(sheetMaxWidth(layoutClass(599, 900))).toBeUndefined();
    expect(sheetMaxWidth(layoutClass(600, 900))).toBe(640);
    expect(sheetMaxWidth(layoutClass(926, 428))).toBe(640);
  });

  it('LAY-14: figures per row follow D-1 on an expanded but short phone', () => {
    expect(figuresPerRow(layoutClass(926, 428), 1)).toBe(4);
    expect(figuresPerRow(layoutClass(926, 428), 1.6)).toBe(2);   // medium rule
    expect(figuresPerRow(layoutClass(1024, 768), 1.6)).toBe(4);  // a real expanded screen
  });
});
