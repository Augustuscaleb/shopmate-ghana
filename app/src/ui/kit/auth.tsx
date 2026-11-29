/**
 * Layouts for sign-in and onboarding (Stage 1C-3.4): a branded, keyboard-aware screen and a branded
 * loading screen. Warm White background (the approved launch-screen colour, SP-2) with the brand mark,
 * so start-up, sign-in and the first loading state read as one product. The loading screen is also
 * the look-alike fallback that 1C-3.6 uses when the native launch screen hides (§5.4 of the plan).
 * Back is top-left with the word (spec 08 §5.2). Text never has a scaling cap; the column is at most
 * 480 dp wide and centred, so it also suits tablets and wide windows.
 * Stage 1C-3.5: real safe-area insets on all four edges (S-1); these screens have no tab bar.
 */
import type { ReactNode } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { AppText } from './AppText';
import { Brand, BrandMark } from './app';
import { BackButton } from './ScreenScaffold';
import { color, screenPadding, space } from './tokens';
import { bottomPadding, sidePadding, topPadding } from './insetRules';
import { useInsets } from './useInsets';
import { useLayout } from './useLayout';

const AUTH_WIDTH = 480;

export function BrandedScreen({ title, subtitle, onBack, backLabel, children, footer }: {
  title: string;
  subtitle?: string;
  /** Shows Back top-left. */
  onBack?: () => void;
  /** Spoken label for Back when it goes somewhere specific, e.g. "Back to log in". */
  backLabel?: string;
  children?: ReactNode;
  /** Actions under the form (main button, then quieter ones). */
  footer?: ReactNode;
}) {
  const layout = useLayout();
  const insets = useInsets();
  const pad = screenPadding[layout.width];
  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={[styles.scroll, sidePadding(pad, insets), { paddingTop: topPadding(space.xs, insets), paddingBottom: bottomPadding(space.xxl, insets, true) }]} keyboardShouldPersistTaps="handled">
        <View style={styles.column}>
          <View style={styles.top}>
            {onBack ? <BackButton onPress={onBack} accessibilityLabel={backLabel ?? 'Back'} /> : <View />}
            <Brand />
          </View>
          <View style={styles.heading}>
            <AppText variant="title" accessibilityRole="header">{title}</AppText>
            {subtitle ? <AppText variant="body" tone="textSecondary">{subtitle}</AppText> : null}
          </View>
          {children ? <View style={styles.body}>{children}</View> : null}
          {footer ? <View style={styles.footer}>{footer}</View> : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/** The branded loading screen: the mark, one short line, and a spinner. */
export function BrandedLoading({ message }: { message: string }) {
  const insets = useInsets();
  return (
    <View style={[styles.loading, { paddingTop: topPadding(space.lg, insets), paddingBottom: bottomPadding(space.lg, insets, true) }, sidePadding(space.lg, insets)]} accessible accessibilityLabel={message} accessibilityLiveRegion="polite">
      <BrandMark size={72} />
      <AppText variant="body" tone="textSecondary" align="center">{message}</AppText>
      <ActivityIndicator color={color.brand} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bg },
  scroll: { flexGrow: 1 },
  column: { width: '100%', maxWidth: AUTH_WIDTH, alignSelf: 'center', gap: space.lg },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: space.xs, minHeight: 48 },
  heading: { gap: space.xs },
  body: { gap: space.md },
  footer: { gap: space.xs },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.md, padding: space.lg, backgroundColor: color.bg },
});
