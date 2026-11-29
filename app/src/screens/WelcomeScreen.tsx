import { ScrollView, StyleSheet, View } from 'react-native';
import { AppText, BrandMark, Button, bottomPadding, color, sidePadding, space, topPadding, useInsets, useLayout } from '../ui/kit';

/**
 * S-01 Welcome (Stage 1C-3.4 on the v2 kit): the brand mark, the name, the promise, and the two ways in.
 * "Create my shop account" is the screen's one large primary action (B-4).
 * Stage 1C-3.5: real safe-area insets on every edge; it scrolls, and on a short (sideways) screen
 * the mark and the gaps are smaller, so nothing is cut off in landscape or at large text sizes.
 */
export function WelcomeScreen({ onSignUp, onLogIn }: { onSignUp: () => void; onLogIn: () => void }) {
  const layout = useLayout();
  const insets = useInsets();
  return (
    <ScrollView style={styles.root} keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.content, sidePadding(space.lg, insets), { paddingTop: topPadding(space.md, insets), paddingBottom: bottomPadding(space.xl, insets, true) }]}>
      <View style={[styles.column, layout.short && styles.columnShort]}>
        <View style={[styles.hero, layout.short && styles.heroShort]}>
          <BrandMark size={layout.short ? 56 : 88} />
          <AppText variant={layout.short ? 'title' : 'display'} align="center" accessibilityRole="header">
            ShopMate <AppText variant={layout.short ? 'title' : 'display'} tone="brand">Ghana</AppText>
          </AppText>
          <AppText variant="body" tone="textSecondary" align="center">
            Your shop book, on your phone. Record sales, stock, customers who owe you, and see your profit.
          </AppText>
        </View>
        <View style={styles.actions}>
          <Button label="Create my shop account" size="large" fullWidth onPress={onSignUp} />
          <Button label="I already have an account" kind="secondary" fullWidth onPress={onLogIn} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bg },
  content: { flexGrow: 1, justifyContent: 'center' },
  column: { width: '100%', maxWidth: 480, alignSelf: 'center', gap: space.xxl },
  columnShort: { gap: space.lg },
  hero: { alignItems: 'center', gap: space.md },
  heroShort: { gap: space.xs },
  actions: { gap: space.sm },
});
