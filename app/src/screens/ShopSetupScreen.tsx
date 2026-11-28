import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, BrandedScreen, Button, Chip, Notice, TextAction, TextField, space } from '../ui/kit';
import { SHOP_TYPES, validateShop, type ShopInput, type ShopType } from '../auth/validation';
import type { AccountService, Business } from '../services/account';

/** S-04 Shop details. Creates the business (owner-only, pilot plan) via create_business. Stage 1C-3.4: on the v2 kit; logic unchanged. */
export function ShopSetupScreen({ account, onCreated, onSignOut }: { account: AccountService; onCreated: (b: Business) => void; onSignOut: () => void }) {
  const [input, setInput] = useState<ShopInput>({ name: '', type: '', town: '', phone: '' });
  const [errors, setErrors] = useState<ReturnType<typeof validateShop>>({});
  const [formError, setFormError] = useState<string>();
  const [busy, setBusy] = useState(false);
  const set = (k: keyof ShopInput) => (v: string) => setInput((s) => ({ ...s, [k]: v }));

  async function submit() {
    const e = validateShop(input);
    setErrors(e);
    setFormError(undefined);
    if (Object.keys(e).length) return;
    setBusy(true);
    try {
      onCreated(await account.createMyBusiness(input));
    } catch {
      setFormError('We couldn\'t save your shop. Check your internet connection and try again. Your details are still here.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <BrandedScreen title="Your shop" subtitle="Tell us about your shop. You can change these details later."
      footer={(
        <>
          <Button label="Save my shop" size="large" fullWidth onPress={submit} busy={busy} />
          <TextAction label="Log out" onPress={onSignOut} />
        </>
      )}>
      <TextField label="Shop name" value={input.name} onChangeText={set('name')} error={errors.name} autoCapitalize="words" />
      <View style={styles.group} accessibilityRole="radiogroup" accessibilityLabel="Type of shop">
        <AppText variant="label">Type of shop</AppText>
        <View style={styles.chips}>
          {SHOP_TYPES.map((o) => (
            <Chip key={o.value} role="radio" label={o.label} selected={input.type === o.value} onPress={() => set('type')(o.value as ShopType)} />
          ))}
        </View>
        {errors.type ? <AppText variant="caption" tone="danger" accessibilityLiveRegion="polite">{errors.type}</AppText> : null}
      </View>
      <TextField label="Town or area (optional)" value={input.town} onChangeText={set('town')} error={errors.town} autoCapitalize="words" />
      <TextField label="Shop phone (optional)" value={input.phone} onChangeText={set('phone')} error={errors.phone} keyboardType="phone-pad" hint="Shown on receipts, e.g. 0241234567" />
      {formError ? <Notice tone="error" text={formError} /> : null}
    </BrandedScreen>
  );
}

const styles = StyleSheet.create({
  group: { gap: space.xs },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
});
