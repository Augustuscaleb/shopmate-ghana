/**
 * The Products tab: a small stack of screens (navigation/productsStack.ts). The list stays mounted
 * underneath the other screens (and every screen stays mounted while another is on top of it), so
 * search, filters, scroll position and typed form input survive opening another screen; after a save it reloads from the server and shows a short success message.
 * The stack itself is owned by HomeScreen so Android Back can pop it.
 *
 * Stage 1C-3.1 (plan §5.2): a list row opens Product Details; Details opens the edit form, the
 * quick price sheet and "Correct cost price"; saving or cancelling returns to Details; after Add,
 * the new product's Details opens (A-1).
 *
 * Stage 1C-3.5 (plan §6.2, D-1): on tablet-sized screens (expanded and not short) the list and
 * Details sit side by side, the list about 40 % wide; Back clears the selection first. Phones never
 * get two panes. The screens are always laid out in the same tree, so rotating between one and two
 * panes keeps the selected product, typed text, search, filters, sort and scroll position.
 */
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, EmptyState, PaneEdges, allowsTwoPanes, color, listPaneWidth, space, topPadding, useInsets, useLayout } from '../../ui/kit';
import { BoxIcon } from '../../ui/kit/icons';
import { afterFormSaved, current, openProduct, paneView, pop, push, showsNotice, type ProductsStack } from '../../navigation/productsStack';
import type { ProductsService } from '../../services/products';
import { ProductListScreen } from './ProductListScreen';
import { ProductFormScreen } from './ProductFormScreen';
import { ProductDetailsScreen } from './ProductDetailsScreen';
import { CategoriesScreen } from './CategoriesScreen';
import { CostCorrectionScreen } from './CostCorrectionScreen';

export function ProductsArea({ businessId, products, stack, onStackChange, visible }: {
  businessId: string;
  /** The Products tab is selected (increment 2b: hidden screens don't refresh until shown). */
  visible: boolean;
  products: ProductsService;
  stack: ProductsStack;
  onStackChange: (stack: ProductsStack) => void;
}) {
  const [notice, setNotice] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const route = current(stack);
  const layout = useLayout();
  const insets = useInsets();
  const twoPanes = allowsTwoPanes(layout);
  const view = paneView(stack, twoPanes);
  const selectedId = twoPanes && route.name === 'detail' ? route.productId : null;
  const back = () => onStackChange(pop(stack) ?? stack);
  const go = (r: Parameters<typeof push>[1]) => onStackChange(push(stack, r));
  /** A change was saved on this tab: every screen of the tab reloads (in place, keeping typing and position). */
  const changed = () => setRefreshKey((k) => k + 1);
  /** After a save on the form: back to Details (or a new product's Details, A-1), with the message there. */
  const formSaved = (message: string, productId: string) => {
    changed();
    const next = afterFormSaved(stack, productId);
    if (showsNotice(current(next))) setNotice(message);
    onStackChange(next);
  };
  /** After a cost correction: back to the screen it was opened from (Details or the form). */
  const savedBack = (message: string) => {
    changed();
    const prev = pop(stack) ?? stack;
    if (showsNotice(current(prev))) setNotice(message);
    onStackChange(prev);
  };

  return (
    <View style={styles.row}>
      <View style={[view.listAsPane ? [styles.listPane, { width: listPaneWidth(layout.dp.width) }] : styles.root, !view.list && styles.hidden]}
        importantForAccessibility={view.list ? 'auto' : 'no-hide-descendants'}>
        <PaneEdges right={!view.listAsPane}>
          <ProductListScreen businessId={businessId} products={products} refreshKey={refreshKey} visible={visible && view.list} selectedId={selectedId}
            onAdd={() => go({ name: 'add' })} onOpen={(id) => onStackChange(openProduct(stack, id, twoPanes))}
            onManageCategories={() => go({ name: 'categories' })} notice={route.name === 'list' ? notice : null} onNoticeShown={() => setNotice(null)} />
        </PaneEdges>
      </View>
      <View style={[styles.root, !view.stack && styles.hidden]} importantForAccessibility={view.stack ? 'auto' : 'no-hide-descendants'}>
        <PaneEdges left={!view.listAsPane}>
          {view.placeholder ? (
            <View style={[styles.placeholder, { paddingTop: topPadding(space.xl, insets) }]}>
              <EmptyState icon={BoxIcon} title="Choose a product" body="Its details appear here, beside your list." />
              <AppText variant="caption" tone="textSecondary" align="center">Tap a product on the left.</AppText>
            </View>
          ) : null}
          {stack.slice(1).map((r, i) => {
            const top = i === stack.length - 2;
            const key = `${i}-${r.name}-${'productId' in r ? r.productId : ''}`;
            return (
              <View key={key} style={[styles.root, !top && styles.hidden]} importantForAccessibility={top ? 'auto' : 'no-hide-descendants'}>
                {r.name === 'detail' ? (
                  <ProductDetailsScreen productId={r.productId} visible={visible && top} businessId={businessId} products={products} refreshKey={refreshKey}
                    notice={top ? notice : null} onNoticeShown={() => setNotice(null)} onBack={back} onBackToList={() => go({ name: 'list' })}
                    onEdit={(id) => go({ name: 'edit', productId: id })} onCorrectCost={(id) => go({ name: 'cost', productId: id })} onChanged={changed} />
                ) : r.name === 'add' || r.name === 'edit' ? (
                  <ProductFormScreen mode={r.name} visible={visible && top} productId={r.name === 'edit' ? r.productId : undefined} businessId={businessId} products={products}
                    refreshKey={refreshKey} onBack={back} onSaved={formSaved}
                    onCorrectCost={(id) => go({ name: 'cost', productId: id })} onManageCategories={() => go({ name: 'categories' })} />
                ) : r.name === 'categories' ? (
                  <CategoriesScreen visible={visible && top} businessId={businessId} products={products} onBack={back} onChanged={changed} />
                ) : r.name === 'cost' ? (
                  <CostCorrectionScreen visible={visible && top} productId={r.productId} businessId={businessId} products={products} onBack={back} onSaved={savedBack} />
                ) : null}
              </View>
            );
          })}
        </PaneEdges>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flex: 1, flexDirection: 'row', backgroundColor: color.bg },
  root: { flex: 1, backgroundColor: color.bg },
  listPane: { borderRightWidth: StyleSheet.hairlineWidth, borderRightColor: color.divider },
  placeholder: { flex: 1, justifyContent: 'center', paddingHorizontal: space.lg, gap: space.xs },
  hidden: { display: 'none' },
});
