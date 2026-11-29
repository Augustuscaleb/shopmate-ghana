/**
 * Feedback and loading (spec 08 §5.3, §8, §10): bottom Sheet, Toast and Skeleton variants.
 * - Sheet: 20 dp top corners and a grab handle; height-limited and scrollable; never focuses a
 *   field by itself — the proven iPhone price-sheet fix (QPS-D1 – D6), as a reusable component.
 * - Toast: a short success message that fades in and out; under Reduce Motion it simply appears
 *   and disappears. Announced to screen readers.
 * - Skeletons: shaped like the content; they pulse slowly, and are static under Reduce Motion.
 */
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Skeleton } from '../animated';
import { duration, motion } from '../motion';
import { useReducedMotion } from '../useReducedMotion';
import { AppText } from './AppText';
import { IconButton } from './controls';
import { CheckIcon, CloseIcon } from './icons';
import { color, control, radius, space } from './tokens';
import { bottomPadding, sheetMaxHeight, sidePadding } from './insetRules';
import { sheetMaxWidth } from './layoutClass';
import { useInsets, useTouchesBottom } from './useInsets';
import { useLayout } from './useLayout';

/**
 * A bottom sheet. Stage 1C-3.5: the modal is drawn edge to edge on Android (status and navigation
 * bars translucent) and has its own SafeAreaProvider, so the insets measured inside the modal match
 * the area it draws on (the library's advice for modals on Android). The sheet clears the home
 * indicator / navigation bar and side cut-outs, is never taller than the window below the status
 * bar (it scrolls instead, the iPhone fix pattern), and on medium and wider screens it is centred
 * and at most 640 dp wide (plan §6.2).
 */
export function Sheet({ visible, title, subtitle, onClose, children }: {
  visible: boolean; title: string; subtitle?: string; onClose: () => void; children: ReactNode;
}) {
  if (!visible) return null;
  return (
    <Modal transparent animationType="fade" visible onRequestClose={onClose} statusBarTranslucent navigationBarTranslucent supportedOrientations={SHEET_ORIENTATIONS}>
      <SafeAreaProvider>
        <SheetBody title={title} subtitle={subtitle} onClose={onClose}>{children}</SheetBody>
      </SafeAreaProvider>
    </Modal>
  );
}

/** iOS: a modal otherwise allows portrait only, which would rotate the app back while it is open. */
const SHEET_ORIENTATIONS = ['portrait', 'landscape', 'landscape-left', 'landscape-right'] as const;

function SheetBody({ title, subtitle, onClose, children }: { title: string; subtitle?: string; onClose: () => void; children: ReactNode }) {
  const insets = useInsets();
  const layout = useLayout();
  const { height } = useWindowDimensions();
  const widthLimit = sheetMaxWidth(layout);
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.backdrop}>
      <Pressable style={StyleSheet.absoluteFill} accessibilityLabel="Close" onPress={onClose} />
      <View style={[styles.sheet, { maxHeight: sheetMaxHeight(height, insets, space.md) }, widthLimit ? { maxWidth: widthLimit, width: '100%', alignSelf: 'center' } : null]}>
        <ScrollView contentContainerStyle={[styles.sheetContent, sidePadding(space.lg, insets), { paddingBottom: bottomPadding(space.xl, insets, true) }]} keyboardShouldPersistTaps="handled" bounces={false}>
          <View style={styles.handle} />
          <View style={styles.sheetHeader}>
            <View style={styles.flex}>
              <AppText variant="title" accessibilityRole="header">{title}</AppText>
              {subtitle ? <AppText variant="body" tone="textSecondary">{subtitle}</AppText> : null}
            </View>
            <IconButton icon={CloseIcon} label="Close" onPress={onClose} />
          </View>
          {children}
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

/** Shows one toast at a time: `show("Milo sachet saved")`, and render `toast` once on the screen. */
export function useToast(): { show: (message: string) => void; toast: ReactNode } {
  const [message, setMessage] = useState<string | null>(null);
  const [key, setKey] = useState(0);
  const show = useCallback((m: string) => { setMessage(m); setKey((k) => k + 1); }, []);
  return { show, toast: message ? <Toast key={key} message={message} onDone={() => setMessage(null)} /> : null };
}

function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  const reduced = useReducedMotion();
  const insets = useInsets();
  const touchesBottom = useTouchesBottom();
  const opacity = useRef(new Animated.Value(reduced ? 1 : 0)).current;
  useEffect(() => {
    const seq = Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: duration(motion.emphasis, reduced), useNativeDriver: true }),
      Animated.delay(2200),
      Animated.timing(opacity, { toValue: 0, duration: duration(motion.standard, reduced), useNativeDriver: true }),
    ]);
    seq.start(({ finished }) => { if (finished) onDone(); });
    return () => seq.stop();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Animated.View pointerEvents="none" style={[styles.toast, { opacity, left: space.md + insets.left, right: space.md + insets.right, bottom: bottomPadding(space.lg, insets, touchesBottom) }]} accessibilityLiveRegion="polite" accessible accessibilityLabel={message}>
      <View style={styles.toastTick}><CheckIcon colour={color.onBrand} size={16} /></View>
      <AppText variant="label" tone="onBrand" style={styles.flex}>{message}</AppText>
    </Animated.View>
  );
}

/** Text lines of placeholder. */
export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <View style={styles.gapXs} accessible accessibilityLabel="Loading">
      {Array.from({ length: lines }, (_, i) => <Skeleton key={i} width={i === lines - 1 ? '60%' : '100%'} height={14} />)}
    </View>
  );
}

/** A list row of placeholder (title, secondary line, value). */
export function SkeletonRow() {
  return (
    <View style={styles.skelRow} accessible accessibilityLabel="Loading">
      <View style={[styles.flex, styles.gapXs]}>
        <Skeleton width="65%" height={16} />
        <Skeleton width="40%" height={14} />
      </View>
      <Skeleton width={64} height={20} />
    </View>
  );
}

/** A figure card of placeholder. */
export function SkeletonStat() {
  return (
    <View style={styles.skelStat} accessible accessibilityLabel="Loading">
      <Skeleton width="50%" height={14} />
      <Skeleton width="70%" height={26} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  gapXs: { gap: space.xs },
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: color.scrim },
  sheet: { backgroundColor: color.surface, borderTopLeftRadius: radius.sheet, borderTopRightRadius: radius.sheet, maxHeight: '100%', overflow: 'hidden' },
  sheetContent: { paddingTop: space.xs, gap: space.md },
  handle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: color.divider, marginBottom: space.xxs },
  sheetHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: space.xs, marginRight: -space.xs },
  toast: { position: 'absolute', flexDirection: 'row', alignItems: 'center', gap: space.sm, backgroundColor: color.textPrimary, borderRadius: radius.md, paddingHorizontal: space.md, paddingVertical: space.sm },
  toastTick: { width: 24, height: 24, borderRadius: 12, backgroundColor: color.brand, alignItems: 'center', justifyContent: 'center' },
  skelRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.md, backgroundColor: color.surface, borderRadius: radius.md, borderWidth: control.hairline, borderColor: color.divider },
  skelStat: { gap: space.xs, padding: space.md, backgroundColor: color.surface, borderRadius: radius.md, borderWidth: control.hairline, borderColor: color.divider },
});
