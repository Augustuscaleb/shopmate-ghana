/**
 * Stage 1C-3.5 static guards (plan §6, 1C-3.5 acceptance; owner approvals B-1, D-1, D-2, D-3):
 * real safe-area insets everywhere, no fixed allowances, orientation unlocked, the approved
 * package version, and the responsive wiring. How it looks and feels on the phones needs the
 * owner's device checks (ORI, TAB); these keep the agreed rules from slipping.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const app = join(__dirname, '../app');
const read = (p: string) => readFileSync(p, 'utf8');
const code = (src: string) => src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
}
const sources = [join(app, 'App.tsx'), ...walk(join(app, 'src')).filter((p) => /\.tsx?$/.test(p) && !p.endsWith('.test.ts'))];

describe('Safe areas and orientation (Stage 1C-3.5)', () => {
  it('RSA-01 (B-1): orientation is unlocked for the whole app', () => {
    expect(JSON.parse(read(join(app, 'app.json'))).expo.orientation).toBe('default');
  });

  it('RSA-02 (B-1): react-native-safe-area-context at the Expo SDK 58 version, and no other new native package', () => {
    const pkg = JSON.parse(read(join(app, 'package.json')));
    expect(pkg.dependencies['react-native-safe-area-context']).toBe('~5.11.1');
    expect(pkg.dependencies['expo-screen-orientation']).toBeUndefined();
    const bundled = JSON.parse(read(join(app, 'node_modules/expo/bundledNativeModules.json')));
    expect(bundled['react-native-safe-area-context']).toBe(pkg.dependencies['react-native-safe-area-context']);
  });

  it('RSA-03: SafeAreaProvider wraps the app, with the initial window metrics', () => {
    const root = code(read(join(app, 'App.tsx')));
    expect(root).toMatch(/<SafeAreaProvider initialMetrics=\{initialWindowMetrics\}>[\s\S]*<AppRoot \/>[\s\S]*<\/SafeAreaProvider>/);
  });

  it('RSA-04: no fixed inset allowances anywhere: the old constants, the status-bar height guess and the module are gone', () => {
    expect(existsSync(join(app, 'src/ui/layout.ts'))).toBe(false);
    for (const p of sources) {
      const src = code(read(p));
      expect(src, p).not.toMatch(/\bTOP_INSET\b|\bNAV_BAR_ALLOWANCE\b|StatusBar\.currentHeight|ui\/layout'|from '\.\.?\/layout'/);
    }
  });

  it('RSA-05: insets are read in one place (the kit hook); no SafeAreaView and no direct use elsewhere', () => {
    for (const p of sources) {
      const src = code(read(p));
      expect(src, p).not.toMatch(/\bSafeAreaView\b/);
      if (!p.endsWith(join('kit', 'useInsets.tsx'))) expect(src, p).not.toMatch(/useSafeAreaInsets/);
    }
  });

  it('RSA-06: every screen chrome clears the real insets: headers, tab bar, branded screens, Welcome, Today, the product list and Details', () => {
    const files = ['src/ui/kit/ScreenScaffold.tsx', 'src/ui/kit/app.tsx', 'src/ui/kit/auth.tsx', 'src/screens/WelcomeScreen.tsx',
      'src/screens/HomeScreen.tsx', 'src/screens/products/ProductListScreen.tsx', 'src/screens/products/ProductDetailsScreen.tsx', 'src/screens/dev/ComponentGallery.tsx'];
    for (const f of files) {
      const src = code(read(join(app, f)));
      expect(src, f).toMatch(/useInsets\(\)/);
      expect(src, f).toMatch(/sidePadding\(/);
    }
    // Every top-of-screen header adds the top inset; the tab bar and the screens without one add the bottom inset
    for (const f of ['src/ui/kit/ScreenScaffold.tsx', 'src/ui/kit/auth.tsx', 'src/screens/WelcomeScreen.tsx', 'src/screens/HomeScreen.tsx']) {
      expect(code(read(join(app, f))), f).toMatch(/topPadding\(/);
    }
    for (const f of ['src/ui/kit/app.tsx', 'src/ui/kit/auth.tsx', 'src/screens/WelcomeScreen.tsx', 'src/ui/kit/ScreenScaffold.tsx']) {
      expect(code(read(join(app, f))), f).toMatch(/bottomPadding\(/);
    }
  });

  it('RSA-07: no hard-coded horizontal screen padding left in the redesigned screens (it must include the side insets)', () => {
    for (const p of sources.filter((x) => x.includes(join('src', 'screens')) || x.includes(join('ui', 'kit')))) {
      const src = code(read(p));
      expect(src, p).not.toMatch(/paddingHorizontal:\s*pad\b|\{\s*padding:\s*pad\s*[,}]/);
    }
  });

  it('RSA-08: content above the tab bar does not add the bottom inset twice', () => {
    const home = code(read(join(app, 'src/screens/HomeScreen.tsx')));
    expect(home).toMatch(/<AboveBottomBar>[\s\S]*\{productsArea\}[\s\S]*<\/AboveBottomBar>\s*<TabBar/);
  });

  it('RSA-09: sheets on Android and iOS: edge to edge, their own SafeAreaProvider, all orientations, height-limited', () => {
    const fb = code(read(join(app, 'src/ui/kit/feedback.tsx')));
    expect(fb).toMatch(/<Modal[^>]*statusBarTranslucent[^>]*navigationBarTranslucent[^>]*supportedOrientations=\{SHEET_ORIENTATIONS\}/);
    expect(fb).toMatch(/<SafeAreaProvider>\s*<SheetBody/);
    expect(fb).toMatch(/SHEET_ORIENTATIONS = \['portrait', 'landscape', 'landscape-left', 'landscape-right'\]/);
    expect(fb).toMatch(/maxHeight: sheetMaxHeight\(height, insets, space\.md\)/);
    expect(fb).toMatch(/sheetMaxWidth\(layout\)/);
    // The toast clears side cut-outs and, where it touches the bottom edge, the bottom inset
    expect(fb).toMatch(/left: space\.md \+ insets\.left, right: space\.md \+ insets\.right, bottom: bottomPadding\(space\.lg, insets, touchesBottom\)/);
  });
});

describe('Responsive layouts (Stage 1C-3.5)', () => {
  it('RSP-01 (D-1, D-2): the product list uses the column rule, rebuilds on a change, and returns to the first visible product', () => {
    const list = code(read(join(app, 'src/screens/products/ProductListScreen.tsx')));
    expect(list).toMatch(/const columns = productColumns\(layout\)/);
    expect(list).toMatch(/key=\{`columns-\$\{columns\}`\}/);
    expect(list).toMatch(/numColumns=\{columns\}/);
    expect(list).toMatch(/onViewableItemsChanged=\{onViewableItemsChanged\}/);
    expect(list).toMatch(/restoreRow\(/);
    expect(list).toMatch(/scrollToIndex\(\{ index: row, animated: false, viewPosition: 0 \}\)/);
    expect(list).toMatch(/onScrollToIndexFailed=/);
  });

  it('RSP-02 (D-1): two panes come only from allowsTwoPanes; the tree is the same in one and two panes (no remount on rotation)', () => {
    const area = code(read(join(app, 'src/screens/products/ProductsArea.tsx')));
    expect(area).toMatch(/const twoPanes = allowsTwoPanes\(layout\)/);
    expect(area).toMatch(/paneView\(stack, twoPanes\)/);
    expect(area).toMatch(/openProduct\(stack, id, twoPanes\)/);
    // The list and the stack area are always rendered; only their styles change
    expect(area).not.toMatch(/twoPanes \?\s*\(/);
    expect(area).not.toMatch(/view\.list \?\s*\(/);
  });

  it('RSP-03: Today and Details use their layout rules; short screens get the smaller hero', () => {
    const home = code(read(join(app, 'src/screens/HomeScreen.tsx')));
    expect(home).toMatch(/todayLayout\(layout\)/);
    expect(home).toMatch(/shape\.columns === 2/);
    expect(home).toMatch(/shape\.compactHero \? 'displaySmall' : 'display'/);
    const det = code(read(join(app, 'src/screens/products/ProductDetailsScreen.tsx')));
    expect(det).toMatch(/detailsLayout\(layout\)/);
    expect(det).toMatch(/shape\.compactHero \? 'displaySmall' : 'display'/);
  });

  it('RSP-04: on short screens the header is one line and the form footer moves into the scrolling content (Save / Cancel reachable with the keyboard)', () => {
    const sc = code(read(join(app, 'src/ui/kit/ScreenScaffold.tsx')));
    expect(sc).toMatch(/const inlineFooter = !!footer && layout\.short/);
    expect(sc).toMatch(/\{inlineFooter \? <View style=\{styles\.inlineFooter\}>\{footer\}<\/View> : null\}/);
    expect(sc).toMatch(/layout\.short \? \(/);
    // Forms keep the keyboard-aware scaffold
    for (const f of ['ProductFormScreen.tsx', 'CostCorrectionScreen.tsx', 'CategoriesScreen.tsx']) {
      expect(code(read(join(app, 'src/screens/products', f))), f).toMatch(/<ScreenScaffold keyboard width="form"/);
    }
  });

  it('RSP-07 (1C-3.5 review fix): on a short screen, Cost correction still shows which product is being corrected', () => {
    const sc = code(read(join(app, 'src/ui/kit/ScreenScaffold.tsx')));
    // The short header keeps the subtitle as one caption line, only where a screen asks for it
    expect(sc).toMatch(/\{layout\.short && keepSubtitleWhenShort && subtitle \? <AppText variant="caption" tone="textSecondary">\{subtitle\}<\/AppText> : null\}/);
    expect(sc).toMatch(/keepSubtitleWhenShort = false/);
    const cost = code(read(join(app, 'src/screens/products/CostCorrectionScreen.tsx')));
    expect(cost).toContain('<ScreenHeader title="Correct cost price" subtitle={product?.name} keepSubtitleWhenShort onBack={onBack} />');
    // The consequential confirmation names the product too
    expect(cost).toContain('title: `Correct the cost price of ${product.name}?`');
    // No other screen changes its short header
    const others = sources.filter((p) => !p.endsWith('CostCorrectionScreen.tsx') && !p.endsWith('ScreenScaffold.tsx'));
    for (const p of others) expect(code(read(p)), p).not.toMatch(/keepSubtitleWhenShort/);
  });

  it('RSP-05: Welcome scrolls, so nothing is cut off on a short screen or at large text sizes', () => {
    const w = code(read(join(app, 'src/screens/WelcomeScreen.tsx')));
    expect(w).toMatch(/<ScrollView/);
    expect(w).toMatch(/layout\.short/);
  });

  it('RSP-06 (D-3): the v1 design-system files are kept', () => {
    for (const f of ['components.tsx', 'surfaces.tsx', 'icons.tsx', 'theme.ts']) expect(existsSync(join(app, 'src/ui', f)), f).toBe(true);
  });
});
