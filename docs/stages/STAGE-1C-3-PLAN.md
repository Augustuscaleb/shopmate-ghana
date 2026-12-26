# Stage 1C-3 plan: Product Experience & Visual Redesign

**Status (26 Nov 2026, revision 13): G-1 APPROVED by the owner (25 Nov 2026) for 1C-3.1; 1C-3.1 committed in `7064d4d`, with the Edit-pencil correction (B-3) in `225044d` (CI passed); its device checks are partly done (DET-01, DET-11, DET-15 PASS on both phones). 1C-3.2 APPROVED to start by the owner (26 Nov 2026) and committed in the commit "Stage 1C-3.2: design system v2 and component gallery"; CI #69 passed (after a re-run; the first attempt failed on a CI runner port clash). **C-1b APPROVED by the owner (26 Nov 2026)** after a physical review of the gallery on both phones. **1C-3.3 APPROVED to start (26 Nov 2026), with Today, the tab bar and More brought forward from 1C-3.4 (decision B-5); committed in `8cef172` (CI #70 passed); device checks RD-01 – RD-14 NOT TESTED.** Sign-in and onboarding remain in 1C-3.4. Spec 08 revision 2 APPROVED at C-1a (specification set 5.2) and adopted as [08-visual-design.md](../product-specification/08-visual-design.md). 1C-3.4 (sign-in, onboarding) committed in the commit "feat(ui): move sign-in and onboarding to the v2 design system (Stage 1C-3.4)" (device checks NOT TESTED); the approved brand assets committed in `d5cdf4a`. **1C-3.5 (responsive layouts, orientation and safe areas) APPROVED TO START (B-1, D-1, D-2, D-3; 29 Nov 2026) and committed in `ba4f0a7` ([CI #74](https://github.com/Augustuscaleb/shopmate-ghana/actions/runs/46326020983) passed); device checks ORI and TAB NOT TESTED; the Android development build NOT authorised yet.** 1C-3.6 (launch screen), 1C-3.7 (motion) and 1C-3.8 (final verification) NOT started.** No migration or cloud change has been made for Stage 1C-3. 1C-3.5 (approved under B-1) changes `app/app.json` (`"orientation": "default"`) and adds one package, `react-native-safe-area-context` `~5.11.1`; no other configuration, dependency or native change. Baseline: commit `75f8aa6` (Stage 1C-2 increment 2b; CI #57 passed).

**Revision 13 (26 Nov 2026, decisions only; nothing implemented, no asset created):** the owner decided LG-1, LG-1a, VI-1, LG-2, SP-1 – SP-4 and MO-1 – MO-3 (§1). The ShopMate bag mark is approved, with a slightly heavier handle, as the **initial product identity, which can be revisited before public launch** (BI-1). The exact refined geometry (§5.4.1) was then **approved by the owner (LG-1a, 26 Nov 2026)**: a 9 % handle line with the proposed proportions. No icon or launch-screen asset has been created yet; that happens in 1C-3.6.

**Revision 12 (26 Nov 2026, planning only; nothing implemented):** adds an explicit **native launch (splash) screen** increment and a strengthened **motion and micro-interactions** increment, followed by a **final accessibility, performance and cross-device** increment. Sequence: 1C-3.6 launch screen, 1C-3.7 motion (was 1C-3.6), 1C-3.8 final verification. New: §5.4 launch experience, §5.5 motion system, §7.0 status vocabulary and tracker, §8.2 cross-platform matrix, checklists SPL, MOT and FIN (§8.1), and decisions LG-1, LG-2, SP-1 – SP-4, MO-1 – MO-3 (§10). **Finding:** the app's launcher icon (`app/assets/icon.png`, the Android adaptive-icon foreground) and `splash-icon.png` are still **Expo's default template placeholders** from Stage 1A; there is no ShopMate logo file yet (LG-1).

**Revision 9 correction (failure handling, to match spec 08 revision 2, which governs):** after a failed refresh, the confirmed values read earlier stay on screen, marked as stale, but the average cost becomes state 4 ("no figure, not even an old one", spec 08 §9.3), so margin and Stock value (about) are hidden too. Revision 8 said only "the data is kept", which conflicted with spec 08; §5.1 and DET-06 are corrected below.

How to read this page:
- §1 records the owner's decisions.
- §2 gives the corrected device-testing status and the pre-work.
- §3 – §9 are the plan; §8.1 holds the full device checklists.
- §10 lists what still needs a decision or approval.
- §11 describes the separate future browser milestone **PW-1**.

**Naming:** **PW-1** is the browser milestone; **W-1** is only the owner's decision that schedules it.

## 1. Owner decisions (25 Nov 2026)

| # | Decision | Effect on the plan |
|---|---|---|
| P-1 | **Sequence: BEFORE.** Stage 1C-3 runs before the remaining Stage 1C-2 inventory screens | Product Details delivers the **read-only part of S-37**. The S-37 movement history and the remaining 1C-2 screens (S-33, S-34, S-35, S-36, S-38, S-39) follow Stage 1C-3 and use the new design system |
| P-2 | **Orientation: portrait AND landscape on ALL devices** (revised 25 Nov 2026): Android phones, iPhones, Android tablets, iPads | Width-responsive layouts adapt on rotation (§6). The simplest reliable route is a global orientation unlock in `app.json`, with no package (§6.3). The native change and the development-build requirement are planned in 1C-3.5. **Nothing is changed and no build is created until that increment is approved** |
| P-3 | **Cost information: AVERAGE.** Product Details shows "Average cost (about)" | Four distinct states (§5.1):
1. **current**, calculated as stock value ÷ quantity when valid;
2. **last known**, the newest `product_cost_history` row with `avg_cost` not null, only while `products.cost_known` is true;
3. **unknown**;
4. **temporarily unavailable**.

