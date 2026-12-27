# Outstanding device checks: Stages 1C-3.3 to 1C-3.5

**Purpose:** one working checklist for the physical device checks still outstanding for the redesign (1C-3.3), sign-in and onboarding (1C-3.4) and responsive layouts (1C-3.5). Prepared 27 Dec 2026. **Every check is NOT TESTED.**

It adds no new requirements. The checks and expected results come from the [Stage 1C-3 plan §8.1](../stages/STAGE-1C-3-PLAN.md) and the [device test log](DEVICE-TEST-LOG.md). There is one exception, **CC-01**, a check proposed for the Cost correction landscape fix in `ba4f0a7`; it is marked as proposed.

**Results are recorded in the device test log, not here.** Report each result as PASS, FAIL (with what you saw), BLOCKED (with the reason) or NOT TESTED. Only owner-reported results are recorded, and nothing is marked PASS without your report.

## 1. Before you start

| Item | What to do |
|---|---|
| Code | Pull the branch `claude/elegant-babbage-a2rfd2` (latest `e7f3e59` or later), then run `npm ci --prefix app` so the safe-area package and the patched tooling are installed |
| App on the phones | **Expo Go on both phones.** Don't use the installed A06 development build: it lacks `react-native-safe-area-context`, so this code won't start in it. A new development build needs your separate approval |
| Backend | Your local Supabase stack on the computer (`npm run db:start`). **No reset.** Your local `supabase/config.toml` change stays as it is |
| Data | Fictitious data only. At least 35 products for RD-14, ORI-07 and the landscape grid: `scripts/seed-local-products.mjs` (dry run first; see the script's header) |
| Phones | Samsung Galaxy A06 (Android 16) and iPhone 13 Pro Max, on the same Wi-Fi as the computer |
| Accessibility settings to hand | Font size (about 130 % and the largest), Remove animations (A06) / Reduce Motion (iPhone), TalkBack / VoiceOver |
| Expo Go and rotation | Whether Expo Go follows the app's new orientation setting is itself to be confirmed. If a phone won't rotate the app, record all ORI checks as **BLOCKED** for that phone, with the reason |

**What Expo Go results count as:** early evidence. The final A06 orientation and safe-area evidence needs the new Android development build. The final iPhone evidence needs an iOS build (decision B-2). These are Stage 1C-3 checks, not G2 tests. For G2, phone runs count only on the Android development build against the development cloud project, after cloud batch B1 has passed (Stage 1D plan, decision B-8, 27 Dec 2026).

## 2. Suggested order (about 2–3 hours for both phones)

1. **1C-3.4 journey first** (section 3): it creates a fresh fictitious account and shop.
2. Seed 35 products into that shop.
3. **1C-3.3** (section 4) in portrait.
4. **1C-3.5** (section 5): measurements, then landscape.
5. Tablets (section 6) only if a tablet or iPad is available.

## 3. Stage 1C-3.4: sign-in and onboarding (re-checks on the new design)

| ID | Steps | Expected | A06 | iPhone |
|---|---|---|---|---|
| TC-DEV 1 – 11 | Welcome → Sign up (weak password first, then a strong one) → confirm the email → Log in with a wrong then the right password → Shop setup (an invalid phone number first) → Home → close the app fully and reopen → Log out → Log in again | Each step works; clear error messages; same shop and device after logging in again | NOT TESTED | NOT TESTED |
| SIO-D1 | Use Show / Hide on Log in, Sign up and Set new password, with TalkBack / VoiceOver on | The password shows and hides; it is read as "Show password" / "Hide password" | NOT TESTED | NOT TESTED |
| SIO-D2 | Shop setup: pick a type of shop, then another | One selected at a time, with a tick; announced as "radio", "checked" | NOT TESTED | NOT TESTED |
| SIO-D3 | Largest text size on Welcome, Log in, Sign up and Shop setup; type in each field | Nothing cut off; the keyboard never hides the field being typed in | NOT TESTED | NOT TESTED |
| D1-01 | Look at the tab bar | Five tabs: Today · Sell · Products · Customers · More, each with an icon and a word | NOT TESTED | NOT TESTED |
| D1-02 | Open Sell and Customers | Their "coming later" text and a working Back to Today | NOT TESTED | NOT TESTED |
| D1-03 | Switch tabs; press tiles and buttons | Selected tab shows the tinted pill and bold green label; press feedback | NOT TESTED | NOT TESTED |
| D1-04 | Font size about 130 % | All tab labels fit and are readable | NOT TESTED | NOT TESTED |
| D1-05 | Open Today fresh; pull to refresh | Loading skeleton, then figures; refresh reloads | NOT TESTED | NOT TESTED |
| D1-06 | Remove animations / Reduce Motion on | No fades, press shrink or pulsing | NOT TESTED | NOT TESTED |
| D1-07 | Change that setting while the app is open, and while it is in the background | Animations follow the setting each time | NOT TESTED | NOT TESTED |
| D1-08 | Turn on Airplane mode, then refresh Today | Offline banner appears; none while online | NOT TESTED | NOT TESTED |
| D1-09 | Reconnect and pull to refresh | Banner clears; figures load | NOT TESTED | NOT TESTED |
| D1-10 | Android Back: on the avatar panel; from another tab; on Today | Closes the panel; returns to Today; leaves the app | NOT TESTED | n/a (no system Back) |
| D1-11 | More → Log out; log in again | Back to Welcome; same shop and device afterwards | NOT TESTED | NOT TESTED |
| D1-12 | Close the app completely and reopen it, 3 times (known issue KI-1) | Today each time, still logged in | NOT TESTED | NOT TESTED |

## 4. Stage 1C-3.3: Today, navigation and Products (portrait)

| ID | Steps | Expected | A06 | iPhone |
|---|---|---|---|---|
| RD-01 | Open the app and look at Today | Light header with the ShopMate mark, greeting, shop name, date, reference and Pilot tags; revenue card with the gold edge; three figure tiles; quick actions as calm cards; recent activity. No large green blocks | NOT TESTED | NOT TESTED |
| RD-02 | Pull to refresh; tap the Products tile; tap each quick action | Spinner and "Updated hh:mm"; Products opens the list; Add a product opens the form; Record a sale and View reports open their previews | NOT TESTED | NOT TESTED |
| RD-03 | Every tab, then system Back (A06) | Selected tab green with a tinted pill and a word; Back steps back as before | NOT TESTED | NOT TESTED |
| RD-04 | More tab, then the avatar on Today | Shop details, the Later list and Log out on light cards; the avatar opens Shop and account, with Back | NOT TESTED | NOT TESTED |
| RD-05 | Products: search, category chips, Sort, Archived, scroll, pull to refresh | Search with Clear; chips tick when selected; rows show name, category, unit, price and a stock badge with a word | NOT TESTED | NOT TESTED |
| RD-06 | "Change price" on a row; tap the field; save; also close with Cancel, Close and the backdrop | GH₵ prefix; no keyboard by itself; stays in view with the keyboard (iPhone fix); saves as before | NOT TESTED | NOT TESTED |
| RD-07 | Open Details; tap ⓘ; tap the pencil; Back | Pencil top-right; price card; figure cards with the four cost states; Edit opens the form; Back returns | NOT TESTED | NOT TESTED |
| RD-08 | Archive a product from Details, then Restore it | Archive asks first; Restore happens at once, with a short message | NOT TESTED | NOT TESTED |
| RD-09 | Add a product, then edit one; type a wrong price | GH₵ prefix; Save bar above the keyboard; red errors with an icon; typing kept; after Add, the new product's Details opens | NOT TESTED | NOT TESTED |
| RD-10 | Correct cost price from Details: cost and reason; Save correction | Confirmation names the product and shows the new cost per unit and the stock value before and after; Cancel sends nothing; confirming saves | NOT TESTED | NOT TESTED |
| RD-11 | Categories: add, rename, archive, restore | Archive asks first; restore at once; messages as before | NOT TESTED | NOT TESTED |
| RD-12 | About 130 %, then the largest text: Today, tab bar, list, Details, form, sheet | Nothing cut off; tab labels wrap and the bar grows; tiles stack | NOT TESTED | NOT TESTED |
| RD-13 | Remove animations / Reduce Motion on | Nothing fades, scales or pulses; toasts simply appear and disappear | NOT TESTED | NOT TESTED |
| RD-14 | A06 with 35+ products: scroll the list, open Details, open the sheet | Smooth, no visible stutter; first load not slower than before | NOT TESTED | n/a |

## 5. Stage 1C-3.5: portrait, landscape and safe areas

**Measurements first:** More → Component gallery → "This screen". Record the size in dp and the safe-area insets (top / right / bottom / left) in both orientations.

| Device | Portrait (w × h; t / r / b / l) | Landscape (w × h; t / r / b / l) | "Laid out as" (both) |
|---|---|---|---|
| Galaxy A06 | | | |
| iPhone 13 Pro Max | | | |

| ID | Steps | Expected | A06 | iPhone |
|---|---|---|---|---|
| ORI-P | Portrait: go through every screen used above | As after 1C-3.4: headers clear the status bar; the tab bar clears the navigation bar / home indicator | NOT TESTED | NOT TESTED |
| ORI-01 | Rotate to landscape on the Products list | Two-column grid; one-line header; nothing cut off | NOT TESTED | NOT TESTED |
| ORI-02 | Rotate on Product Details | Same product; everything reachable by scrolling | NOT TESTED | NOT TESTED |
| ORI-03 | Type in the Edit form; rotate both ways | Typing kept; Save / Cancel reachable | NOT TESTED | NOT TESTED |
| ORI-04 | Quick price sheet: rotate with and without the keyboard | Sheet usable; typed price kept; on the iPhone the sheet stays sideways | NOT TESTED | NOT TESTED |
| ORI-05 | Landscape with the keyboard open on a form | Focused field visible; Save / Cancel at the end of the form, reachable by scrolling | NOT TESTED | NOT TESTED |
| ORI-06 | Landscape, both directions: look at the camera cut-out / Dynamic Island, navigation bar and home indicator | No text or button under them | NOT TESTED | NOT TESTED |
| ORI-07 | Scroll and filter the list, then rotate | The same products in view; search, filters and sort kept | NOT TESTED | NOT TESTED |
| ORI-08 | About 130 % and the largest text, in landscape | Readable; nothing clipped; tab labels in full; sheets scroll | NOT TESTED | NOT TESTED |
| ORI-09 | Remove animations / Reduce Motion on, then rotate | No fades or scaling; layout still adapts | NOT TESTED | NOT TESTED |
| ORI-10 | Rotate 10 times on Details and on Edit | No crash; no lost state; no burst of refreshes | NOT TESTED | NOT TESTED |
| CC-01 *(proposed)* | Landscape: Details → Correct cost price; then save a correction | The header stays one line, with the **product name shown underneath** as a caption; the confirmation reads "Correct the cost price of *product name*?" | NOT TESTED | NOT TESTED |

## 6. Tablets (TAB-01 – TAB-12): only if a tablet or iPad is available

No tablet has been reported as available, so these stay **NOT TESTED**. The two-pane layout (list beside Details) only appears on tablet-sized screens. Steps: [Stage 1C-3 plan §8.1](../stages/STAGE-1C-3-PLAN.md), "TAB". In short:
- portrait and landscape layouts (TAB-01, 02, 10);
- selecting products in two panes, and Back clearing the selection first (TAB-03, 04);
- Edit from the Details pane (TAB-05);
- rotating with a selection, and typing kept (TAB-06, 07);
- split screen (TAB-08);
- the keyboard (TAB-09);
- text size and reduced motion (TAB-11, 12).

## 7. Still needs a separately approved build (not part of this checklist)

- Final A06 orientation and safe-area evidence.
- A06 performance on the installed build.
- The KI-1 cold start on the installed build.
- The build's Android target SDK.
- The iPhone and iPad final checks (B-2).
