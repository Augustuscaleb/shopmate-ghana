/**
 * Real safe-area insets (Stage 1C-3.5, decision S-1) from `react-native-safe-area-context`, whose
 * SafeAreaProvider wraps the app (App.tsx). They update on rotation and split screen.
 *
 * `BottomEdge` tells the kit whether content touches the bottom of the screen: screens shown
 * above the tab bar don't (the tab bar clears the navigation bar / home indicator itself), so
 * their footers and toasts don't add the bottom inset twice.
 */
import { createContext, useContext, type ReactNode } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Insets } from './insetRules';

export function useInsets(): Insets {
  const i = useSafeAreaInsets();
  const edges = useContext(PaneEdgesContext);
  return { top: i.top, right: edges.right ? i.right : 0, bottom: i.bottom, left: edges.left ? i.left : 0 };
}

/**
 * Which side edges of the screen this content touches. In the two-pane Products layout the list
 * pane touches only the left edge and Details only the right, so neither adds the other's inset
 * next to the divider.
 */
const PaneEdgesContext = createContext({ left: true, right: true });

export function PaneEdges({ left = true, right = true, children }: { left?: boolean; right?: boolean; children: ReactNode }) {
  return <PaneEdgesContext.Provider value={{ left, right }}>{children}</PaneEdgesContext.Provider>;
}

const BottomEdgeContext = createContext(true);

/** Wraps content that sits above a bar which already clears the bottom inset (the tab bar). */
export function AboveBottomBar({ children }: { children: ReactNode }) {
  return <BottomEdgeContext.Provider value={false}>{children}</BottomEdgeContext.Provider>;
}

/** Whether this content touches the bottom edge of the screen (and so must clear the bottom inset). */
export function useTouchesBottom(): boolean {
  return useContext(BottomEdgeContext);
}
