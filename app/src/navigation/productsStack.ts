/**
 * Screens inside the Products tab (S-30 – S-32, S-37 Product detail, owner-approved category
 * management, set_cost). A small stack: the list is always at the bottom; Android Back pops one
 * screen.
 *
 * Stage 1C-3.1 (plan §5.2): a list row opens Product Details (`detail`); Details opens the edit
 * form; saving or cancelling the form returns to Details; after a new product is added, its
 * Details replaces the add form (owner decision A-1).
 */
export type ProductsRoute =
  | { name: 'list' }
  | { name: 'detail'; productId: string }
  | { name: 'add' }
  | { name: 'edit'; productId: string }
  | { name: 'categories' }
  | { name: 'cost'; productId: string };

export type ProductsStack = readonly ProductsRoute[];

export const PRODUCTS_HOME: ProductsStack = [{ name: 'list' }];

export function push(stack: ProductsStack, route: ProductsRoute): ProductsStack {
  if (route.name === 'list') return PRODUCTS_HOME;
  return [...stack, route];
}

/** Back inside the tab: the previous screen, or null when already on the list. */
export function pop(stack: ProductsStack): ProductsStack | null {
  return stack.length > 1 ? stack.slice(0, -1) : null;
}

export function current(stack: ProductsStack): ProductsRoute {
  return stack[stack.length - 1] ?? { name: 'list' };
}

/**
 * Where a successful save on the product form (add, edit, archive or restore) goes (plan §5.2):
 * - a new product (A-1): its Details replaces the add form, so Back from Details goes to where
 *   Add was opened from (the list);
 * - an edit, archive or restore opened from Details: back to that Details (it reloads);
 * - otherwise: the list.
 */
export function afterFormSaved(stack: ProductsStack, savedProductId?: string): ProductsStack {
  const top = current(stack);
  if (top.name === 'add' && savedProductId) return [...stack.slice(0, -1), { name: 'detail', productId: savedProductId }];
  const previous = pop(stack);
  if (previous && current(previous).name === 'detail') return previous;
  return PRODUCTS_HOME;
}

/** The screen a success message should be shown on, if it can show one (the list or Details). */
export function showsNotice(route: ProductsRoute): boolean {
  return route.name === 'list' || route.name === 'detail';
}

/**
 * Stage 1C-3.5 (plan §6.2): opening a product from the list. In the two-pane tablet layout,
 * choosing another product replaces the one shown beside the list, so Back clears the selection
 * in one step instead of walking back through every product looked at.
 */
export function openProduct(stack: ProductsStack, productId: string, twoPanes: boolean): ProductsStack {
  const top = current(stack);
  if (twoPanes && top.name === 'detail') return [...stack.slice(0, -1), { name: 'detail', productId }];
  return push(stack, { name: 'detail', productId });
}

export type PaneView = {
  /** The list is on screen (full width, or as the left pane). */
  list: boolean;
  /** The list is the narrow left pane, beside Details or the "choose a product" placeholder. */
  listAsPane: boolean;
  /** The area for the screens above the list (Details, forms, categories, cost) is on screen. */
  stack: boolean;
  /** Two panes and nothing selected yet: the right pane invites a choice. */
  placeholder: boolean;
};

/**
 * What the Products tab shows (plan §6.2; owner decision D-1). Phones never get two panes. In two
 * panes the list sits beside Details; forms, categories and cost correction open full screen
 * (plan: "Edit opens full screen or a centred sheet"). The screens stay mounted either way, so a
 * rotation between one and two panes keeps typed text and positions.
 */
export function paneView(stack: ProductsStack, twoPanes: boolean): PaneView {
  const top = current(stack).name;
  if (!twoPanes) return { list: top === 'list', listAsPane: false, stack: top !== 'list', placeholder: false };
  const beside = top === 'list' || top === 'detail';
  return { list: beside, listAsPane: beside, stack: true, placeholder: top === 'list' };
}
