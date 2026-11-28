/**
 * Stage 1C-3.4 sign-in and onboarding on the v2 kit: static guards on the screen sources. The app
 * has no React Native renderer in its tests, so the look and the taps need the device checks
 * (D1-01 – D1-12, the TC-DEV journey); these keep the security behaviour and the redesign rules
 * from slipping. The auth rules themselves are unit-tested in app/src/auth/*.test.ts.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const src = (p: string) => readFileSync(join(__dirname, '../app/src', p), 'utf8');
const login = src('screens/LogInScreen.tsx');
const signup = src('screens/SignUpScreen.tsx');
const setpw = src('screens/SetNewPasswordScreen.tsx');
const shop = src('screens/ShopSetupScreen.tsx');
const root = src('AppRoot.tsx');
const field = src('ui/kit/TextField.tsx');
const chip = src('ui/kit/surfaces.tsx');

describe('Sign-in and onboarding (Stage 1C-3.4)', () => {
  it('SIO-01: log in and password reset make the same Supabase calls as before (SEC-03: no hint which emails exist)', () => {
    expect(login).toContain('await client.auth.signInWithPassword({ email: email.trim(), password });');
    expect(login).toContain('await client.auth.resetPasswordForEmail(email.trim(), { redirectTo: RESET_PASSWORD_URL });');
    // The reset message is the same whether or not the email has an account
    expect(login).toContain("const text = error && /network|fetch|rate|429/i.test(`${error.message} ${error.status ?? ''}`) ? authErrorMessage(error, 'reset') : MSG.resetSent;");
    expect(login).toContain("authErrorMessage(error, 'login')");
  });

  it('SIO-02: sign-up keeps the password policy, the confirmation redirect and the name in the profile', () => {
    expect(signup).toContain('const pw = checkPassword(password, email);');
    expect(signup).toContain("options: { data: { full_name: fullName.trim() }, emailRedirectTo: AUTH_CALLBACK_URL },");
    expect(signup).toContain('if (!data.session) onNeedsEmailConfirmation(email.trim());');
  });

  it('SIO-03: setting a new password keeps the policy check and updateUser; shop setup keeps validation and create', () => {
    expect(setpw).toContain('const pw = checkPassword(password, email);');
    expect(setpw).toContain('await client.auth.updateUser({ password });');
    expect(shop).toContain('const e = validateShop(input);');
    expect(shop).toContain('onCreated(await account.createMyBusiness(input));');
  });

  it('SIO-04: password fields hide what is typed, with a Show / Hide action that keeps a 48 dp target', () => {
    for (const s of [login, signup, setpw]) expect(s).toMatch(/<TextField label="(Password|New password)"[^>]*\bpassword\b/);
    expect(field).toContain('secureTextEntry={password && !shown}');
    expect(field).toContain("accessibilityLabel={shown ? 'Hide password' : 'Show password'}");
    expect(field).toMatch(/show: \{ minHeight: 48,/);
  });

  it('SIO-05: autocorrect is off by default in every kit text field (as in the v1 field), so emails, names and prices stay as typed', () => {
    expect(field).toMatch(/autoCorrect = false/);
    expect(field).toContain('autoCorrect={autoCorrect}');
  });

  it('SIO-06: the type of shop is a radio group: each chip is announced as a radio and checked when selected', () => {
    expect(shop).toContain('accessibilityRole="radiogroup"');
    expect(shop).toMatch(/<Chip key=\{o\.value\} role="radio"/);
    expect(chip).toContain("accessibilityState={role === 'radio' ? { checked: selected, selected } : { selected }}");
  });

  it('SIO-07: the start-up loading states and the error screens are branded, with their messages unchanged', () => {
    expect(root).toContain('<BrandedLoading message="Opening ShopMate…" />');
    expect(root).toContain('<BrandedLoading message="Getting your shop ready…" />');
    expect(root).toContain('<BrandedScreen title="Link problem"');
    expect(root).toContain('<BrandedScreen title="Can\'t connect"');
    expect(root).not.toMatch(/ui\/components'/);
  });

  it('SIO-08: Back is top-left on log in, reset and sign-up; one large primary action per screen (B-4)', () => {
    expect(login).toContain('backLabel="Back to log in"');
    expect(login).toMatch(/<BrandedScreen title="Log in"[^>]*onBack=\{onBack\}/);
    expect(signup).toMatch(/<BrandedScreen title="Create your account"[^>]*onBack=\{onBack\}/);
    for (const s of [login, signup, setpw, shop]) {
      const large = s.match(/size="large"/g) ?? [];
      // Log in has two modes (log in, reset), each with one large primary action
      expect(large.length, s.slice(0, 60)).toBeLessThanOrEqual(s === login ? 2 : 1);
    }
  });
});
