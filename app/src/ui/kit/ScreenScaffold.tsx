/**
 * Screen scaffold (spec 08 §5.3, §6): the light header (V-2: `headerBg` with an ink title; green
 * kept for actions), Back top-left (always with the word), an optional compact action top-right
 * (the B-3 pattern, e.g. the Edit pencil), the "Updated" line, banners, and a scrolling content
 * area with a maximum width, centred on wider screens. Padding follows the width class; on a
 * short (sideways) screen the header tightens. Text is never capped: titles wrap.
 * Stage 1C-3.5: real safe-area insets (S-1). The header clears the status bar, notch or Dynamic
 * Island; content and the footer clear a left or right cut-out in landscape, and, when the screen
 * touches the bottom edge (no tab bar below), the navigation bar or home indicator.
 */
import type { ReactElement, ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View, type RefreshControlProps } from 'react-native';
import { AppText } from './AppText';
import { BackIcon } from './icons';
import { color, control, maxWidth, screenPadding, space } from './tokens';
import { bottomPadding, sidePadding, topPadding } from './insetRules';
import { useInsets, useTouchesBottom } from './useInsets';
import { useLayout } from './useLayout';

/** Back, always top-left and always with the word (spec 08 §5.2, §12). */
export function BackButton({ onPress, accessibilityLabel = 'Back' }: { onPress: () => void; accessibilityLabel?: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress} hitSlop={4}
      style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
      <BackIcon colour={color.brand} size={20} />
      <AppText variant="label" tone="brand">Back</AppText>
    </Pressable>
  );
}

export function ScreenHeader({ title, subtitle, onBack, action, children, keepSubtitleWhenShort = false }: {
  title: string; subtitle?: string; onBack?: () => void; action?: ReactNode; children?: ReactNode;
  /**
   * On a short (sideways) screen the subtitle is normally left out. Set this only where the
   * subtitle identifies what is being changed (e.g. the product on Cost correction): it then stays
   * as one caption line under the title row.
   */
  keepSubtitleWhenShort?: boolean;
}) {
  const layout = useLayout();
  const insets = useInsets();
  const pad = screenPadding[layout.width];
  return (
    <View style={[styles.header, sidePadding(pad, insets), { paddingTop: topPadding(layout.short ? space.xxs : space.xs, insets), paddingBottom: layout.short ? space.sm : space.md }]}>
      {layout.short ? (
        // Short (sideways) screen, plan §6.1: one line: Back, the title and the action; the subtitle is left out
        <View style={styles.topRow}>
          {onBack ? <BackButton onPress={onBack} /> : null}
          <AppText variant="heading" accessibilityRole="header" style={styles.shortTitle}>{title}</AppText>
          {action}
        </View>
      ) : (
        <>
          {onBack || action ? (
            <View style={styles.topRow}>
              {onBack ? <BackButton onPress={onBack} /> : <View />}
              {action}
            </View>
          ) : null}
          <AppText variant="title" accessibilityRole="header">{title}</AppText>
          {subtitle ? <AppText variant="body" tone="textSecondary">{subtitle}</AppText> : null}
        </>
      )}
      {layout.short && keepSubtitleWhenShort && subtitle ? <AppText variant="caption" tone="textSecondary">{subtitle}</AppText> : null}
      {children}
    </View>
  );
}

export function ScreenScaffold({ header, banners, children, width = 'content', footer, keyboard = false, refreshControl }: {
  header: ReactNode;
  banners?: ReactNode;
  children: ReactNode;
  /** "form" for forms and sheets (at most 640 dp); "content" for other screens (720 dp). */
  width?: 'content' | 'form';
  /** A bar under the content (e.g. Save on forms); with `keyboard` it stays above the keyboard. */
  footer?: ReactNode;
  /** A screen with fields: on iPhone the content and footer move up with the keyboard. */
  keyboard?: boolean;
  refreshControl?: ReactElement<RefreshControlProps>;
}) {
  const layout = useLayout();
  const insets = useInsets();
  const touchesBottom = useTouchesBottom();
  const pad = screenPadding[layout.width];
  // Stage 1C-3.5: on a short (sideways) screen the keyboard leaves little room, so the footer
  // (Save / Cancel) moves to the end of the scrolling content, where it can always be reached by
  // scrolling, instead of a fixed bar that, with the header, would hide the field being typed in.
  const inlineFooter = !!footer && layout.short;
  const fixedFooter = !!footer && !layout.short;
  const body = (
    <>
      <ScrollView contentContainerStyle={[styles.scroll, sidePadding(pad, insets), { paddingTop: pad, paddingBottom: bottomPadding(space.xxl, insets, touchesBottom && !fixedFooter) }]} keyboardShouldPersistTaps="handled" refreshControl={refreshControl}>
        <View style={[styles.column, { maxWidth: maxWidth[width] }]}>
          {banners}
          {children}
          {inlineFooter ? <View style={styles.inlineFooter}>{footer}</View> : null}
        </View>
      </ScrollView>
      {fixedFooter ? <View style={[styles.footer, sidePadding(pad, insets), { paddingBottom: bottomPadding(space.sm, insets, touchesBottom) }]}><View style={[styles.column, { maxWidth: maxWidth[width] }]}>{footer}</View></View> : null}
    </>
  );
  return (
    <View style={styles.root}>
      {header}
      {keyboard ? <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>{body}</KeyboardAvoidingView> : body}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bg },
  flex: { flex: 1 },
  header: { backgroundColor: color.headerBg, gap: space.xxs, borderBottomWidth: control.hairline, borderBottomColor: color.divider },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: space.xs, minHeight: control.touchTarget },
  shortTitle: { flex: 1, flexShrink: 1 },
  back: { flexDirection: 'row', alignItems: 'center', gap: space.xxs, minHeight: control.touchTarget, paddingRight: space.sm, marginLeft: -space.xxs },
  pressed: { opacity: 0.6 },
  scroll: { flexGrow: 1 },
  column: { width: '100%', alignSelf: 'center', gap: space.md },
  inlineFooter: { marginTop: space.sm, paddingTop: space.md, borderTopWidth: control.hairline, borderTopColor: color.divider },
  footer: { backgroundColor: color.surface, borderTopWidth: control.hairline, borderTopColor: color.divider, paddingVertical: space.sm },
});
