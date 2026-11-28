import { StyleSheet, View } from 'react-native';
import { AppText, BrandMark, Button, color, space } from '../ui/kit';
import { TOP_INSET } from '../ui/layout';

/**
 * S-01 Welcome (Stage 1C-3.4 on the v2 kit): the brand mark, the name, the promise, and the two ways in.
 * "Create my shop account" is the screen's one large primary action (B-4).
 */
export function WelcomeScreen({ onSignUp, onLogIn }: { onSignUp: () => void; onLogIn: () => void }) {
  return (
    <View style={styles.root}>
      <View style={styles.column}>
        <View style={styles.hero}>
          <BrandMark size={88} />
          <AppText variant="display" align="center" accessibilityRole="header">
            ShopMate <AppText variant="display" tone="brand">Ghana</AppText>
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
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: color.bg, justifyContent: 'center', paddingHorizontal: space.lg, paddingTop: TOP_INSET, paddingBottom: space.xl },
  column: { width: '100%', maxWidth: 480, alignSelf: 'center', gap: space.xxl },
  hero: { alignItems: 'center', gap: space.md },
  actions: { gap: space.sm },
});