An unreliable figure is never shown as the current cost |
| P-4 | **Typography: SYSTEM.** The native system font only | No custom font, no font package, no font asset. This applies to every screen, at every system text size (§5.3) |
| P-5 | **PC and browser support: REQUIRED product direction, SEPARATE milestone** | Not built in Stage 1C-3. Defined as future milestone **PW-1 (§11)**. Stage 1C-3 only avoids blocking it. Mobile responsiveness is **not** treated as a PC experience |
| S-1 | **Safe areas: `react-native-safe-area-context` (option S-B)** | Planned for 1C-3.5 (§6.3). The package is installed only when that increment is approved, and it shares the same new development build as the orientation unlock |
| M-1 | **Margin hidden when only the last-known cost is available** | Margin is shown only for state 1, the current calculated cost (§5.1) |
| R-1 | **Browser milestone added to the master roadmap** | Done in this revision, as milestone **PW-1** in the roadmap's §2 and §3.6a |
| W-1 | **Scheduling decision: milestone PW-1 comes AFTER Stage 1C-3** | D11 (Stage 1C migrations in the cloud) must be addressed before any cross-network testing, including browser testing (§11) |
| B-3 | **Product Details Edit: a compact header pencil, not a large button** (owner design feedback, 25 Nov 2026, after the first device run of 1C-3.1). The oversized green "Edit product" bottom-bar button is removed | A pencil icon top-right in the Details header opens the same edit flow; spoken label "Edit product"; 48 dp touch target; disabled when archived, with the reason. Done in 1C-3.1 as a correction after its first device run. Amends spec 08 §5.2, §7 and §9.2 for this action only |
| B-4 | **A restrained control hierarchy; no oversized buttons** (owner, 25 Nov 2026) | A requirement for the **1C-3.2** component gallery (below). It does not change other screens before C-1b |
| B-5 | **1C-3.3 scope: Today, main navigation and Products together** (owner, 26 Nov 2026, with the C-1b approval) | 1C-3.3 redesigns the Products area AND Today, the tab bar (with every text-scaling cap removed), the More tab and the preview tabs, brought forward from 1C-3.4. Sign-in and onboarding stay in 1C-3.4 |
| LG-1 | **Brand mark: the existing ShopMate bag mark, with a slightly refined, heavier handle** for better recognition at small sizes (owner, 26 Nov 2026) | Brand colours and concept unchanged. Refined geometry approved as LG-1a (§5.4.1) |
| BI-1 | **Initial product identity** (owner, 26 Nov 2026) | The bag mark is ShopMate's **initial** product identity for the pilot and early releases. It **can be revisited before public launch** (for example a custom logo or wordmark); a later change would replace the master artwork and regenerate every derived asset |
| LG-1a | **Refined mark geometry approved** (owner, 26 Nov 2026): handle line 9 % of the mark, handle 32 % × 21 %, everything else unchanged | The approved ShopMate mark and initial product identity, subject to possible brand refinement before public launch (BI-1). The master SVG and every derived asset are made from it in 1C-3.6 |
| VI-1 | **App icon: full-bleed Market Gold with the Deep Green bag** (option 1; owner, 26 Nov 2026) | iOS icon and the Android adaptive icon use gold as the whole background and the bag as the foreground; the platforms apply their own masks |
| LG-2 | **Replace every Expo placeholder icon** with the approved artwork (owner, 26 Nov 2026) | iOS icon, Android adaptive foreground, background and monochrome, and the splash image, in 1C-3.6. The web favicon is a placeholder too; replaced with the same artwork (PW-1 uses it) |
| SP-1 | **Use Expo's official splash-screen package** (`expo-splash-screen`; owner, 26 Nov 2026) | Installed in 1C-3.6 with `npx expo install` (the SDK 58-compatible version), with the dependency checks |
| SP-2 | **Launch-screen background: Warm White `#FAF8F3`** (owner, 26 Nov 2026) | No colour jump into the light app; the gold disc with the bag sits centred |
| SP-3 | **At most 3 seconds** on the native launch screen, **dismissed immediately when the app is ready** (owner, 26 Nov 2026) | The launch screen hides as soon as the first screen can render; 3 s is only the upper limit, after which the look-alike in-app loading screen takes over |
| SP-4 | **Share the 1C-3.5 Android development build** where practical (owner, 26 Nov 2026) | The launch-screen configuration and icons go into the same build as the orientation unlock and safe areas, if they are ready in time |
| MO-1 | **No haptics for now** (owner, 26 Nov 2026) | No `expo-haptics`; reconsider later (for example with the Sell screens) |
| MO-2 | **Screen transitions: a subtle fade with a small upward movement** (owner, 26 Nov 2026) | Push: fade and an 8 dp rise; Back: fade. No sideways slide. After the launch screen, only the short content fade |
| MO-3 | **A brief highlight after a successful save**, disabled under Reduce Motion (owner, 26 Nov 2026) | Toast plus a short tint flash on the changed item; toast only under Reduce Motion / Remove animations |
| B-1 | **Approved (owner, 29 Nov 2026), in part:** the global orientation unlock (`"orientation": "default"` in `app/app.json`), installing `react-native-safe-area-context` at the Expo SDK 58 version `~5.11.1`, and implementing safe-area support | **The new EAS Android development build is NOT authorised yet**; it needs a separate approval. Until then the A06 is tested in Expo Go (early evidence) |
| D-1 | **Expanded-but-short phones are laid out as medium** (owner, 29 Nov 2026) | A large phone held sideways (e.g. the iPhone 13 Pro Max, 926 × 428) gets the two-column product grid and NOT the two-pane list-and-Details layout; two panes are reserved for tablet-sized screens (expanded and not short). Supersedes the earlier "two panes allowed on short screens if each pane scrolls" (§6.1); test LAY-05 updated accordingly |
| D-2 | **Keep the Products list position when the grid's column count changes on rotation** (owner, 29 Nov 2026) | The list is rebuilt (React Native can't change the column count in place) and returned to the row of the first visible product; near the top it stays at the top with search and filters in view |
| D-3 | **Keep the old v1 design-system files** (owner, 29 Nov 2026) | `ui/components.tsx`, `ui/surfaces.tsx`, `ui/icons.tsx` and `ui/theme.ts` are kept, not deleted; only the minimum compatibility fix (the v1 header's fixed top inset replaced by the real one) |
| B-6 | **Confirm only consequential actions** (owner, 26 Nov 2026) | Confirmation dialogs for destructive, irreversible or financially consequential actions (archive; a cost correction, which changes the recorded stock value; later voids and deletions). No prompt for navigation, viewing, opening forms or harmless reversible actions: **Restore** (product or category) now runs at once with a short message |

## 2. Device-testing status and pre-work

### 2.1 Corrected device-testing status (owner-reported; manual evidence, separate from CI)

**iPhone quick price sheet fix (commit `75f8aa6`), iPhone 13 Pro Max (iOS 27.2.1, Expo Go): 6 test scenarios, all owner-reported PASS.** The individual observations are listed under each scenario. There are six scenarios, not more.

| Scenario | Status | Observations reported |
|---|---|---|
| QPS-D1 Open "Change price" | **PASS** | The sheet appeared; the keyboard did **not** open by itself |
| QPS-D2 Tap the price field | **PASS** | The number pad opened when the field was tapped |
| QPS-D3 Use the sheet with the keyboard open | **PASS** | The sheet stayed visible and its field and buttons stayed reachable |
| QPS-D4 Save a new price | **PASS** | Saving worked |
| QPS-D5 Close the sheet | **PASS** | Cancel closed it; tapping the backdrop closed it |
| QPS-D6 About 130 % text size | **PASS** | The sheet stayed usable |

The same sheet steps on the Galaxy A06 after the fix were not reported separately; the owner reported the app working correctly on Android in general.

**Cross-device freshness (Increment 2b):**

| Scenario | Devices | Status |
|---|---|---|
| **XD-01:** a product change made on one phone appeared on the other phone without a manual refresh and without restarting the app | iPhone 13 Pro Max (Expo Go) and Samsung Galaxy A06 (Android 16), same owner account, local stack | **PASS** (owner-reported) |

The trigger that showed the change on the second phone was not recorded: returning to the app, returning to the screen, or the 15-minute refresh. Which product field changed was not recorded either.

**Two-phone checklist MD-01 – MD-18** (planned with two Android phones). Only what the evidence supports is updated:

| Check | Status | Basis |
|---|---|---|
| MD-01 sign in on both phones with the same account | **PARTIAL** | The same account was used on both phones. The device codes (A, B) were not reported |
| MD-04 a price change on phone A seen on phone B after returning to the app, with no restart | **PARTIAL** | XD-01 shows a change appearing without a manual refresh or restart. The exact MD-04 steps (switching away and back) and the "Updated" time change were not recorded |
| MD-02, MD-03, MD-05 – MD-18 | **NOT TESTED** | No specific observation reported |

Totals: 0 PASS, 2 PARTIAL, 16 NOT TESTED, 0 BLOCKED, plus XD-01 PASS recorded separately.

**Increment 2 checklist D2-01 – D2-24:** the individual statuses are **unchanged** at 9 PASS, 4 PARTIAL and 11 NOT TESTED. The new observations don't change any individual check:
- The iPhone sheet checks are a separate, iOS-specific record. They don't upgrade D2-12 (quick price change, already PASS on Android) or D2-21 (130 %, NOT TESTED; it covers several screens).
- XD-01 is cross-device evidence for Increment 2b; it doesn't upgrade D2-17 or D2-18.

**Recording:** these observations are recorded in `docs/testing/DEVICE-TEST-LOG.md`, section "Stage 1C-2 increment 2b" (QPS-D1 – QPS-D6, XD-01, and MD-01 and MD-04 PARTIAL), 25 Nov 2026 (decision L-1). The Increment 2 section of the log is unchanged.

**Automated evidence:** CI #57 passed (`75f8aa6`); locally the database had 1051 tests, the API 177 and the app 124. **Cloud verification:** none; D11 is outstanding.

### 2.2 Pre-work before Stage 1C-3 starts

| Item | Status / action | Blocks |
|---|---|---|
| iPhone quick price sheet fix | **Done:** PASS on the phone (§2.1) | — |
| Cross-device freshness basics | **XD-01 PASS**. MD-01 and MD-04 PARTIAL; the rest NOT TESTED | Recommended, not blocking: run at least MD-09 (edit form open while the other phone changes the product), MD-10 (price clash), MD-11 (category clash) and MD-15 (offline refresh failure) before 1C-3.1, because Product Details reuses that behaviour |
| D2-10 paging | NOT TESTED (only one product) | Seed 35 fictitious products with `scripts/seed-local-products.mjs` (on the owner's computer) and run D2-10 / MD-18. Recommended before 1C-3.3, which redesigns the list |
| Remaining Increment 2 checks (11 NOT TESTED, 4 PARTIAL) | Unchanged | Recommended before the screens they cover are redesigned (1C-3.3), so regressions can be told apart from old issues |
| Review-2 finding 1: the form, Cost correction and Categories screens accept an older answer after a newer one | Open | **Fixed in 1C-3.1** (shared "latest request wins" guard), before Product Details copies the pattern |
| Review-2 finding 3: duplicate first load when the app returns during the first list load | Open | **Fixed in 1C-3.1** (the same guard prevents a second load of the same thing while one is running) |
| Device-test log update with §2.1 | **Done (25 Nov 2026):** recorded in the log's increment 2b section | — |
| D11: Stage 1C migrations in the cloud | **Outstanding** | Not a 1C-3 task and no cloud change is made. It stays the prerequisite for testing on devices on **different networks**; 1C-3 testing uses the local stack on the same Wi-Fi |

## 3. The current application and its UI architecture

*This section describes the app **before** Stage 1C-3 began. Since then: the v2 kit and tokens (1C-3.2), and Today, navigation and Products on the kit (1C-3.3); see the status line.*


- **Navigation:** hand-built, with no navigation library. Five tabs in `HomeScreen.tsx`; a small stack for the Products tab (`navigation/productsStack.ts`); Android Back handled by hand.
- **Three styling generations side by side:**
  - auth and onboarding (6 screens) use `ui/components.tsx`;
  - Today (`HomeScreen.tsx`, about 650 lines) has its own styles (16 dp cards with a shadow, which differs from spec 08);
  - Products (5 screens and the price sheet) use `ui/surfaces.tsx`.
- **Tokens:** `ui/theme.ts` has a flat set of spec 08 colours, 5 type sizes, 5 spacing steps and 4 radii. There are no colour scales, no elevation or meaning-based tokens, and no shared text component.
- **Motion:** `PressableScale`, `FadeIn` and `Skeleton` on React Native's Animated API, with a shared reduced-motion state. No animation library.
- **Launch (finding, revision 12):** `app.json` has **no splash configuration** and `expo-splash-screen` isn't installed, so each platform shows its default launch screen. The JavaScript then shows a plain "Opening ShopMate…" spinner while the session is restored, and "Getting your shop ready…" while the shop loads: two unbranded steps. The launcher icon and the splash image in `app/assets/` are Expo's template placeholders.
- **Icons:** drawn from plain views; inconsistent stroke and size. No SVG.
- **Layout:** no width awareness (no `useWindowDimensions`, no maximum content width). Orientation is locked to portrait in `app.json`; `ios.supportsTablet` is `true`.
- **Strong foundations to keep:**
  - tested services: request IDs, expected-values concurrency, read-back of category writes, freshness and conflict handling;
  - shop isolation through row-level security and the server functions;
  - touch targets of 48 dp or more; status always given as a word, not just a colour; reduced-motion support; no heavy dependencies.

## 4. Scope and objectives

**In scope:**
1. A read-only **Product Details** screen (the read-only part of S-37) and the new flows: list → Details → Edit.
2. **Design system v2:** tokens, a system-font typography component, primitives, and a component gallery, following the approved **spec 08 revision 2** (C-1a), with the physical gallery checkpoint **C-1b** before any screen redesign.
3. The redesign applied to all existing screens: Products (all), Today, the tab bar, More/account, auth and onboarding.
4. **Responsive layouts for portrait and landscape on all devices** (phones and tablets, Android and iOS), including the planned global orientation unlock (§6).
5. **A polished native launch screen** (splash) for Android and iOS, with a seamless hand-over into the app (§5.4).
6. **Motion and micro-interactions** across the app (§5.5).
7. **A final accessibility, performance and cross-device verification** (1C-3.8).
8. The two Review-2 fixes (§2.2) in 1C-3.1.

**Objectives:**
- a polished, distinctive retail-management product, without behaviour regressions;
- no change to the database structure;
- no new package except `react-native-safe-area-context` (decision S-1, in 1C-3.5) and, if approved, `expo-splash-screen` (decision SP-1, in 1C-3.6);
- smooth on the Galaxy A06.

**Out of scope (unless separately approved):**
- web/browser (a required direction, planned as milestone PW-1, §11); staff accounts; Realtime; offline editing beyond sales; enforcing the device limit; dark mode;
- the S-37 movement history and the remaining 1C-2 screens;
- custom fonts (P-4); native packages other than `react-native-safe-area-context` (S-1) and, if approved, `expo-splash-screen` (SP-1); animation libraries (Reanimated, Lottie); haptics unless decision MO-1 approves it; cloud migrations (D11).

## 5. Design and behaviour

### 5.1 Product Details (1C-3.1 builds it with the current components; 1C-3.3 restyles it)

**Contents:**
- name, category, unit, selling price, average cost (about), current stock with its unit, low-stock threshold, stock status (In stock, Low, Out of stock or Negative, as a word plus a colour);
- **"Stock value (about)"** (decision V-1): current stock quantity × the current calculated average cost (unrounded, so it equals the recorded stock value). **Shown only in cost state 1; hidden in states 2, 3 and 4**;
- margin, when allowed (below);
- the "Updated hh:mm" freshness line, and an archived banner when archived.

**Average cost rules (P-3).** The cost has exactly **four states**, kept distinct in the code (a typed `CostInfo` result) and on screen. These are pure functions with automated tests:

| State | When | Shown | Label |
|---|---|---|---|
| **1. Current (calculated)** | `cost_known` and stock > 0 and stock value ≥ 0 | stock value ÷ stock, rounded half-up to the pesewa | **"Average cost (about)"** |
| **2. Last known (from history)** | Stock ≤ 0, `products.cost_known` is **true**, and a history row with `avg_cost` not null exists (rules below) | that `avg_cost`, rounded half-up to the pesewa | **"Last known average cost (about)"**, with "as of {date}" and the note "No stock now, so this is the cost when stock was last recorded" |
| **3. Unknown** | `cost_known` is false (whatever the history says); or stock ≤ 0 with no history row whose `avg_cost` is not null; or stock > 0 with stock value < 0 | **"Not known"** (no figure) | "Average cost", with the hint "Record a restock with its cost to set it" |
| **4. Temporarily unavailable** | The latest read of the figures failed (offline, timeout or a server error): the first load read the product but not its history (when the history is needed), **or any refresh failed** | **"Not available right now"** (no figure; never a guess or an older figure, **not even the figure read before the failed refresh**; spec 08 §9.3) | "Average cost", with "couldn't refresh" and Try again; the next refresh retries |

The four states always look different on screen, so a last-known, unknown or unavailable cost can never be mistaken for the current one. The same four states are used everywhere in this plan: §1, §5.1, the margin rules, the 1C-3.1 tests and the DET checklist.

"Last known" history rule (corrected after review):
- **Why the newest non-null row:** the server writes a history row for every stock movement, and sets `avg_cost` to **null** whenever the stock after the movement is 0 or below, the stock value is negative, or the cost is not known. See `private.apply_movement`, `supabase/migrations/20261123000100_inventory_helpers.sql`, the step "average only when it is meaningful". So when stock is 0 or below, the newest history row normally has `avg_cost` null. The last-known figure is therefore the newest row whose `avg_cost` **is not null**: the average the last time stock was positive and the cost known.
- **Query:** `product_cost_history` for this shop and product, `avg_cost is not null`, ordered by `effective_at` descending, then `created_at` descending, limit 1. One row, read under row-level security through `ProductsService`.
- **Used only while `products.cost_known` is still true** (read in the same refresh as the product). If `cost_known` is false, the state is "Unknown" even if an older non-null row exists.
- A row with `avg_cost` < 0 can't exist (a table check enforces `avg_cost >= 0`), and it's also guarded against.

**Margin rules:**
- **Definition: profit margin, not markup.**
  - margin amount = selling price − average cost;
  - **margin % = (selling price − average cost) ÷ selling price × 100**, rounded half-up to a whole number.

  Markup (÷ cost) is never shown and never called margin. Example: selling price GH₵ 10.00 and cost GH₵ 8.00 give a margin of GH₵ 2.00, which is **20 %**. The markup would be 25 %; it isn't shown.
- **Shown only when the underlying cost is reliable, which means state 1 (current, calculated).** Labelled **"Margin (about)"**, because the average cost is itself an estimate.
- **Hidden for states 2, 3 and 4:**
  - **State 2 (last known):** margin is **not shown** ("Margin: not shown while there is no stock"), because the selling price is current and the cost may be old (owner decision M-1).
  - **State 3 (unknown):** margin shown as "Not known".
  - **State 4 (unavailable):** margin shown as "Not available right now".
- A negative margin (cost above price) is shown with a minus sign, the danger colour and the word "Loss".
- Never labelled as profit for the period. A selling price of 0 isn't possible (the server requires at least GH₵ 0.01), but it's guarded anyway, so there is no division by zero.

**Confirmed values** (selling price, stock quantity, low-stock level) are shown without "(about)". **Estimates** always carry "(about)". A small info line explains: "Average cost is worked out from your stock value; it changes with restocks and corrections."

**Actions:**
- **Edit** is the primary action and opens the existing form.
- "Change price" opens the existing quick price sheet.
- "Correct cost price" opens the existing screen.
- Archive / Restore needs confirmation.

**States:**
- **Archived:** a banner and **Restore**. Edit, Change price and Correct cost price are disabled, with "Restore it to make changes". This matches the existing rule that archived products can't be edited.
- **Category:** archived shows "Name (archived)"; none shows "No category"; not found (shouldn't happen) shows "—".
- **Product not found or deleted:** a safe state with "Back to products".
- **Loading:** a skeleton shaped like the screen.
- **First load failed** (the product couldn't be read): an error saying the product couldn't be loaded, with Try again. No figures are shown (spec 08 §10, "Error (nothing to show)").
- **First load read the product but not its cost history** (needed only with no stock): the figures are shown; the cost is state 4 with "couldn't refresh" and Try again.
- **Refresh failed:** the confirmed values read earlier (name, category, selling price, stock, low-stock level, status) are kept, marked "Last updated hh:mm · couldn't refresh" with a "Couldn't refresh" banner saying when they are from (spec 08 §10). The **average cost becomes state 4**, with no figure, and **margin and Stock value (about) are hidden** (spec 08 §9.3, which governs). The next successful refresh restores the normal state.

**Freshness and concurrency (unchanged rules from Increment 2b):**
- Details reloads on return to the app, when shown again and every 15 minutes, and not while a save is running.
- The note "This product was changed on another device" appears only when this device has no unconfirmed request for the product.
- Edit and quick price keep the re-read, merge and expected-values (`product_changed`) protection.

### 5.2 Navigation and flows

| From | Action | To |
|---|---|---|
| List row (main area) | Tap | **Product Details** (not the form) |
| List row | "Change price" | Quick price sheet (unchanged) |
| Details | Edit | Edit form |
| Edit form | Save | Back to **Details**, refreshed, with "… saved" |
| Edit form | Cancel / Back | Back to Details |
| Details | Change price / Correct cost price | Sheet / cost screen, then back to Details |
| Details | Archive / Restore | Stays on Details, showing the new state |
| Add product | Save | **Details of the new product** (decision A-1; today it returns to the list) |
| Details | Back | **List, with search, filters, sort and scroll position kept** (the list stays mounted, as now) |

Android Back pops one screen at a time. The iOS swipe-back gesture isn't supported by the hand-built stack; its behaviour is recorded during testing and not added in 1C-3 unless approved. The `productsStack.ts` change: a `detail` route, and "saved" returns to Details when it is underneath.

### 5.3 Visual direction: "Market ledger, modern"

The goal is a calm, confident, local-feeling product, not a template and not a new coat of paint.
- **Brand roots kept from spec 08:** Shop Green, Market Gold, Warm White; readable in sunlight.
- **Colour:**
  - Green is used with restraint: primary actions, the selected tab and key accents. It is no longer the fill for every header.
  - Headers become light, with large ink titles.
  - Tonal scales: green, sand/stone neutrals, amber, red, and blue for MoMo.
  - Contrast-checked text/background pairs meet WCAG AA: 4.5:1 for text, 3:1 for large text and icons.
- **Typography (P-4, system font only):**
  - One `AppText` component with variants: display, title, heading, body, label, caption, and number (tabular figures) for money and stock.
  - It uses the platform font (Roboto on Android, San Francisco on iOS) through `fontWeight` only, with no `fontFamily` names.
  - It respects the system text size (Android font scale, iOS Dynamic Type), with no hard upper limit on body text. Text below 14 sp is never used.
  - **No text-scaling cap anywhere, including the tab bar** (owner requirement, 25 Nov 2026). Readable text never uses `maxFontSizeMultiplier` or `allowFontScaling={false}`.
    - Where large text creates a layout constraint, the layout adapts: text wraps (the tab-bar labels may take two lines); rows, buttons and bars grow; items stack; screens scroll; larger layout classes can use roomier navigation.
    - Clipping is never solved by limiting text scaling.
    - Layouts are checked at 100 %, 130 % and the largest system size.
- **Money:** a small "GH₵" prefix, then the amount in bold tabular figures. Negative amounts have a minus sign, a colour and a word.
- **Surfaces:**
  - 12 dp cards with tone and a hairline border, no list shadows (cheap on the A06);
  - 20 dp bottom sheets with a grabber;
  - pills only for chips.
- **Icons (decision I-1):** one redrawn set of lightweight custom icons on a 24 dp grid with a consistent stroke, drawn from plain views. **No SVG package in Stage 1C-3.** Any later SVG package would be a separate native-package decision.
- **Screens:**
  - **Products list:** compact light header with title and count; search at the top; category chips; Sort and Archived together in one "Filters" control; product row with name, a grey category · unit line, the price on the right in tabular figures, a status dot and word, and a quiet "Change price"; the whole row opens Details.
  - **Details:** a hero with the name, category tag and status badge, and a large selling price; stat cards for In stock (with the low-stock level), Average cost (about) and Margin (about); an info card; Edit as the primary button; secondary actions; Archive at the bottom.
  - **Edit and Add forms:** grouped sections; money fields with a "GH₵" prefix; unit chips; errors inline with an icon; a sticky Save / Cancel bar above the keyboard.
  - **Quick price sheet:** a bottom sheet with a grabber, "was GH₵ …", a large amount field and a full-width Save. It keeps the iPhone fix: bounded height, scrolling, no autofocus.
  - **Correct cost price:** a card previewing "now → about after", the reason field, then a result card with the server's figures.
  - **Categories:** a list with the product count per category **only if the counts can be fetched efficiently** (decision C-0): one grouped request, with no extra request per category and no noticeable effect on load time or on the A06. This is checked in 1C-3.3; otherwise the counts are left out. Rename and Archive per row; an archived section that can be collapsed.
  - **Today:** same content. The hero becomes a light card with the revenue figure and "Updated hh:mm"; a 2×2 tile grid; the shared card style (which resolves the spec 08 difference).
  - **Tab bar:** icon and word; a tinted pill on the selected tab with a short animation (none under reduced motion).
  - **More / account:** grouped settings rows.
  - **Auth and onboarding:** same flows and validation, on the new kit.
  - **Empty, loading and error states:** an icon in a tinted circle, a title, one sentence and one action; skeletons shaped like the content; errors saying what happened, what to do, and Try again; success as a toast.

### 5.4 Launch experience: native launch screen and hand-over (PLANNED, 1C-3.6)

**Goal:** from tapping the ShopMate icon to the first usable screen there is never a blank, white, unstyled or unbranded screen, and never a wait that the app could avoid. The native launch screen stays **simple and static**, because that is what Android and iOS can show reliably and quickly.

**Platform reality** (to be **confirmed against the Expo SDK 58 `expo-splash-screen` documentation at implementation**: docs.expo.dev could not be reached from the planning environment on 26 Nov 2026, so nothing below is assumed verified):
- **Android 12 and later (the A06 runs Android 16):** the system draws the launch screen itself: a background colour and a centred icon, which Android masks to a circle and limits in size. A full-screen picture or custom layout is not supported. An animated icon is possible only in a limited, platform-specific way, and **is not used** here.
- **iOS:** a static launch screen (image and background colour) generated into the native project. iOS caches it, so a change can need the app to be deleted and reinstalled, or the phone restarted, before it shows.
- **Expo Go:** shows **its own** launch screen, not the app's. The app's launch screen can only be seen and verified in a **development build** or a production build, never in Expo Go.
- **Tablets and iPads:** the same centred mark on the background colour; checked in both orientations once the app rotates (1C-3.5).
- **Web/desktop (milestone PW-1):** there is no native launch screen in a browser; the equivalent is the page's first paint and loading state, planned in PW-1, not here.

**Design (decided 26 Nov 2026: LG-1, LG-1a, VI-1, LG-2, SP-2):**
- **Mark:** the ShopMate bag mark (LG-1, approved as the initial product identity, BI-1) with the refined, heavier handle (§5.4.1), as a gold disc with the bag, centred and inside the platform's safe area for masked icons. No text in the launch image (text there can't follow the phone's text size and is cut by Android's mask).
- **Background: Warm White `#FAF8F3`** (SP-2, decided), the app's own background, so the hand-over to the first screen has no colour jump. The gold disc's edge is soft against it (1.74:1); logos are exempt from WCAG contrast rules, and the green bag on gold is 5.41:1.
- **App icon (VI-1, LG-2, decided):** full-bleed Market Gold with the Deep Green bag on iOS and Android (adaptive: gold background, bag foreground, bag silhouette as the monochrome layer). Every Expo placeholder is replaced, so the icon, launch screen and in-app header match.
- **Appearance:** the app is light-only (`userInterfaceStyle: "light"`; dark mode out of scope), so the launch screen uses the **same light appearance** when the phone is in dark mode, rather than a dark variant that would flash into a light app. Checked with the phone in dark mode (SPL-07).

**Hand-over from the launch screen into the app:**
1. The native launch screen is **held** (`expo-splash-screen`, prevent auto-hide; decision SP-1) while the app restores the saved session from secure storage and, when signed in, loads the shop. This removes the "Opening ShopMate…" spinner flash.
2. It is hidden as soon as the first real screen can render: Welcome or Log in (no session), Shop setup (no shop yet), or Today (signed in). Today then shows its own skeletons while the figures load; the launch screen is **never** held for network data.
3. **Never held indefinitely:** at most **3 s** from start-up (SP-3, decided), and dismissed **immediately** when the app is ready; 3 s is only the upper limit. If the session or shop hasn't resolved by then, the launch screen hides and an **in-app loading screen identical in look to the launch screen** (same background, same mark, plus one short line such as "Getting your shop ready…" and a spinner) takes over, so the user sees no change of style. A failure (offline, server error) shows the normal error state with Try again; the app never hangs on the brand mark.
4. **In-app opening transition (MO-2, decided):** only a short fade of the first screen's content (the existing 200 ms `FadeIn`) as the launch screen hides. No animated logo that could be mistaken for the launch screen, and none under Reduce Motion.
5. **Session restoration** keeps today's rules: the session is read only from secure storage (SEC-05), and KI-1 (intermittent session restoration in Expo Go only) stays monitored; the KI-1 cold-start check is repeated with the launch screen in place (SPL-05).

**Implementation boundaries:** the launch screen needs native configuration (the `expo-splash-screen` config plugin in `app/app.json`) and therefore a **new development build**; it cannot be verified in Expo Go. No animation library, no custom native code, and no hand-editing of `android/` or `ios/` (they are generated).

#### 5.4.1 Brand mark specification (LG-1, LG-1a: APPROVED 26 Nov 2026)

**Status: APPROVED by the owner (26 Nov 2026):** the concept and colours (LG-1, VI-1) and the refined geometry below (LG-1a). It is ShopMate's **initial product identity**, subject to possible brand refinement before public launch (BI-1). **No asset exists yet**: the master SVG and derived assets are created in 1C-3.6, and until then the in-app header still draws the 1C-3.3 version (`BrandMark`, `app/src/ui/kit/app.tsx`).

**Colours (unchanged):** tile Market Gold `#F4B400`; bag Deep Green `#084C38`. Monochrome: the bag silhouette in one colour.

**Geometry**, on a 1024 × 1024 canvas (scales linearly; *s* = handle line width):

| Part | 1C-3.3 (current in the app) | **Approved (LG-1a)** |
|---|---|---|
| Tile (in-app mark only) | 1024 square, corner radius 286.72 (28 %) | Unchanged |
| Handle line width *s* | 64 (6.25 %) | **92.16 (9.0 %)**, about 44 % heavier |
| Handle outer width × height | 307.2 × 204.8 (30 % × 20 %) | **327.68 × 215.04 (32 % × 21 %)** |
| Handle top | Semicircle (outer radius = half its width) | Unchanged |
| Handle opening (inner width) | 179.2 (17.5 %) | 143.36 (14.0 %), still clearly open at 24 px |
| Bag body | 573.44 × 409.6 (56 % × 40 %), corner radius 96 | Unchanged |
| Overlap of handle into body | *s* / 2 | Unchanged |
| Vertical placement | Handle and body centred together | Unchanged |

Refined SVG paths (1024 canvas): handle `M394.24 437.76 V386.56 A117.76 117.76 0 0 1 629.76 386.56 V437.76` (stroke 92.16, Deep Green, no fill); body `rect x=225.28 y=391.68 w=573.44 h=409.6 rx=96` (Deep Green).

**Derived assets (to be made in 1C-3.6, from the approved geometry):** a master SVG in `app/assets/brand/` (mark with tile, and bag only); from it, the iOS icon (1024 × 1024, opaque, full square, gold full-bleed with the bag at about 60 % width); the Android adaptive foreground (bag only, transparent, inside the central safe zone), background (solid `#F4B400`) and monochrome (bag silhouette); the splash image (gold disc with the bag, transparent, padded for Android's circular mask); the web favicon; and the in-app `BrandMark` updated to the same refined geometry. Exact Expo SDK 58 options and pixel sizes are confirmed against the documentation at implementation. PNGs are rendered from the master SVG with the pre-installed Chromium; no new package.

### 5.5 Motion system and micro-interactions (PLANNED, 1C-3.7; extends spec 08 §8)

**Principles:** motion confirms, guides or shows progress; it is never decoration, never blocks input and never delays an important action. Only opacity and transform are animated, on the **native driver** (React Native's built-in Animated API); no animation library is added. Nothing animates while the screen is idle, except a skeleton while it is actually loading, and a spinner while work is running.

**Timing and easing tokens** (one set, in `ui/motion.ts`, unit-tested; spec 08 §8 values kept):

| Token | Duration | Easing | Used for |
|---|---|---|---|
| `quick` | 120 ms | ease-out | press feedback, tab indicator, small state changes |
| `standard` | 200 ms | ease-out | content appearing, screen push, skeleton to content, toast in |
| `emphasis` | 280 ms | ease-out | success confirmation, a value that just changed |
| `sheet` (new) | 240 ms in / 180 ms out | ease-out in, ease-in out | bottom sheet rising and leaving, backdrop fade |
| `exit` (new) | 160 ms | ease-in | content and toasts leaving, screen pop |

Exits are shorter than entrances. No bounce or spring overshoot. Stagger: 30 ms per row, at most 8 rows.

**Catalogue (what moves, and how):**

| Area | Behaviour | Under Reduce Motion |
|---|---|---|
| **Screen push / pop** (hand-built Products stack, account panel; MO-2, decided) | New screen fades in and rises 8 dp (`standard`); going back fades (`exit`). The new screen is interactive immediately; Back always works mid-animation | Appears at once |
| **Tab switch** | Content fades (`standard`, as now); the active-tab pill and colour cross-fade (`quick`) | Changes at once |
| **Press feedback** | A 97 % scale plus a pressed colour on every tappable element (buttons, rows, cards, chips, tiles, icon actions) | Pressed colour only, no scale |
| **List and card entrances** | Only on a screen's **first** load: rows fade and rise, staggered, at most 8; never on refresh, paging, filtering or while scrolling | Appear at once |
| **Bottom sheet** | Sheet rises from the bottom, backdrop fades (`sheet`); closes faster; the keyboard rule and bounded height (iPhone fix) are unchanged | Appears and disappears at once |
| **System dialogs** (confirmations, B-6) | The platform's own dialog animation; not customised | Platform behaviour |
| **Toast** | Fades and rises in (`standard`), stays about 2 s, fades out (`exit`); announced to screen readers | Appears and disappears at once; still announced |
| **Loading → content** | Skeleton cross-fades to content (`standard`); the skeleton pulse stops as soon as data arrives | No pulse; content replaces skeleton |
| **Error / empty states** | Fade in (`standard`) | At once |
| **Success after add, edit, price change, archive, restore, cost correction** | Toast, plus a short tint flash on the changed item or figure (`emphasis`, at most about 600 ms in total; MO-3, decided) | Toast only, no flash |
| **Busy action** | The button shows a spinner and stays its size (no layout jump) | Same (the spinner is a progress indicator) |
| **Pull to refresh** | The platform's own control | Platform behaviour |

**Not used:** parallax, page-curl or 3D effects, looping decoration, animated backgrounds, layout animations (unreliable on low-end Android), and gesture-driven transitions such as the iOS swipe-back (not supported by the hand-built stack; recorded, not added, §5.2).

**Haptics:** none for now (MO-1, decided 26 Nov 2026); `expo-haptics` is not added.

**Accessibility rules for motion:**
- Android "Remove animations" and iOS "Reduce Motion" are respected everywhere through the shared reduced-motion state. Until the setting is known, motion is reduced. **Known limitation:** React Native reports Android's setting only when the animation scale is 0 ("Remove animations"); partial scales and some manufacturer settings aren't detected (recorded since increment 1).
- Animations never move screen-reader focus. Toasts are announced (live region). On a screen push the screen title is the first element read.
- Touch targets, labels and reading order are unchanged by any animation.

## 6. Portrait and landscape on all devices (P-2)

### 6.1 Width classes (density-independent pixels, provisional)

React Native measures layout in **density-independent pixels (dp)**, the same unit as `useWindowDimensions` (iOS calls them points, with the same meaning). The classes are re-evaluated on every rotation and split-screen change, and are pure, unit-tested functions.

**The breakpoints are PROVISIONAL** until device testing confirms them (§6.5). They are kept in one constant so they can be tuned without touching the screens.

| Class | Width (dp) | Examples (portrait / landscape) |
|---|---|---|
| compact | < 600 | Galaxy A06 portrait (about 360 wide); iPhone 13 Pro Max portrait (428) |
| medium | 600 – 839 | Galaxy A06 landscape (about 800); small tablets in portrait |
| expanded | ≥ 840 | iPhone 13 Pro Max landscape (926); tablets in landscape; large tablets and iPads in portrait |

**Height class (needed because phones now rotate):** **short** is a height under 480 dp, for example phones in landscape (A06 about 360, iPhone 13 Pro Max 428). In short layouts:
- the screen header shrinks to one line;
- tall heroes and hero figures are reduced;
- sheets are limited to the visible height and scroll (the iPhone fix pattern);
- two panes are allowed only if each pane still scrolls.

A wide but short phone in landscape therefore doesn't get the full tablet layout. **Decision D-1 (29 Nov 2026):** an expanded-but-short screen is laid out exactly as medium (the two-column grid; no two panes); the earlier allowance of two panes on short screens is withdrawn.

### 6.2 Behaviour by class

| Area | compact | medium | expanded | short (any width) |
|---|---|---|---|---|
| Products list | One column | Two-column grid of cards | **List and Details side by side** (list about 40 %, minimum 320 dp) | Header one line; panes scroll |
| Product Details | Full screen | Full screen, content at most 720 dp wide and centred | Right pane; Edit opens full screen or a centred sheet (at most 640 dp) | Stats in one row; hero reduced |
| Forms, sheets | Full width | Centred, at most 640 dp | Centred, at most 640 dp | Height-limited and scrolling; Save / Cancel bar stays visible above the keyboard |
| Today | One column | Stat tiles in one row of 4; activity below | Two columns | Hero reduced; tiles in one row |
| Tab bar | Bottom bar; at large text sizes the labels wrap to two lines and the bar grows (no text-scaling cap) | Bottom bar, as compact | Bottom bar (a side rail is not planned), as compact | Bottom bar; labels wrap; the bar grows with the text and the content scrolls |
| Back | One screen | One screen | In two panes, Back from Details clears the selection first | As for the width class |

**On rotation,** state is kept: the open product, typed text, search, filters, sort and scroll position. When going from a two-pane layout to compact with a product selected, Details is shown full screen. Split-screen and multi-window (Android, iPad Split View and Slide Over) use the same classes.

### 6.3 Orientation unlock: the simplest reliable implementation (investigated; nothing changed)

**Findings:**
- **Today:** `app/app.json` has `"orientation": "portrait"` for the whole app. `ios.supportsTablet` is `true`. `expo-screen-orientation` is not installed.
- **Global unlock, no package:** setting `"orientation": "default"` (or removing the key) in `app.json` allows both orientations everywhere. When the native project is generated (EAS build / prebuild):
  - the Android activity loses its portrait lock;
  - the iOS Info.plist lists portrait and both landscape orientations for iPhone, and all four for iPad, which iPad multitasking requires.

  **No package and no run-time code is needed,** because the app doesn't need to lock or change orientation while running.
- **Android 16 and the target SDK:**
  - **Default vs actual:** the React Native version used by this project defaults to target SDK **36** (`app/node_modules/react-native/gradle/libs.versions.toml`: `targetSdk = "36"`). That's the **default**, not proof of the target in the built app, which Expo's build configuration can override. **The actual target SDK must be confirmed from the 1C-3.5 development build** (for example from the build's merged Android manifest or EAS build logs), and recorded.
  - **If the built app targets SDK 36:** on Android 16, orientation and resizability restrictions are **ignored on large screens** (smallest width 600 dp or more), so Android tablets on Android 16 may already rotate despite today's portrait lock. Phones such as the A06 (smallest width below 600 dp) are not affected; the lock still applies there. To be confirmed on a tablet.
  - **Technical context only:** Android 16 offers a **temporary** app-level opt-out from this large-screen behaviour, expected to be removed in a later Android version. It is noted for completeness; it **doesn't change** the chosen direction, which is to support landscape everywhere through the global unlock and responsive layouts, so the opt-out isn't used.
- **Expo Go:** it reads the app's orientation setting from the app configuration. It is expected to follow the new value without a new build, but this needs checking on the iPhone; Expo Go may differ from a development build. Expo Go results are therefore early checks; the final evidence comes from a development build.
- **Development build:** an orientation change alters the native project, so it takes effect in the installed Android development build only after a **new EAS development build** (profile `development`) is created and installed. That needs owner approval. An iOS development build needs an Apple Developer account and approval; otherwise iOS is tested in Expo Go only.
- **Side effects to handle in the same increment:**
  - **Safe areas in landscape (decision S-1: `react-native-safe-area-context`):** iPhones with a notch or Dynamic Island, and Android cut-outs, intrude on the left or right edge in landscape. Today the app has no safe-area library and uses fixed top and bottom allowances (`ui/layout.ts`).
    - **In 1C-3.5 the fixed allowances are removed and replaced** by real insets from the package, for the status bar, navigation bar, notch and home indicator, on all four edges, in portrait and landscape. Nothing still relies on the fixed values afterwards; the 1C-3.5 checks verify the real insets.
    - **Expo Go already includes `react-native-safe-area-context`,** so iPhone testing in Expo Go can use it as soon as the app's code does.
    - **The installed app still needs the package and a build.** The app's project must list the package as a dependency, and the Android development build must be rebuilt with it, because the current development build doesn't contain it.
    - **Version:** it must be the version compatible with the project's **Expo SDK 58** (Expo's recommended version for that SDK, normally chosen by `npx expo install`). The version is **not** chosen in this plan. It is confirmed at installation time, with 1C-3.5 approval. If Expo's version service can't be reached from the working environment (as seen earlier; IMPLEMENTATION-STATUS note 3), the install is done on the owner's computer, or with the version confirmed from Expo's SDK 58 documentation.
    - It is installed only with the increment's approval, and goes into the same new development build as the orientation unlock.
    - The dependency audit, secret scan and Android bundle check must pass after adding it.
  - **Keyboard in landscape:** the keyboard covers most of a short screen. Forms and sheets must be scrollable and keep Save / Cancel reachable; this is the iPhone fix pattern applied everywhere.

### 6.4 What can be built before the native change
All width and height layouts can be built and unit-tested first. On devices:
- **Phones:** checked by changing text size and, once unlocked, by rotating in Expo Go (iPhone).
- **Tablets:** checked in portrait, or in landscape where the Android 16 large-screen rule already allows it.

The orientation unlock itself is one configuration line, applied at the start of 1C-3.5 with approval.

### 6.5 Device testing plan (portrait and landscape)
1. **Phones (available):**
   - Galaxy A06 and iPhone 13 Pro Max in both orientations: ORI-01 – ORI-10, covering:
     - rotation on the list, Details, Edit and the price sheet;
     - typed text, scroll position and filters kept;
     - the keyboard in landscape;
     - notch and cut-out edges;
     - 130 % text;
     - Remove animations / Reduce Motion;
     - rotating 10 times on Details and Edit with no lost state, no crash and no burst of requests (refreshes stay throttled by the 30-second rule).
   - A06 in landscape needs the new development build. The iPhone is tested in Expo Go.
2. **Android tablet** (when available) with the new build: TAB-01 – TAB-12 in portrait and landscape, covering the grid, two panes, rotation, split-screen, keyboard and text size.
3. **iPad** (when available): Expo Go first, as an early check.
4. **Final iOS verification (required before the iOS release gate and before release for real-shop use):**
   - The final iPhone and iPad checks must all be completed on an approved **iOS development build or TestFlight build**, because Expo Go isn't final evidence. They are:
     - orientation in portrait and landscape;
     - safe areas (notch, Dynamic Island, home indicator);
     - the relevant release-readiness checks: the iOS runs of the DET, ORI and TAB checklists, keyboard behaviour, text size, Reduce Motion and VoiceOver, and a cold-start session restore.
   - **When:** before the **iOS release gate**, the gate at which iOS is released for **real-shop use**, and before any such release. iOS is not released for real-shop use until these checks pass. **Which gate that is (G2, or the pilot gate if iPhones take part in the pilot) is not yet decided:** owner decision **IG-1** (§10), pending evidence on whether iPhones will be in the pilot.
   - Recorded as **NOT TESTED until completed.** Stage 1C-3 itself can be accepted with this item NOT TESTED; it blocks only the iOS release.
   - **Separate approvals (decision B-2, §10):** the Apple Developer account, and the iOS build itself. They are not part of the Android build approval (B-1). **No Apple build or installation is started by this plan.**
5. **Breakpoint confirmation:** for each device, record the measured width × height in dp in both orientations, from a development-only overlay in the component gallery. Adjust the provisional breakpoints if a common device lands awkwardly near a boundary.
6. **Recording:** owner-reported PASS, PARTIAL, NOT TESTED or BLOCKED. Devices not available are recorded as NOT TESTED, never assumed.
7. **The full checklists** (ORI, TAB) are in §8.1.

## 7. Implementation sequence and acceptance criteria

Each increment is implemented only after approval, and reported for review. It is committed and pushed only with approval, and must pass CI. There is no database change and no new package, unless a §10 decision approves one.

### 7.0 Status vocabulary and tracker (revision 12)

Every increment, and every check, uses exactly these words, so planned, built, tested and approved work are never confused:

| Status | Means | Evidence required |
|---|---|---|
| **PLANNED** | Written in this plan; nothing built | — |
| **APPROVED TO START** | The owner approved implementation | The owner's message |
| **IMPLEMENTED** | Built; automated checks pass locally | Test counts in IMPLEMENTATION-STATUS |
| **COMMITTED (CI)** | Committed and pushed; CI passed | Commit hash and CI run |
| **DEVICE-TESTED** | Owner-reported PASS / PARTIAL / NOT TESTED / BLOCKED per check, on named devices | The device-test log; never inferred from CI |
| **OWNER-APPROVED** | The owner accepted the increment or checkpoint | The owner's message |

| Increment | Status (26 Nov 2026) | Device evidence |
|---|---|---|
| 1C-3.1 Product Details | COMMITTED (CI) `7064d4d`, B-3 `225044d` | DET-01, DET-11, DET-15 PASS on both phones; the rest NOT TESTED |
| 1C-3.2 Design system and gallery | COMMITTED (CI) `cdae923`; **C-1b OWNER-APPROVED** | GAL checks not reported individually |
| 1C-3.3 Today, navigation, Products | COMMITTED (CI) `8cef172` (CI #70) | RD-01 – RD-14 NOT TESTED |
| 1C-3.4 Sign-in and onboarding | COMMITTED (CI) `9c8584f` (CI #73; 28 Nov 2026; brand assets in `d5cdf4a` just before it) | D1-01 – D1-12 and TC-DEV steps 1 – 11 NOT TESTED for 1C-3.4 |
| 1C-3.5 Responsive layouts and orientation | COMMITTED (CI) `ba4f0a7` (CI #74; B-1 in part, D-1, D-2, D-3 approved); Android development build NOT authorised | ORI-01 – ORI-10 and TAB-01 – TAB-12 NOT TESTED |
| 1C-3.6 Launch screen (splash) and app icon | PLANNED. All its decisions made (LG-1, LG-1a, VI-1, LG-2, SP-1 – SP-4); needs a new build (B-1 / SP-4) | — |
| 1C-3.7 Motion and micro-interactions | PLANNED | — |
| 1C-3.8 Final accessibility, performance and cross-device verification | PLANNED | — |

**Sequence (owner, 26 Nov 2026):** complete the Products redesign (1C-3.3 device checks) → sign-in and onboarding (1C-3.4) → responsive layouts and orientation (1C-3.5) → launch screen (1C-3.6) → motion (1C-3.7) → final checks (1C-3.8). **One architectural adjustment, approved where practical (SP-4, 26 Nov 2026):** the launch screen's native configuration could be added to the **same** new Android development build as 1C-3.5 (orientation unlock and safe areas), if its artwork and package are approved by then. That saves one build and one reinstall on the A06; the launch screen's JavaScript hand-over and its verification still happen in 1C-3.6.

### 1C-3.1 Product Details (functional) and the Review-2 fixes
**Status (revision 10): committed in `7064d4d` (CI #58 passed); Edit-pencil correction (B-3) in `225044d` (CI #59 passed). Device checks: DET-01, DET-11 and DET-15 PASS on both phones; the rest NOT TESTED ([device log](../testing/DEVICE-TEST-LOG.md)).**

**Delivers:**
- the `detail` route and the §5.2 flows;
- Product Details built with the current components;
- the average-cost, last-known, unknown and margin rules as pure functions (`products/costInfo.ts`), with a one-row cost-history read in `ProductsService`;
- the archived, category and not-found states;
- freshness and the unconfirmed-request check on Details;
- a shared "latest request wins" guard (`ui/useLatestRequest.ts`, or a pure helper and hook) applied to Details, the form, Cost correction and Categories (Review-2 finding 1). It also prevents a second identical load while one is running (finding 3).

**Acceptance:**
- Tapping a row opens Details, never the form directly. Back keeps the list position, search, filters and sort.
- Details shows every field in §5.1. Estimates are labelled "(about)"; confirmed values aren't.
- Edit opens the existing form. Save and Cancel return to Details (refreshed after a save). After a successful Add, the new product's read-only Details opens (A-1).
- Quick price works from the list and from Details.
- Archived: Restore is available, and changes are blocked with the reason. Not found: a safe state.
- Freshness, the change note and the `product_changed` protection behave as in Increment 2b.
- On the form, Cost correction and Categories, an older answer never replaces a newer one, and no duplicate first load happens.
- **Automated tests:**
  - **costInfo, all four states with their labels:**
    1. **Current:** stock value ÷ quantity, with rounding half-up to the pesewa.
    2. **Last known:** stock 0 or below, `cost_known` true, and the newest non-null history row is used, with its date.
    3. **Unknown:** `cost_known` false, even with an older non-null row; or stock 0 or below with only null rows or none; or stock above 0 with a negative stock value.
    4. **Unavailable:** a failed read, which never falls back to a figure.
  - **Margin:** margin % = (price − cost) ÷ price × 100, for example GH₵ 10.00 / GH₵ 8.00 gives 20 %, not 25 %; rounding; a loss when cost is above price; **shown only for state 1**; **hidden for states 2, 3 and 4**, each with its own wording; the zero-price guard.
  - **Navigation stack:** detail, edit and back flows; save returning to Details; Back.
  - **Latest-request guard:** an older answer is ignored; a duplicate load is skipped.
  - **API (local stack):**
    - the cost-history read returns the latest row only;
    - isolation: another shop reads nothing;
    - **stock-zero fallback, exact behaviour:**
      - create a product with stock and a cost, so a non-null row exists;
      - adjust the stock to 0, so the newest row has `avg_cost` null;
      - the read returns the **earlier non-null row**, giving state 2 with that average and date;
      - with `cost_known` false, the result is state 3 even though the non-null row exists;
    - a product whose history has only null `avg_cost` (created with no cost) gives state 3;
    - a failed read (simulated lost connection) gives state 4.
  - All existing suites green.
- **Devices** (A06, iPhone): DET-01 – DET-14 (§8.1), plus D2-11/12/13 and MD-09/10 again.

### 1C-3.2 Design system v2 and component gallery (no screen redesign yet)
**Status (26 Nov 2026): committed in the commit "Stage 1C-3.2: design system v2 and component gallery". GAL-01 – GAL-13 NOT TESTED; Checkpoint C-1b NOT yet approved.** Code: `app/src/ui/kit/` and `app/src/screens/dev/ComponentGallery.tsx`, reached from a development-only row in the More tab. No existing screen uses the kit yet; no package, native or configuration change.

**Delivers:**
- tokens v2 (meaning-based, with tonal scales and contrast pairs), with the old token names kept as aliases so nothing changes visually;
- `AppText` (system font, P-4);
- primitives in `ui/kit/`: Button, TextField with a money prefix, Card, ListRow, StatusBadge, Chip, Banner, Sheet (with the iPhone keyboard fix pattern), Skeleton variants, EmptyState, Toast, Stat, SectionHeader, ScreenScaffold (header, freshness line, banners, maximum-width scroll area);
- the redrawn icon set;
- `useLayout()` width and height classes (§6.1), with provisional dp breakpoints in one constant, and a development-only overlay showing the current dp size and class;
- a **component gallery** screen reachable only in development builds (`__DEV__`), for review on the A06 and the iPhone;
- the approved [spec 08 revision 2](../product-specification/08-visual-design.md) (C-1a, 25 Nov 2026) applied in the colour roles, tokens and kit;
- **the control hierarchy (owner decision B-4, 25 Nov 2026).** Oversized buttons throughout the app are undesirable; the gallery defines and shows four levels, from lightest to heaviest:
  1. **compact icon-only actions**, only where the meaning is universally clear (for example edit, close, back), always with a spoken label and a 48 dp touch target;
  2. **small text actions** where an icon alone would be ambiguous;
  3. **medium buttons** for ordinary actions;
  4. **large primary buttons** only for genuinely important actions (for example "Save product", "Save price").

  It avoids oversized buttons, excessive padding and unnecessary visual weight, so the interface feels contemporary, refined and commercially polished. Not every button becomes an icon: clarity, usability and accessibility come first. The gallery shows each level in all its states and at 100 %, 130 % and the largest text size. Which existing buttons move to which level is decided screen by screen in 1C-3.3 and 1C-3.4, after C-1b.

**Acceptance:**
- No existing screen changes appearance; all tests green.
- The four control levels (B-4) are in the gallery, each with its intended use, and no gallery control is larger or heavier than its level needs.
- Every primitive is shown in the gallery in all its states (normal, pressed, disabled, loading, error), at 100 %, 130 % and the largest text size, with reduced motion on and off.
- Contrast pairs meet WCAG AA (an automated test on the token pairs).
- System font only: an automated check finds no `fontFamily` and no font assets.
- **No text-scaling cap:** an automated check finds no `maxFontSizeMultiplier` and no `allowFontScaling={false}` in the kit and the gallery; every primitive works at the largest text size by wrapping or growing.
- The three colour corrections (V-3) are applied in the colour roles: success text `#166B3E`, input outlines `#857E74`, light header `#EEF6F1`.
- **Width- and height-class functions are unit-tested.** This includes the **short** height class:
  - below 480 dp is short; 480 dp and above isn't;
  - the A06 and the iPhone 13 Pro Max in landscape are short;
  - a wide but short screen doesn't get the two-pane layout unless each pane can scroll;
  - the class changes when width and height swap on rotation.
- The gallery scrolls smoothly on the A06 (owner observation).

### Checkpoint C-1 (decision V-4: two parts; owner approval required for each)
- **C-1a: written specification approval. APPROVED by the owner (25 Nov 2026).** Spec 08 revision 2 is adopted as [08-visual-design.md](../product-specification/08-visual-design.md), specification set revision 5.2.
- **C-1b: physical review after 1C-3.2.** The owner reviews the component gallery, the icon set and the contrast table on the **Galaxy A06 and the iPhone**, including the largest text size.

**No screen is redesigned until C-1a and C-1b are both approved.** Changes requested at C-1b go back into 1C-3.2. **C-1b: APPROVED by the owner (26 Nov 2026)** after a physical review on the Galaxy A06 and the iPhone 13 Pro Max.

### 1C-3.3 Redesign: Products area
**Status (26 Nov 2026): committed in `8cef172` (CI #70 passed). Scope per decision B-5: the Products area (list, rows, search and chips, quick price sheet, Details, Add and Edit forms, Categories, Cost correction) plus Today, the tab bar, the More tab, the account panel and the Sell and Customers previews. Confirmations per B-6. Business logic, data loading, freshness and services unchanged. Device checks RD-01 – RD-14 (§8.1) NOT TESTED.**

**Delivers:** the list, rows, Details, Add and Edit forms, quick price sheet, Categories and Cost correction on the v2 kit and approved tokens, with the empty, loading and error states (§5.3). Behaviour and wording unchanged, apart from approved changes.

**Acceptance:**
- These screens use only kit primitives and v2 tokens; an automated check finds no hard-coded colours or font sizes in them.
- The D2 and MD checks for these screens pass again on the A06 and the iPhone, and the iPhone sheet checks pass again.
- Readable at 130 % and at the largest size, with nothing clipped.
- **A06 performance:** with 35 or more seeded products, scrolling, opening Details and opening the sheet are smooth, with no visible stutter (owner observation), and there is no slower first load than at `75f8aa6`.

### 1C-3.4 Redesign: sign-in and onboarding (Today, tab bar, More and account delivered in 1C-3.3)
**Scope note (decision B-5, 26 Nov 2026):** Today, the tab bar, More and the account panel, and the text-scaling cap removals (tab bar, brand text, avatar, the logo and alert-icon exceptions) were delivered early in 1C-3.3. 1C-3.4 is now **sign-in and onboarding** (Welcome, Log in, Sign up, Check email, Set new password, Shop setup, Config error), plus its re-checks.

**Status (28 Nov 2026): committed in the commit "feat(ui): move sign-in and onboarding to the v2 design system (Stage 1C-3.4)"; device checks NOT TESTED.** Welcome, Log in (and Reset password), Sign up, Check email, Set new password, Shop setup and Config error, plus the start-up loading states and the "Link problem" and "Can't connect" screens in `AppRoot.tsx`, are on the v2 kit. A branded, keyboard-aware layout (`BrandedScreen`) and a branded loading screen (`BrandedLoading`: Warm White, brand mark, one line, spinner; also the look-alike fallback planned for 1C-3.6) were added to the kit, with a password Show / Hide action on `TextField`, radio semantics for one-of-several chips (type of shop) and an envelope icon. **Every Supabase call, validation, message and flow is unchanged** (the diff outside JSX is only the loading component). **Regression fixed:** since 1C-3.3 the kit `TextField` left autocorrect on (the v1 field turned it off); it is now off by default, so product names, prices and emails stay as typed. **No screen uses the v1 kit any more** (automated check). The in-app brand mark keeps the 1C-3.3 geometry until 1C-3.6 integrates the approved refined artwork.

**Delivers:** sign-in and onboarding on the v2 kit. Auth validation, messages and flows unchanged. *(Today on the shared card, the new tab bar and the removal of every text-scaling cap, originally listed here, were delivered in 1C-3.3; the automated "no cap anywhere" check is already in CI.)*

**Acceptance:**
- As for 1C-3.3.
- The Increment 1 checks (D1-01 – D1-12) and the TC-DEV journey steps re-run on the A06, and a cold start on the iPhone.
- At the largest text size, the tab bar shows every label in full (wrapped if needed) on the A06 and the iPhone. No text-scaling cap or disabled scaling remains anywhere in the app (automated check).
- The KI-1 cold-start re-check on the installed build.

### 1C-3.5 Responsive layouts: portrait and landscape on all devices
**Status: committed in `ba4f0a7` ([CI #74](https://github.com/Augustuscaleb/shopmate-ghana/actions/runs/46326020983) passed, 29 Nov 2026), including the Cost correction landscape fix (product name kept as a caption in the short header; the confirmation names the product; RSP-07) (B-1 in part, D-1, D-2, D-3 approved); every ORI and TAB check NOT TESTED; the Android development build NOT authorised.** What was built:
- **Orientation:** `"orientation": "default"` in `app/app.json` (the only configuration change).
- **Safe areas (S-1):** `react-native-safe-area-context` `~5.11.1` (the version in Expo SDK 58's own list of bundled native modules; Expo's version service was unreachable from the working environment, so it was installed with npm at that exact range). `SafeAreaProvider` (with the initial window metrics) wraps the app. The fixed allowances (`TOP_INSET`, `NAV_BAR_ALLOWANCE`, the module `ui/layout.ts`) are removed; real insets are applied on all four edges: headers (status bar, notch, Dynamic Island), the tab bar (navigation bar, home indicator), side cut-outs in landscape (every header, list, scroll body, footer, toast and sheet), and the screens without a tab bar (sign-in, Welcome, account panel, gallery). Content above the tab bar doesn't add the bottom inset twice. **Sheets on Android:** the modal is drawn edge to edge (status and navigation bars translucent) and has its own `SafeAreaProvider`, so the insets match the area it draws on; it is never taller than the window below the top inset, and on iOS it allows every orientation (a modal otherwise forces portrait). In two panes, each pane adds only its own side's inset.
- **Layouts (§6.2):** pure rules in `ui/kit/layoutClass.ts` (`effectiveWidth` for D-1, `allowsTwoPanes`, `listPaneWidth`, `productColumns`, `restoreRow`, `todayLayout`, `detailsLayout`, `sheetMaxWidth`). Products: one column on compact screens, a two-column grid on medium screens and phones held sideways, and on tablet-sized screens the list (about 40 %, at least 320 dp) beside Details with a "Choose a product" placeholder; choosing another product replaces the one shown, and Back clears the selection first. Today: the three stat tiles in one row from medium width or when short; two columns on expanded, not-short screens; a smaller hero when short. Details: a smaller price and the figures in one row when short or wider. Sheets centred and at most 640 dp wide from medium width. Short screens: the header is one line (Back, title, action; subtitle left out); Welcome scrolls with a smaller mark.
- **Keyboard:** on short screens the form footer (Save / Cancel) moves to the end of the scrolling form, so it is always reachable by scrolling with the keyboard open; elsewhere the fixed footer stays above the keyboard as before. Sheets scroll within the visible height.
- **State on rotation:** the Products area always renders the same tree in one and two panes (only styles change), so rotation keeps the selected product, typed text, search, filters, sort and the screens underneath. The list's column change rebuilds only the list and returns it to the first visible product (D-2); typed search text is kept, though the keyboard closes if it was open in the search field at that moment.
- **Development overlay:** the gallery shows the dp size, the real insets, the effective class, the product columns and the Today layout, for the breakpoint confirmation (§6.5 item 5).
- **Tests:** LAY-01 – LAY-14 (boundaries 599 / 600 / 839 / 840 wide and 479 / 480 high, columns, panes, D-1, D-2, Today, Details, sheets), INS-01 – INS-05 (inset rules), PNAV-20 – PNAV-24 (two-pane navigation and Back), RSA-01 – RSA-09 and RSP-01 – RSP-06 (static guards: orientation, package version, provider, no fixed insets, one inset source, sheets, list restore, stable two-pane tree, short-screen footer, v1 files kept). Three earlier source guards (QPS-02, QPS-03, PDS-01) were updated to the new code without loosening what they check.
- **Not done in this increment:** the Android target SDK of the new build (needs the build); breakpoint confirmation from measured sizes (needs the owner's devices); every ORI and TAB check.

**Delivers:**
- the §6.2 width- and height-class layouts on Products, Details, forms, sheets and Today;
- the two-pane products view on expanded screens that aren't short;
- state kept on rotation and in split-screen;
- landscape handling of the keyboard;
- exact safe-area insets through `react-native-safe-area-context` (decision S-1), replacing the fixed allowances in `ui/layout.ts`.
- **Only with approval at the start of this increment:**
  1. the global orientation unlock, `"orientation": "default"` in `app/app.json` (§6.3);
  2. installing `react-native-safe-area-context` (the only new package in Stage 1C-3);
  3. one approved **new EAS development build** for Android containing both, and an iOS build only if approved.

**Acceptance:**
- **Phones:**
  - portrait layouts unchanged from 1C-3.4;
  - landscape layouts on the A06 (new build) and the iPhone (Expo Go) are usable;
  - no content under the notch, cut-out or home indicator, using the real insets (S-1);
  - keyboard and forms reachable;
  - ORI-01 – ORI-10 PASS, or recorded with the reason.
- **Tablets:** medium and expanded layouts don't stretch (content has a maximum width, the grid adapts, panes resize); TAB-01 – TAB-12 run on an Android tablet with the new build, or recorded as NOT TESTED or BLOCKED. iPad results in Expo Go are recorded as early checks, not as final orientation evidence.
- Rotation and split-screen keep the selection, typed text, filters, sort and scroll position. In two panes, Back clears the selection first.
- **Unit tests:** width and height classes at the boundaries (599 / 600 / 839 / 840 wide, 479 / 480 high), column counts, pane rules, and the short-layout rules.
- **Breakpoints:** confirmed, or adjusted, from the measured device sizes (§6.5), and the adjustment recorded.
- **Android target SDK:** the actual target SDK of the new development build is confirmed and recorded (§6.3).
- **Final iOS verification:** iPhone and iPad orientation, safe areas and the relevant release-readiness checks on an approved iOS development or TestFlight build. Recorded as **NOT TESTED** until completed (§6.5, item 4). It's required before the iOS release gate and before release for real-shop use, not for accepting 1C-3.5.
- **A06 performance:** rotating does not stutter or reload data beyond the normal throttled refresh (owner observation).

### 1C-3.6 Native launch screen and start-up hand-over (new in revision 12)
**Status: PLANNED.** Decisions LG-1, LG-1a, VI-1, LG-2, SP-1 – SP-4 made (26 Nov 2026); needs a new development build (shared with 1C-3.5 where practical, SP-4; B-1).

**Delivers (§5.4):**
- ShopMate launch-screen artwork and app icon from the master SVG (§5.4.1), replacing every Expo placeholder (LG-1, VI-1, LG-2): image assets at the platform resolutions, the mark inside the masked-icon safe area; the in-app `BrandMark` updated to the same refined geometry;
- `expo-splash-screen` (SP-1; SDK 58-compatible version via `npx expo install`) and its config plugin in `app/app.json`: Warm White background (SP-2) and the splash image, the same in light and dark system appearance;
- the hand-over: hold the launch screen until session restoration and the first screen are ready and hide it immediately then, with a 3 s upper limit (SP-3) and an in-app loading screen identical in look as the fallback; the two current spinner screens become that branded fallback;
- the decision logic as a pure, unit-tested module (when to hide; which first screen; the time limit; errors), so it is tested without a device.

**Acceptance:**
- **Automated:** the start-up decision module covers: session restored (signed in, with and without a shop), no session, secure-storage error, slow start past the limit, and offline; a configuration check confirms the splash plugin is present, its background equals the approved token, and the launcher and splash images are **not** the Expo template files (compared by hash).
- **Devices:** SPL-01 – SPL-12 (§8.1) on the Galaxy A06 (development build) and, for iOS, on an approved iOS build only (B-2); in Expo Go the app's launch screen can't be seen, so iOS launch-screen checks stay **NOT TESTED** until an iOS build exists. Tablets: SPL-10 when available.
- No white or blank frame between the launch screen and the first screen on the A06 (owner observation, cold start ×5); start-up is not slower than before (the launch screen is never held for network data).
- Dependency audit, secret scan and the Android bundle check pass with the new package.

### 1C-3.7 Motion, micro-interactions and accessibility (was 1C-3.6)
**Status: PLANNED.**

**Delivers (§5.5):**
- the motion tokens (`quick`, `standard`, `emphasis`, `sheet`, `exit`) and easings in `ui/motion.ts`, unit-tested, used everywhere;
- screen push and pop transitions on the hand-built stacks; tab content fade and the active-tab indicator transition;
- press feedback (scale and pressed colour) on every tappable element in the kit;
- list and card entrances on first load only (staggered, at most 8);
- bottom-sheet rise and fall with the backdrop; toast in and out; skeleton-to-content cross-fade; error and empty-state fades;
- success feedback after add, edit, price change, archive, restore and cost correction: toast plus a short tint flash on the changed item (MO-3);
- all on the native driver, nothing running while idle, nothing animating under Reduce Motion / Remove animations; no new package (haptics only with MO-1);
- an accessibility pass: screen-reader labels and reading order, focus order on forms, announcements for toasts and errors, touch targets, contrast, 130 % and the largest text size.

**Acceptance:**
- **Automated:** the motion tokens and the reduced-motion rules (every duration 0, no loop, no entrance offset) are unit-tested; a static check finds no animation library import, no `useNativeDriver: false`, and no `LayoutAnimation`.
- **Devices:** MOT-01 – MOT-14 (§8.1) on the A06 and the iPhone.
- Animations never block input: a tap during any transition is handled; Back works mid-transition.
- With Remove animations (Android) or Reduce Motion (iOS) on, nothing fades, slides, scales or pulses; toasts still appear and are announced.
- TalkBack on the A06 and VoiceOver on the iPhone can complete: open Products, open Details, Edit, Save, Change price; focus is never moved by an animation.
- **A06 performance:** no visible stutter when opening screens, switching tabs, opening the sheet and scrolling 35 or more products (owner observation; optionally with the development menu's performance monitor, recorded as indicative only because development mode is slower than a release build).

### 1C-3.8 Final accessibility, performance and cross-device verification (new in revision 12)
**Status: PLANNED.** No new features; fixes found here go back into the increment they belong to.

**Delivers:** the full checklist pass FIN-01 – FIN-12 (§8.1) across the device matrix (§8.2), a consolidated results table in the device-test log, and the list of anything still NOT TESTED or BLOCKED with the reason.

**Acceptance:**
- Every journey (sign in, open Today, Products, Details, Edit, Save, Change price, archive and restore, correct cost, categories, log out) completed with TalkBack (A06) and VoiceOver (iPhone).
- 100 %, 130 % and the largest text size; Remove animations / Reduce Motion; portrait and landscape; cold start with the launch screen; all on the A06 and the iPhone.
- Android tablet and iPad rows completed when the devices are available, otherwise recorded as NOT TESTED (never assumed).
- **Browser:** not applicable in Stage 1C-3 (milestone PW-1); recorded as such.
- **Stage 1C-3 completion** is an owner approval (OWNER-APPROVED) given on this evidence. The final iOS verification on an iOS build (§6.5 item 4) can still be NOT TESTED at that point; it blocks only the iOS release gate.

## 8. Testing requirements

- **Automated (CI, every increment):**
  - pure-rule unit tests: cost information, the navigation stack, width classes and panes, the latest-request guard, status badges, money formatting;
  - API tests for every new read (isolation included);
  - checks for "no fontFamily or font assets", "no hard-coded colours or sizes in redesigned screens", and "no text-scaling cap or disabled scaling" (the whole app, since 1C-3.3);
  - from 1C-3.6: the start-up decision module and the launch-screen configuration check (no Expo placeholder assets); from 1C-3.7: motion tokens, reduced-motion rules, and "no animation library, no JS-driven or layout animation";
  - every existing suite green.

  There's no React Native renderer, so screen behaviour is checked on devices.
- **Galaxy A06 (Android 16; low-end; primary performance device):** each increment's checklist; the affected D2, MD and D1 checks; 130 % and the largest text size; Remove animations; scrolling with 35 or more products; a cold start.
- **iPhone 13 Pro Max (iOS, Expo Go):**
  - the same checklists;
  - the keyboard on every form and sheet;
  - safe areas (notch, home indicator);
  - Dynamic Type at a large setting;
  - the iOS swipe-back gesture (record what happens).
- **Cross-device (iPhone and A06, or two Android phones):** MD checks on Details, for example MD-04 with Details open on the second phone, and MD-09 with the form open.
- **Orientation (all devices):** the §6.5 plan, ORI-01 – ORI-10 on phones and TAB-01 – TAB-12 on tablets.
- **Device checklists:** DET, GAL, RD, ORI, TAB, SPL, MOT and FIN are written out in full in §8.1 and copied into the device-test log when each increment starts. The gallery checks for C-1b (GAL-01 – GAL-13) were defined with 1C-3.2; SPL, MOT and FIN were added in revision 12 (all PLANNED, NOT TESTED).
- **Evidence:** owner-reported PASS, PARTIAL, NOT TESTED or BLOCKED per check, always separate from CI. No cloud verification until D11.

### 8.1 Device checklists (written out; all NOT TESTED)

Each check has a status of PASS, PARTIAL, NOT TESTED or BLOCKED (owner-reported), and is recorded separately from CI.

**DET: Product Details (1C-3.1; repeated after 1C-3.3).** Devices: Galaxy A06 and iPhone 13 Pro Max; DET-13 with two devices.

| ID | Steps | Expected result |
|---|---|---|
| DET-01 | Tap a product row's main area | Product Details opens; the edit form does **not** open |
| DET-02 | Look at Details for a product with stock and a cost | Name, category, unit, selling price, "Average cost (about)" with a figure, stock with its unit, low-stock level, stock-status word and colour, "Margin (about)" with the amount and %, "Stock value (about)" equal to stock × average cost, "Updated hh:mm" |
| DET-03 | Check the margin figure for a known case (for example price GH₵ 10.00, average cost GH₵ 8.00) | GH₵ 2.00 and **20 %** (not 25 %); estimates say "(about)"; the selling price and stock have no "(about)" |
| DET-04 | Adjust the product's stock to 0 (when Adjust stock exists; until then a product seeded and adjusted to 0 on the local stack), then open Details | "Last known average cost (about)" with "as of {date}" and the no-stock note; margin **not shown** ("Margin: not shown while there is no stock"); **Stock value (about) hidden** |
| DET-05 | Open Details for a product created with no cost | "Average cost: Not known" with the restock hint; margin "Not known"; Stock value (about) hidden |
| DET-06 | (a) Details open for a product with stock and a cost; airplane mode on; leave the app for at least 30 seconds and return (or tap Try again). (b) Separately, airplane mode on, then open a product from the list | (a) Price and stock stay, with "Last updated hh:mm · couldn't refresh" and the "Couldn't refresh" banner; Average cost "Not available right now", no figure (not even the earlier one); Margin "Not available right now"; Stock value (about) hidden. (b) "We couldn't load this product" or the offline message, with Try again; no figures. In both, after reconnecting and Try again, the correct state shows |
| DET-07 | A product whose cost is above its price | Margin shows a minus sign, the danger colour and the word "Loss" |
| DET-08 | Archive the product from Details (confirm) | Stays on Details; "Archived" banner; Edit, Change price and Correct cost price disabled with "Restore it to make changes"; Restore restores it |
| DET-09 | A product in an archived category; a product with no category | "{Name} (archived)"; "No category" |
| DET-10 | Edit → change a field → Save | Returns to **Details**, refreshed, showing the change and "… saved" |
| DET-11 | Edit → Cancel (and separately, Android Back from Edit) | Returns to Details; nothing changed |
| DET-12 | From a scrolled, filtered and searched list, open Details, then Back | List with the same search text, filters, sort and scroll position |
| DET-13 | Two devices: Details open on B; A changes the price; B returns to the app or the screen | B shows the new price without a restart; "This product was changed on another device" appears only for the other device's change |
| DET-14 | Add a product and save (A-1) | The new product's read-only Details opens |
| DET-15 | On Details, look top-right in the header; tap the pencil. With TalkBack or VoiceOver on, move to it. Then archive the product and look again (owner decision B-3) | A compact pencil, no large green Edit button anywhere on the page; one tap (an easy target) opens the edit form, and Back returns to Details; the screen reader says "Edit product, button"; when archived it is dimmed, does nothing, and is announced as disabled with "Archived. Restore it to make changes." |

**GAL: component gallery, Checkpoint C-1b (1C-3.2).** Devices: Galaxy A06 and iPhone 13 Pro Max, the app run in development mode (Expo Go or the development build connected to the development server). C-1b is the owner's decision after these checks; requested changes go back into 1C-3.2.

| ID | Steps | Expected result |
|---|---|---|
| GAL-01 | Open the More tab; tap "Component gallery (Development only)"; then Back at the top, and separately (A06) the Android system Back | The gallery opens with a light header; both Backs return to More. The row doesn't appear in a release build |
| GAL-02 | Look at "This screen" at the top | Shows the screen size in dp, the layout class (compact on both phones upright), the text size in % and Reduce Motion |
| GAL-03 | "Control hierarchy (B-4)": compare the four levels | Icon action, text action, medium button and large primary are visibly lighter to heavier; nothing looks oversized or heavy; the purpose of each is clear |
| GAL-04 | "Buttons": press and hold each kind; tap "Save price"; read the disabled one; tap "Archive product" | Pressed state shows; "Save price" shows a spinner, then a toast; the disabled button shows its reason; Archive asks for confirmation first |
| GAL-05 | "Icon actions" and "Screen header": tap the pencils; with TalkBack or VoiceOver on, move to them | Easy to tap (48 dp target); read as "Edit product, button" or the shown label; the disabled one is announced as disabled with its reason; the light header reads clearly |
| GAL-06 | "Text fields": tap a field; type 1.234 in Selling price | The keyboard opens only when tapped; GH₵ prefix shown; the outline turns green when focused; a red error with an icon appears; the typed text stays |
| GAL-07 | "Bottom sheet": open it; tap the price field; with the keyboard open, scroll the sheet; close it with Close, Cancel and the backdrop | The keyboard doesn't open by itself; the field and "Save price" stay reachable above the keyboard; each way closes the sheet |
| GAL-08 | "Chips", "Cards", "Rows", "Banners", "Feedback", "Loading": tap chips, rows and "Show a toast"; switch the loading example | Selected chips show a tick; badges always have a word; the long product name wraps; the toast appears and fades; skeletons look like the content; the empty state has one action |
| GAL-09 | "Typography", "Colour", "Contrast", "Icons", "Spacing" | Text is legible in daylight; every kit pair in the contrast table says Pass; the icons look like one family and are recognisable |
| GAL-10 | Set the phone's text size to about 130 %, then the largest; scroll the whole gallery | Nothing is cut off or overlapping; labels wrap; buttons and rows grow; figures stack ("Cards" says 1 per row); the header and section bar still work |
| GAL-11 | Turn on Remove animations (A06) / Reduce Motion (iPhone); press buttons, show a toast, open the sheet, look at "Loading" and "Motion" | Nothing fades, scales or pulses; content appears at once; "Motion" says Reduce Motion is on |
| GAL-12 | Galaxy A06: scroll the whole gallery quickly, up and down; tap the section chips | Scrolling stays smooth with no visible stutter; jumping to a section is immediate |
| GAL-13 | Record the size shown in "This screen" on each phone (plan §6.5 item 5) | A06 and iPhone widths and heights in dp are recorded, to confirm the provisional breakpoints |

**RD: redesigned screens (1C-3.3).** Devices: Galaxy A06 and iPhone 13 Pro Max, local development stack, fictitious data. The D2, MD, DET and QPS checks for these screens are also repeated (plan acceptance).

| ID | Steps | Expected result |
|---|---|---|
| RD-01 | Open the app and look at Today | Light header with the ShopMate mark, the greeting, the shop name and the date, reference and Pilot tags; Today's revenue card with the gold edge; three figure tiles; quick actions as calm cards; recent activity. No large green blocks |
| RD-02 | On Today: pull down to refresh; tap the Products tile; tap each quick action | Refresh shows the spinner and "Updated hh:mm"; Products opens the list; Add a product opens the form; Record a sale and View reports open their previews |
| RD-03 | Use the bottom tab bar: every tab, then the system Back (A06) | The selected tab is green with a tinted pill and a word; Back steps back as before (Products screens, then Today, then leave) |
| RD-04 | More tab, then the avatar on Today | Shop details, the Later list and Log out on light cards; the avatar opens Shop and account with Back; the gallery row shows only in development mode |
| RD-05 | Products list: search, category chips, Sort, Archived, scroll, pull to refresh | Search with Clear; chips show a tick when selected; rows show name, category and unit, price and a stock badge with a word; "Change price" is a small text action; behaviour as before |
| RD-06 | Tap "Change price" on a row; tap the field; save a new price; also close with Cancel, Close and the backdrop | The sheet has the GH₵ prefix, does not open the keyboard by itself, stays in view with the keyboard (iPhone fix), and saves as before |
| RD-07 | Open a product (Details); tap the ⓘ; tap the pencil; Back | Light header with the pencil top-right; price card; figure cards with the four cost states; Details card; actions; Edit opens the form and Back returns |
| RD-08 | Archive a product from Details, then Restore it | Archive asks for confirmation first; Restore happens at once, without a prompt, with a short message |
| RD-09 | Add a product, then edit one; type a wrong price | GH₵ prefix on money fields; the Save button sits in a bar above the keyboard and stays reachable; errors show in red with an icon; typing is kept; after Add the new product's Details opens |
| RD-10 | Correct cost price from Details: enter a cost and a reason; Save correction | A confirmation states the new cost per unit and the stock value before and after; Cancel sends nothing; confirming saves as before and shows the result |
| RD-11 | Categories: add, rename, archive and restore | Archive asks first; restore runs at once; behaviour and messages as before |
| RD-12 | Set the text size to about 130 %, then the largest; visit Today, the tab bar, the list, Details, the form and the sheet | Nothing is cut off; tab labels wrap and the bar grows; figure tiles stack; buttons and rows grow |
| RD-13 | Turn on Remove animations (A06) / Reduce Motion (iPhone) | Nothing fades, scales or pulses; toasts simply appear and disappear |
| RD-14 | Galaxy A06 with 35 or more seeded products: scroll the list, open Details, open the sheet | Smooth, with no visible stutter; the first list load is not slower than before |

**SPL: launch screen and start-up (1C-3.6; PLANNED).** Devices: Galaxy A06 with the new development build; iPhone only on an approved iOS build (B-2); a tablet when available. Expo Go can't show the app's launch screen.

| ID | Steps | Expected result |
|---|---|---|
| SPL-01 | Cold start on the A06 (development build), signed in: tap the icon | The ShopMate launch screen (approved background and mark) appears at once; then Today. No white, black or blank frame, no plain spinner screen |
| SPL-02 | Cold start, signed out | Launch screen, then Welcome / Log in directly |
| SPL-03 | Cold start, signed in but no shop yet | Launch screen, then Shop setup |
| SPL-04 | Cold start with the phone offline, signed in | The launch screen hides within the time limit; Today shows its offline state (or the branded loading screen, then the error with Try again); never stuck on the mark |
| SPL-05 | KI-1 re-check: close the app completely and reopen it 5 times | Each time: launch screen, then Today, still signed in (installed build) |
| SPL-06 | Warm start: switch away and back | No launch screen; the app returns where it was |
| SPL-07 | Phone in dark mode, cold start | The same light launch screen and light app; no dark flash |
| SPL-08 | Look at the home screen icon and the launch screen together | Same ShopMate mark; no Expo placeholder anywhere |
| SPL-09 | Hand-over: watch the transition into the first screen (Remove animations off, then on) | Smooth: at most a short fade of the content; with Remove animations on, an instant change; no logo animation |
| SPL-10 | Tablet (when available), both orientations | Centred mark, correct background, nothing stretched or cut |
| SPL-11 | iPhone on an approved iOS build (B-2): cold start, signed in and signed out | As SPL-01 / SPL-02. In Expo Go this can't be verified (Expo Go shows its own launch screen): NOT TESTED until an iOS build exists |
| SPL-12 | Time from tap to a usable first screen, 5 cold starts on the A06 | Not slower than before 1C-3.6 (owner observation, timed with a stopwatch) |

**MOT: motion and micro-interactions (1C-3.7; PLANNED).** Devices: Galaxy A06 and iPhone 13 Pro Max.

| ID | Steps | Expected result |
|---|---|---|
| MOT-01 | Open a product, then go Back; open Edit, then Back | New screens fade and rise in quickly; Back fades; taps work during the transition |
| MOT-02 | Switch between all tabs quickly | The active-tab pill and colour change smoothly; content fades; no lag or double tap needed |
| MOT-03 | Press and hold buttons, rows, cards, chips, tiles and icon actions | Each shows a pressed state (slight shrink and colour); releasing outside cancels |
| MOT-04 | Open Products for the first time; then pull to refresh, change a filter and scroll | Rows appear with a short stagger only the first time; refresh, filtering and scrolling don't re-animate |
| MOT-05 | Open and close the price sheet (Close, Cancel, backdrop), with and without the keyboard | The sheet rises and the backdrop fades; it closes faster; the iPhone keyboard fix still holds |
| MOT-06 | Save a price, edit a product, archive and restore it, correct a cost | A toast each time, plus a short highlight of the changed item or figure |
| MOT-07 | Load a screen (Today, Details) on a slow connection | Skeletons pulse while loading and cross-fade into content; the pulse stops when loaded |
| MOT-08 | Trigger an error (offline) and an empty list | The error and empty states fade in; Try again works at once |
| MOT-09 | Tap a button repeatedly and tap during a transition | No double action; nothing blocks the tap; the busy spinner keeps the button's size |
| MOT-10 | Turn on Remove animations (A06) / Reduce Motion (iPhone) and repeat MOT-01 – MOT-08 | Nothing fades, slides, scales or pulses; everything appears at once; toasts still appear and are announced |
| MOT-11 | TalkBack / VoiceOver on: open Details, save a price, show a toast | Focus is not moved by animations; the screen title is read first; the toast is announced |
| MOT-12 | Leave Today and the Products list idle for a minute | Nothing moves on screen (no idle animation) |
| MOT-13 | A06 with 35 or more products: scroll quickly, open Details, open the sheet, switch tabs | No visible stutter (owner observation) |
| MOT-14 | 130 % and the largest text size: repeat MOT-01 and MOT-05 | Transitions still smooth; nothing clipped mid-animation |

**FIN: final accessibility, performance and cross-device verification (1C-3.8; PLANNED).** Devices: per the §8.2 matrix.

| ID | Steps | Expected result |
|---|---|---|
| FIN-01 | TalkBack journey on the A06: sign in → Today → Products → Details → Edit → Save → Change price → archive/restore → log out | Every step completable; every control announced with a clear label and role |
| FIN-02 | VoiceOver journey on the iPhone, the same steps | As FIN-01 |
| FIN-03 | Largest text size on both phones across every redesigned screen | Nothing clipped or overlapping; tab labels wrap |
| FIN-04 | Reduce Motion / Remove animations on both phones across every screen | No animation anywhere |
| FIN-05 | Contrast in bright daylight (outdoors or near a window) on the A06 | Text and status words readable |
| FIN-06 | A06 performance pass: cold start, Today, list with 35+ products, Details, sheet, rotation | Smooth; start-up not slower than before Stage 1C-3 |
| FIN-07 | Portrait and landscape on both phones (after 1C-3.5) | As ORI; no regressions from 1C-3.6 or 1C-3.7 |
| FIN-08 | Android tablet (when available) | TAB checks repeated; NOT TESTED if no device |
| FIN-09 | iPad (when available), Expo Go early check | Recorded as early evidence only |
| FIN-10 | iPhone and iPad on an approved iOS build (B-2) | Final iOS evidence (§6.5 item 4); NOT TESTED until the build exists |
| FIN-11 | Browser / desktop | Not applicable in Stage 1C-3 (milestone PW-1); recorded as N/A |
| FIN-12 | Two phones, same account (MD-04, MD-09 on the redesigned screens) | Freshness and conflict behaviour unchanged |

**ORI: phones in portrait and landscape (1C-3.5).** Devices: Galaxy A06 (new development build) and iPhone 13 Pro Max (Expo Go, early; final on an iOS build, §6.5 item 4).

| ID | Steps | Expected result |
|---|---|---|
| ORI-01 | Rotate to landscape on the Products list | The layout adapts by width and height class; nothing is cut off; the header is one line (short) |
| ORI-02 | Rotate on Product Details | Details stays open on the same product; all fields reachable by scrolling |
| ORI-03 | Type in the Edit form, then rotate both ways | Typing kept; Save / Cancel reachable; no data lost |
| ORI-04 | Open the quick price sheet and rotate, with and without the keyboard | The sheet stays usable; field and buttons reachable; typed price kept |
| ORI-05 | Landscape with the keyboard open on a form | The focused field and Save / Cancel are visible or reachable by scrolling |
| ORI-06 | Landscape: check the notch, Dynamic Island, cut-out and home indicator edges | No text or button under them; the real insets are applied |
| ORI-07 | Scroll and filter the list, then rotate | Scroll position, search, filters and sort kept |
| ORI-08 | About 130 % and the largest system text size, in landscape | Readable; nothing clipped; the tab-bar labels shown in full (wrapping allowed); sheets scroll |
| ORI-09 | Remove animations (Android) / Reduce Motion (iOS) on, then rotate | No fades or scaling; the layout still adapts |
| ORI-10 | Rotate 10 times on Details and on the Edit form | No crash; no lost state; no burst of server requests (refreshes stay throttled) |

**TAB: tablets in portrait and landscape (1C-3.5).** Devices: an Android tablet with the new development build; an iPad in Expo Go (early), then on an iOS build (final).

| ID | Steps | Expected result |
|---|---|---|
| TAB-01 | Open Products in portrait | A medium or expanded layout as measured; a grid or list without stretched rows |
| TAB-02 | Rotate to landscape on Products | Expanded: list and Details side by side, list about 40 % (at least 320 dp) |
| TAB-03 | Select products one after another in two panes | The right pane shows each selection; the list keeps its scroll position |
| TAB-04 | In two panes, press Back | The selection clears first; a second Back behaves as on a phone |
| TAB-05 | Edit from the Details pane, Save | Edit opens full screen or as a centred sheet (at most 640 dp); after saving, the Details pane is refreshed |
| TAB-06 | Rotate from two panes to portrait with a product selected | Details shown full screen if the class becomes compact; otherwise the panes resize; the selection is kept |
| TAB-07 | Type in a form, then rotate | Typing kept |
| TAB-08 | Split-screen / multi-window (Android split screen; iPad Split View and Slide Over) at a narrow width | The layout follows the window's width class (it can be compact); nothing breaks |
| TAB-09 | Keyboard in both orientations on forms and the price sheet | The field and Save / Cancel reachable |
| TAB-10 | Today in portrait and landscape | Tiles in one row (medium) or two columns (expanded); nothing stretched |
| TAB-11 | About 130 % and the largest text size | Readable; nothing clipped |
| TAB-12 | Remove animations / Reduce Motion, then rotate and open screens | No animation; the layouts are correct |

### 8.2 Cross-platform verification matrix (revision 12)

Nothing is assumed to behave the same on every platform. Where each item can actually be verified:

| Item | Android phone (A06) | iPhone 13 Pro Max | Android tablet | iPad | Browser / desktop |
|---|---|---|---|---|---|
| Redesigned screens, text size, Reduce Motion | Expo Go or dev build | Expo Go (early); iOS build (final) | Dev build (when available) | Expo Go (early); iOS build (final) | N/A until PW-1 |
| Orientation and safe areas (1C-3.5) | **New dev build** (orientation is native config) | Expo Go may follow the config (to confirm); iOS build final | New dev build; Android 16 may already rotate large screens (§6.3) | iOS build final | N/A |
| **Launch screen (1C-3.6)** | **Dev build only** | **iOS build only** (Expo Go shows its own) | Dev build | iOS build | No native launch screen; PW-1 plans the page's first paint |
| Start-up hand-over and session restore | Dev build (KI-1 re-check on the installed build) | Expo Go for the in-app part; iOS build for the launch screen | Dev build | iOS build | PW-1 (different session storage) |
| Motion and micro-interactions (1C-3.7) | Expo Go or dev build; **A06 is the performance reference** | Expo Go or iOS build | Dev build | Expo Go or iOS build | PW-1 (web animation support to be assessed) |
| TalkBack / VoiceOver | TalkBack | VoiceOver | TalkBack | VoiceOver | NVDA / VoiceOver in PW-1 |

**Known platform-specific limitations to document during implementation:**
- **Expo Go** can't show the app's launch screen or apply new native configuration; results from it are early checks only.
- **iOS** caches the launch screen; a change may need a reinstall or a phone restart before it shows.
- **Android 12+** masks the launch icon to a circle and limits its size; no full-screen launch image.
- **Android Remove animations** is detected only at scale 0 (partial animation scales aren't detected).
- **Modal** sheets use the platform modal; their animation and the keyboard behave differently on Android and iOS (the iPhone fix is kept).
- **The iOS swipe-back gesture** isn't supported by the hand-built stack (§5.2).
- **Development builds are slower than release builds;** performance observations in development mode are indicative, and the final A06 check uses the installed build where possible.

## 9. Risks and dependencies

| Risk | Mitigation |
|---|---|
| Redesign scope grows | Written spec approval (C-1a), kit first, then the physical gallery review (C-1b); one area per increment; a list of what's out of scope |
| Regressions in tested flows | Behaviour stays in tested services and pure modules; affected checklists re-run per increment |
| Galaxy A06 performance | No list shadows, no blur, native-driver animations only, capped staggering, checks with 35 or more products. A06 smoothness is an acceptance criterion in 1C-3.3, 1C-3.5, 1C-3.6, 1C-3.7 and 1C-3.8 |
| iOS-only layout and keyboard issues | The shared Sheet carries the proven iPhone fix; keyboard checks on every form |
| Expo Go differs from development builds (orientation especially) | Expo Go results recorded as early checks; final orientation evidence needs the new build |
| Spec 08 conflict | Written revision approved at C-1a and the gallery confirmed at C-1b, before any screen redesign |
| Cost shown wrongly | Pure, tested rules; "(about)" and "last known" labels; no guess on unknown or unavailable |
| Phones in landscape (approved for all devices) | A height class ("short") on top of the width classes; forms and sheets height-limited and scrolling; ORI checks on both phones |
| Notch and cut-outs in landscape | `react-native-safe-area-context` (decision S-1) gives exact insets; it needs the new development build and the dependency checks before use |
| A new native package (`react-native-safe-area-context`) | The version compatible with Expo SDK 58, confirmed at installation (not chosen in this plan); dependency audit and bundle checks; installed only with 1C-3.5 approval; the Android development build rebuilt with it |
| Breakpoints wrong for real devices | Provisional dp values in one constant; measured on each device (§6.5) and adjusted |
| Android 16 already rotating tablets despite the portrait lock | Likely if the built app targets SDK 36 (the React Native default; the actual target confirmed from the 1C-3.5 build); checked on a tablet; the global unlock makes the behaviour the same everywhere; the temporary opt-out isn't used |
| iPhone and iPad behaviour only checked in Expo Go | Final iOS verification (orientation, safe areas, release-readiness checks) on an approved iOS development or TestFlight build before the iOS release gate and real-shop use; NOT TESTED until done (§6.5 item 4) |
| Tablets not available | Layouts unit-tested; tablet checks recorded as NOT TESTED until devices are available |
| **Placeholder app icon or launch image shipped** (finding, revision 12) | LG-1 / LG-2 in 1C-3.6; the configuration check fails CI if an Expo template asset is still referenced |
| **White or blank flash at start-up** | Launch-screen background equals the app background (SP-2 recommendation); the launch screen held until the first screen can render; SPL-01 checks on the A06 |
| **Launch screen held too long** (slow storage, offline) | Never held for network data; a hard time limit (SP-3) and a branded in-app fallback; SPL-04 |
| **Launch screen can't be checked in Expo Go** | Verified only on the dev build (Android) and an iOS build (B-2); recorded as NOT TESTED otherwise |
| **Motion makes the A06 feel slower** | Native driver only, short durations, no idle or layout animation, first-load-only list entrances; MOT-13 and FIN-06 on the A06 |
| **Animations interfere with screen readers or input** | Never move focus; never block taps; Reduce Motion respected; MOT-09 – MOT-11 |
| Mobile layouts mistaken for a PC experience | PC and browser support is a separate milestone (PW-1, §11) with its own design, security and testing; Stage 1C-3 claims nothing for PCs |

**Dependencies:**
- devices: the A06, the iPhone, a second phone, and a tablet for 1C-3.5;
- the owner's local stack with migration `20261125000300`;
- 35 seeded fictitious products;
- an EAS development build for 1C-3.5 (approval needed; orientation is part of the native project), and one for the launch screen in 1C-3.6, or the same build if SP-4 is approved;
- the ShopMate logo artwork for the launch screen and app icon (LG-1);
- an Apple Developer account and an approved iOS development or TestFlight build, for the final iOS verification before the iOS release gate and real-shop use (decision B-2; separate approvals).

**Unchanged, outside Stage 1C-3:**
- D11 cloud migrations: outstanding; no cloud change in this milestone; a prerequisite for testing across different networks;
- web/browser (milestone PW-1, §11), staff accounts, Realtime, offline editing beyond sales, device-limit enforcement, dark mode;
- the S-37 movement history and the remaining 1C-2 screens;
- custom fonts; native packages other than `react-native-safe-area-context` and, if approved, `expo-splash-screen`, unless separately approved; animation libraries; haptics (MO-1).

## 10. Decisions and approvals still needed

| # | Question | Recommendation |
|---|---|---|
| ~~T-1~~ | ~~Phones in landscape~~ | **Decided 25 Nov 2026:** landscape on all devices (P-2); global unlock with no package (§6.3) |
| ~~S-1~~ | ~~Safe areas~~ | **Decided:** `react-native-safe-area-context`, in 1C-3.5 (§6.3) |
| ~~M-1~~ | ~~Margin with last-known cost~~ | **Decided:** hidden |
| ~~A-1~~ | ~~Add product → Details~~ | **DECIDED / APPROVED (25 Nov 2026):** after successfully adding a product, open its read-only Product Details |
| ~~I-1~~ | ~~Icons~~ | **DECIDED / APPROVED (25 Nov 2026):** lightweight custom icons drawn from plain views; no SVG package in Stage 1C-3 |
| ~~C-0~~ | ~~Category product counts~~ | **DECIDED / APPROVED (25 Nov 2026):** shown only if fetched efficiently (one grouped request, no extra requests per category, no noticeable performance impact); checked in 1C-3.3, otherwise left out |
| B-1 | Approval at the start of 1C-3.5 of the global orientation unlock in `app.json`, installing `react-native-safe-area-context` (the Expo SDK 58-compatible version), and the new EAS **Android** development build containing both | **Partly APPROVED (29 Nov 2026):** the orientation unlock, the package (`~5.11.1`) and safe-area support. **The Android development build is still to be approved separately** |
| B-2 | **Separate approvals** for iOS: (1) the Apple Developer account; (2) an iOS development build or TestFlight build for the final iPhone and iPad orientation, safe-area and release-readiness checks | Before the iOS release gate and before release for real-shop use; NOT TESTED until then. Not started |
| ~~L-1~~ | ~~Device-test log update~~ | **Done (25 Nov 2026):** QPS-D1 – QPS-D6, XD-01, and MD-01 and MD-04 PARTIAL recorded in the log's increment 2b section |
| ~~R-1~~ | ~~Browser milestone in the master roadmap~~ | **Done:** milestone PW-1 in the roadmap (§2 phase table and order, §3.4, §3.6a) |
| ~~W-1~~ | ~~When milestone PW-1 starts~~ | **Decided:** PW-1 after Stage 1C-3; D11 addressed before any cross-network testing |
| ~~LG-1~~ | ~~ShopMate logo artwork for the launch screen and app icon. No logo file exists; the launcher icon and splash image are Expo placeholders~~ | **DECIDED (26 Nov 2026):** the existing bag mark, with a slightly heavier handle; initial product identity, revisitable before public launch (BI-1). Refined geometry: LG-1a |
| ~~LG-2~~ | ~~Replace the placeholder app icon (iOS icon, Android adaptive icon foreground, background and monochrome) with the same artwork, in 1C-3.6~~ | **DECIDED:** yes, replace every Expo placeholder icon |
| ~~SP-1~~ | ~~Install `expo-splash-screen` (Expo-maintained; the SDK 58-compatible version chosen by `npx expo install`) for the launch-screen configuration and to hold the launch screen during start-up~~ | **DECIDED:** yes, Expo's official `expo-splash-screen` |
| ~~SP-2~~ | ~~Launch-screen background colour~~ | **DECIDED:** Warm White `#FAF8F3` |
| ~~SP-3~~ | ~~Maximum time the launch screen is held before the branded in-app loading screen takes over~~ | **DECIDED:** at most 3 s, dismissed immediately when the app is ready |
| ~~SP-4~~ | ~~Share the 1C-3.5 Android development build for the launch-screen configuration (one build instead of two)~~ | **DECIDED (26 Nov 2026):** yes, share the 1C-3.5 Android build where practical |
| ~~VI-1~~ | ~~App-icon composition~~ | **DECIDED (26 Nov 2026):** option 1, full-bleed Market Gold with the Deep Green bag |
| ~~LG-1a~~ | ~~Confirm the refined mark geometry (§5.4.1)~~ | **APPROVED (26 Nov 2026):** 9 % handle line, handle 32 % × 21 %, everything else unchanged; the initial product identity, subject to possible refinement before public launch |
| ~~MO-1~~ | ~~Haptic feedback (`expo-haptics`, a new package)~~ | **DECIDED:** no haptics for now |
| ~~MO-2~~ | ~~Screen push / pop style on the hand-built stacks, and the in-app opening transition after the launch screen~~ | **DECIDED:** a subtle fade with a small upward movement |
| ~~MO-3~~ | ~~Success highlight on the changed item (a short tint flash) in addition to the toast~~ | **DECIDED:** yes, a brief highlight after a successful save; off under Reduce Motion |
| IG-1 | **Which gate is the iOS release gate:** G2, or the pilot gate if iPhones take part in the pilot. Not decided; there's no evidence yet on pilot iPhone participation (also in the roadmap's §9) | Owner decides once pilot device plans are known |
| ~~V-1 – V-6~~ | ~~Spec 08 revision decisions~~ | **Approved with C-1a (25 Nov 2026):** Stock value (about) only in cost state 1; light headers; the three colour corrections in 1C-3.2; C-1 split into C-1a and C-1b; spec 08 revision 2 and specification set 5.2; follow-up documentation after C-1a approval |
| ~~C-1a~~ | ~~Written spec 08 revision 2 approval~~ | **APPROVED (25 Nov 2026):** adopted as [08-visual-design.md](../product-specification/08-visual-design.md); specification set 5.2 |
| ~~C-1b~~ | ~~Physical gallery review on the A06 and the iPhone after 1C-3.2~~ | **APPROVED (26 Nov 2026)** by the owner after reviewing the gallery on both phones |
| ~~G-1~~ | ~~Approval to start 1C-3.1~~ | **APPROVED (25 Nov 2026)** for 1C-3.1 only; committed in `7064d4d` |

## 11. Future milestone PW-1: PC and browser support (Windows and macOS)

**Status: REQUIRED product direction (owner, 25 Nov 2026); a SEPARATE milestone scheduled AFTER Stage 1C-3 (scheduling decision W-1); NOT part of Stage 1C-3; not yet planned in detail.** Recorded in the master roadmap as milestone **PW-1** (§2 and §3.6a; decision R-1). Its own detailed plan is written and approved before any browser work starts.

**Why it's separate:** a phone app that adapts to a wide window is not a PC product. PW-1 needs its own navigation, input model, security design and testing.

**Scope (to be planned in detail):**
1. **Browser access on Windows and macOS:** the app served to current Chrome, Edge, Firefox and Safari. Technical basis to be decided: Expo web with `react-native-web` and `react-dom` (new packages; approval) or a separate web front end, compared in the PW-1 plan.
2. **Responsive desktop layouts and navigation:**
   - a side navigation rail or sidebar instead of the bottom tab bar;
   - multi-column screens (list, Details and history together);
   - wide tables for product and stock lists, with sorting, column visibility and paging;
   - no stretched phone layouts.
3. **Secure browser authentication and session handling:**
   - The phone's secure storage (`expo-secure-store`, SEC-05) isn't available in browsers. PW-1 needs its own reviewed design: where the session lives (memory plus a refresh strategy, or cookie-based sessions through a small server component), protection against cross-site scripting and request forgery, a session timeout and "log out of this browser", and shared or public computers in shops (no "remember me" by default).
   - Applying security requirements SEC-01 – SEC-08 to browsers.
   - Device registration and plan limits for browsers (with the device-limit requirement).
4. **Larger-screen workflows suitable for shop owners:**
   - keyboard-first data entry: tab order, Enter to save, shortcuts for search and add;
   - faster bulk work (for example editing several prices, reviewing stock);
   - printing or exporting lists;
   - mouse and hover states;
   - copy and paste of amounts.
5. **Browser compatibility and performance testing:**
   - a browser matrix (Windows 10/11 with Chrome and Edge; macOS with Safari and Chrome; Firefox), at 1280 – 1920 px widths and 100 – 200 % browser zoom;
   - accessibility with NVDA and VoiceOver and keyboard-only use;
   - load time and bundle size on a modest PC and a slow connection;
   - the same shop isolation, concurrency and freshness rules verified in the browser, including a browser and a phone at the same time.

**Prerequisites:**
- Stage 1C-3 complete (scheduling decision W-1);
- **D11 addressed before any cross-network testing** (the Stage 1C migrations applied to the cloud and re-verified with owner approval; a browser on another network can't reach the local stack);
- the Stage 1C-3 design system (shared tokens and components);
- an owner decision on the technical basis and on browser session security;
- the hosting choice for the web app.

**What Stage 1C-3 does now so it doesn't block PW-1:**
- new mobile-only APIs are used only behind a platform guard;
- layouts are driven by width;
- press styles that would also work with hover;
- kit primitives written so they could also render on the web.

Nothing is built or claimed for PCs in Stage 1C-3.
