import { StyleSheet, View } from 'react-native';
import { BrandedScreen, Button, Notice, color } from '../ui/kit';
import { MailIcon } from '../ui/kit/icons';

/** After sign-up, when the account needs its email confirmed (Stage 1C-3.4 on the v2 kit). */
export function CheckEmailScreen({ email, onDone }: { email: string; onDone: () => void }) {
  return (
    <BrandedScreen title="Check your email" subtitle={`We sent a confirmation link to ${email}. Open it on this phone to finish creating your account.`}
      footer={<Button label="Go to log in" kind="secondary" fullWidth onPress={onDone} />}>
      <View style={styles.icon}><MailIcon colour={color.brand} size={32} /></View>
      <Notice text="Can't find it? Check your spam or promotions folder. The link can only be used once." />
    </BrandedScreen>
  );
}

const styles = StyleSheet.create({
  icon: { width: 64, height: 64, borderRadius: 20, backgroundColor: color.successBg, alignItems: 'center', justifyContent: 'center' },
});
