# Stage 1D plan: sales, offline sync and the rest of Stage 1

**Status: revision 3 APPROVED by the owner (27 Dec 2026), including B-1 (final implementation approval; decision D-12 in the [master roadmap](../SHOPMATE-GHANA-MASTER-COMPLETION-ROADMAP.md) §9), B-7 and B-8 (§12). This approves the plan, not every step in it: each commit, EAS build, cloud migration batch, backup operation and package installation still needs its own separate approval, as listed in §12.1.**

This plan **adds no scope** and **weakens no acceptance criterion**. Every item comes from the approved specification (set revision 5.2: [01](../product-specification/01-scope.md) – [10](../product-specification/10-test-plan.md)), [PLAN.md](../PLAN.md) §4, §10, §11 and §14, or a recorded owner decision. Where the specification is silent or unclear, this plan asks a question. It doesn't fill the gap itself. The test-only tools proposed in §5 add no product features.

**Target dates (owner, 27 Dec 2026):**

| Gate | Date | Kind |
|---|---|---|
| **G1** | **25 January 2027** | Primary target |
| **G2** | **31 January 2027** | Stretch target |
| **G2** | **12 February 2027** | Realistic fallback |

The owner wants both gates in January, without weakening any criterion. G1 and G2 are exactly as defined in [10-test-plan.md](../product-specification/10-test-plan.md) §10 and the roadmap §7 (§6 below).

**Priorities (owner), in this order:** sales, offline sync, inventory, customers and credit, and financial accuracy.

**Revision history:**
- Revision 1 (27 Dec 2026): first draft.
- Revision 2 (27 Dec 2026):
  - decisions Q-1 – Q-11 recorded;
  - essential and February scope separated;
  - calendar with contingency;
  - the device checklist added ([DEVICE-CHECKLIST-1C-3.3-TO-1C-3.5.md](../testing/DEVICE-CHECKLIST-1C-3.3-TO-1C-3.5.md));
  - B-6 decided: approval per commit.
- **Revision 3 (27 Dec 2026):**
  - G2 stretch (31 Jan) and fallback (12 Feb) added;
  - Sentry and "Log out other devices" brought into January (G2 tests TC-SEC-06 and TC-SEC-07);
  - motion kept in February;
  - builds, cloud and backup each need separate approval;
  - IG-1 to be reviewed separately;
  - an early-testing plan added (§5);
  - the daily schedule rebuilt (§8).
- **Approval (27 Dec 2026):** revision 3 approved by the owner, with B-1, B-7 and B-8. B-8: G2 phone runs count on the development build, against the development cloud project once batch B1 has passed. Scope, deadlines and contingency unchanged.

---

## 1. Where this plan sits

| Item | Status (27 Dec 2026) |
|---|---|
| Stage 1C-1 inventory database functions | Closed for local/CI; **not in the cloud** (D11) |
| Stage 1C-3.1 – 1C-3.5 | Committed and CI-passed; device checks for 1C-3.3 – 1C-3.5 outstanding ([checklist](../testing/DEVICE-CHECKLIST-1C-3.3-TO-1C-3.5.md)) |
| Stage 1C-3.6 launch screen and app icon | **January flex item** (§8, 26 Jan): only if on track; otherwise February. Not a G2 criterion |
| Stage 1C-3.7 motion | **February** (Q-1, confirmed 27 Dec 2026) |
| Stage 1C-3.8 final verification | Accessibility and cross-device parts in the January G2 device runs; finished in February after 1C-3.7 |
| Remaining 1C-2 inventory screens S-33 – S-39 | Essential; in the January calendar |
| Ops-1 backup and restore (R-3) | Needed for G2. Architecture, storage and costs presented first (Q-11) |
| D11 cloud migrations | Needed for G2 (R-1: every migration ☁️). Each batch presented and approved separately (Q-10) |

Not part of Stage 1D:
- browser and desktop (PW-1);
- staff accounts;
- the plan device limit (SEC-08, after paid launch);
- offline actions other than sales.

## 2. Entry criteria (before any 1D code)

1. **B-1:** final implementation approval of this plan. **Met (27 Dec 2026).**
2. CI green on the branch. Met: `e7f3e59`, CI #103.
3. `expo-sqlite` and NetInfo approved in principle (Q-2, Q-3). **Installation confirmed by the owner at the start of 1D-2 (B-2).**
4. Before 1D-8: the Reports read-function specification and the M3 decisions approved (B-3, B-4).

## 3. Scope for January

### 3.1 Essential, in January

| Module | Screens (03) | Server functions (09 §3) | Tests |
|---|---|---|---|
| **Sales, online and offline** | S-20, S-21 (cash, MoMo with optional reference, credit with paid-now), S-22 (plain-text receipt) | `record_sale`, `sync_heartbeat`, `get_sale_status`; today's sales summary (count **and** revenue, server-side) | TC-FIN, TC-COST-11 – 18, TC-TIME, TC-CONC-01 – 04, 07 |
| **Offline outbox and sync** | Banners SY-05; last-sync SY-06 | (device store `expo-sqlite`) | TC-SYNC-01 – 20 |
| **History, void, safe cancellation** | S-23, S-24, S-25 (account-password re-authentication, Q-4) | `void_sale`, `cancel_unsent_sale` | TC-CANCEL, TC-COST-07, TC-SEC-09 |
| **Log-out protection** | S-74 blocked with Pending or Failed sales; different-account block | — | TC-SYNC-09, 19 |
| **Log out other devices** *(brought into January, 27 Dec 2026)* | S-71: the "devices logged in → log out others" part only | Supabase Auth sign-out of other sessions; outboxes kept | **TC-SEC-07** |
| **Crash reporting** *(brought into January, subject to review, 27 Dec 2026)* | — | Sentry with data scrubbing (SEC-30) | **TC-SEC-06** |
| **Inventory screens** | S-33 – S-39 | existing | TC-PUR, TC-ATTN, TC-LOSS |
| **Customers and credit** | S-40 – S-44; credit in S-21; credit limit warning | `record_payment`, `adjust_balance`, `write_off`, `undo_write_off` | TC-CRED, TC-CONC-06 |
| **Expenses** | S-50, S-51 | `save_expense`, `delete_expense` | TC-PUR-10 (expense part) |
| **Cash count and closing** | S-61 | `close_day`, `record_cash_recount`, `add_day_adjustment` (Q-7) | TC-CLOSE, TC-CASH |
| **Reports (basic)** | S-60 with the period presets and the profit statement | read functions per the approved specification | TC-FIN (full), TC-COST-20, 21, TC-CLOSE-09 |
| **More** | S-70 | — | — |

### 3.2 February (not G1 or G2 criteria; needed before the pilot unless stated)

| Item | Needed before |
|---|---|
| 1C-3.7 motion (Q-1); the rest of 1C-3.8 | Pilot |
| 1C-3.6 launch screen and icon, **if not done on the 26 Jan flex day** | Pilot |
| S-63 CSV export (`expo-file-system`, `expo-sharing`) | Pilot |
| S-71 other settings (receipt footer, default low-stock level) | Pilot |
| S-72 Subscription | Paid launch |
| S-73 Help (including the uninstall warning, SY-44); in-app privacy notice (SEC-32; text drafted in January, Q-9) | Pilot |
| App lock (SEC-07; deferred, Q-4) | Not required |
| S-60 custom date range; optional Android background sync task | Pilot / — |

### 3.3 Cut lines (owner decides; nothing on the sales, sync, credit or financial-accuracy path)

- **Flex item:** 1C-3.6 on 26 Jan goes to February at the first sign of slippage. That makes 26 Jan a contingency day.
- **Second cut line**, applied at the mid-point review (14 Jan), in this order:
  1. S-62 Cash count history;
  2. the credit reminder (F-15);
  3. the S-35 "Share list" button;
  4. the S-37 movement history.

## 4. Increments

Each increment ends with a stop for owner review:
- full regression (database, API, app);
- typecheck, secret scan, audit gate, bundle export and bundle scan;
- docs updated;
- a device-check list.

**Nothing is committed or pushed without the owner's explicit approval per commit (B-6).**

| Increment | Content | Tests (in CI unless stated) |
|---|---|---|
| **1D-0a** documents (28 Dec) | Cloud batch A pack and verification checklist (Q-10); backup architecture, storage and costs (Q-11); production project checklist | — |
| **1D-1** sales on the server | As revision 2: `record_sale` (idempotency, SEC-13 totals, C-23 cost, C-25a/b, online validation, offline below zero with discrepancies, C-90 – C-95 time confidence, 09 §4.2 lock order, credit ledger), `sync_heartbeat`, `get_sale_status`, today's sales summary (> 1,000 sales) | TC-COST-11 – 18, TC-TIME, TC-CONC-01 – 04, 07, TC-SYNC-02, 03, 12 server side, **financial invariant tests (§5.2)** |
| **1D-0b** documents (3 Jan) | Reports read-function specification (Q-6); M3 decisions (Q-8); **Sentry implementation and privacy review pack** (§9); **IG-1 options paper** | — |
| **1D-2** device store and sync engine | As revision 2 (`expo-sqlite`, outbox, SY-10 – SY-19, NetInfo triggers, SY-20, SY-30 – SY-32, SY-40 – SY-44, SY-50 – SY-53), plus the **development-only sync test panel** and the **fault-injection and two-device simulations** (§5.1, §5.3) | TC-SYNC-01 – 19 logic |
| **1D-S** Sentry (8 Jan; only after the review pack is approved) | Sentry with scrubbing (no customer names, phone numbers, amounts or product names: SEC-30) | **TC-SEC-06** |
| **Ops-1a** backup workflow (9 Jan; only after Q-11 approval) | Weekly encrypted dump, private storage, failure alert; first run; **rehearsal restore** on the current structure | TC-BAK-01, 02, 04; rehearsal of 03 |
| **1D-3** selling screens | S-20 – S-22; SY-05; Today on the server summary plus local Pending figures | App tests |
| **1D-4** history, void, cancellation, log-out protection, **log out other devices** | S-23 – S-25, S-74, S-71 (log out others); `void_sale`, `cancel_unsent_sale` | TC-CANCEL, TC-COST-07, TC-SEC-07, 09, TC-LOSS-03 |
| **1C-2 (a), (b)** inventory screens | (a) S-33 – S-36; (b) S-37 – S-39 | App tests |
| **1D-5** customers and credit | S-40 – S-44; credit functions | TC-CRED, TC-CONC-06 |
| **1D-6** expenses | S-50, S-51 | TC-PUR-10 |
| **1D-7** cash count and closing | `close_day`, `record_cash_recount`, `add_day_adjustment`; S-61 (S-62 on the cut line); additive redefinitions after your B-5 review | TC-CLOSE, TC-CASH, SEC-27 |
| **1D-8** reports | Read functions; S-60 (presets) | TC-FIN (full), TC-COST-20, 21, TC-CLOSE-09 |
| **1D-9** G1 checkpoint (25 Jan) | Full regression; G1 report | All G1 categories |
| **G2 week** (26 – 31 Jan) | §8: final cloud batch, production verification, final restore drill, final device runs, fixes, G2 evidence pack | All G2 categories |

## 5. Starting tests earlier (offline sync, financial accuracy, multi-device)

Finding defects early protects the contingency: the more defects found in the G2 week, the less likely 31 January becomes. Every tool below is **test-only**. It changes no product behaviour and is excluded from production builds, as the component gallery is today. Approved by the owner as B-7 (27 Dec 2026).

### 5.1 Offline sync: phone tests from 11 January instead of 16 January

| Measure | What it gives | When |
|---|---|---|
| **Fault-injection API tests** | The local test client drops the reply after the server saves, times out, sends the same sale twice in parallel, and stops mid-upload. Covers TC-SYNC-02, 03, 05 and 18 automatically, against the real local database | 1D-2 (4 – 7 Jan) |
| **Development-only sync test panel** (in the component gallery) | Creates fictitious test sales through the real outbox; shows the outbox and statuses; can force a permanent rejection or an unsupported payload version. **Lets you run TC-SYNC-01, 05, 06, 07, 08, 17, 18 and 19 on phones before the selling screens exist** | 1D-2; first phone run **11 Jan** |
| **Real-screen runs** | The same checks through S-20 – S-25 once they exist | 12 – 16 Jan |

### 5.2 Financial accuracy: tests written before the code

| Measure | What it gives | When |
|---|---|---|
| **Worked examples as scenario tests** | The specification's worked examples become database scenario tests: TC-FIN-01 (05 §9), the write-off undo and recovery example (05 §10), the cost scenario (05 §3.5) and closed-day adjustments (05 §11). Each is written as the functions it needs land, and reaches its full form as soon as they all exist. A test counts only when it passes | Sales parts in 1D-1; credit 1D-5; closing 1D-7; full in 1D-8 |
| **Financial invariant tests** | Random but reproducible (fixed seeds in CI) sequences of sales, restocks, adjustments, voids, payments and write-offs. After every step: `check_stock_integrity()`, value conservation (05 §3.2), each customer balance equals the sum of its ledger entries and is never negative, and sales totals equal the sum of their lines | From 1D-1, extended with each increment |
| **Expected report outputs from the specification** | Once the Reports specification is approved (about 4 Jan), each worked example gets its expected report figures (C-40 – C-59) written as tests, ahead of 1D-8 | From 1D-5 |
| **Owner figure check on phones** | You enter a short fictitious day and compare Today and, later, Reports with a printed expected result | 12 Jan (Today); 23 Jan (Reports) |

### 5.3 Multi-device: automated from 1D-1, two phones from 13 January

| Measure | What it gives | When |
|---|---|---|
| **Three simulated devices on the server** | TC-CONC-01: 3 devices × 50 sales on the same 5 products, repeated 100 times; TC-SYNC-12 receipt uniqueness | 1D-1 |
| **Two simulated device outboxes** | Two app sync engines against one local stack: TC-SYNC-10 (both offline, last unit) and 11 (both online) automated before phones | 1D-2 |
| **Early two-phone run** | A06 (build 1) and iPhone (Expo Go) with the test panel: TC-SYNC-10, 11, 12 | **13 Jan** |
| **Full two-phone checklist** | MD-01 – MD-18 with the real screens | 20 Jan |

### 5.4 Cloud and backup: rehearse early, repeat at the end

| Measure | What it gives | When |
|---|---|---|
| **Smaller, earlier cloud batches** | Batch A (1C) about 31 Dec; **batch B1 (1D-1 migration) about 5 Jan**; B2 (1D-2 – 1D-4) 14 Jan; C (the rest) 26 Jan. Phone tests can then run against the development cloud project from mid-January, across real networks | Each needs your approval |
| **Rehearsal restore drill** | The full drill on the current structure on 9 Jan finds procedure problems early; the final drill on 28 Jan repeats it on the final structure | 9 Jan and 28 Jan |

## 6. Gates (unchanged; restated so that nothing is weakened)

| Gate | Requires | Date |
|---|---|---|
| **G1** | Every TC-FIN, TC-COST, TC-TIME, TC-CLOSE, TC-PUR, TC-ATTN, TC-LOSS, TC-CRED and TC-CASH test ✅ | 25 Jan |
| **G2** | G1 + **every** TC-SYNC (including TC-SYNC-20, the field test), TC-CANCEL, TC-CONC, TC-SEC (including 06 and 07), TC-BAK (including the restore drill) and TC-CLOUD test ✅; R-1 (every migration ☁️), R-2, R-3 closed; the production project created, migrated and cloud-verified before any real data | 31 Jan stretch; 12 Feb fallback |
| **G3** | G2 + TC-SYNC-20 on pilot devices; no open critical bugs | Pilot |

**Device evidence for G2 (B-8, decided by the owner, 27 Dec 2026):** G2 phone runs count when they are made **on the Android development build, against the development cloud project, after cloud batch B1 has passed**. Runs before that (Expo Go, or the local stack) are early evidence only and don't count towards G2. The rule sets where the evidence comes from; it changes none of the G2 criteria.

## 7. Parallel tracks (each presented and approved separately)

| Track | Pack ready | Owner approval needed | Execution |
|---|---|---|---|
| Device checklist 1C-3.3 – 1C-3.5 | Ready | — | By 3 Jan |
| Cloud batch A | 28 Dec | Execution | About 31 Dec |
| Cloud batch B1 / B2 / C | With each increment | Each execution | About 5 Jan / 14 Jan / 26 Jan |
| Production project (D-18) | 28 Dec checklist | You create it; approve its verification | Create in the week of 4 Jan; verify 27 Jan |
| Backup (Ops-1) | 28 Dec | Q-11; storage, key, alert email | Workflow 9 Jan; rehearsal 9 Jan; final drill 28 Jan |
| Sentry | 3 Jan | Implementation and privacy review | 8 Jan (before build 1) |
| EAS build 1 (all native packages) | 9 Jan request | **Separate explicit approval** | About 10 Jan |
| EAS build 2 (second version for TC-SYNC-16; launch screen if 1C-3.6 done) | 26 Jan request | **Separate explicit approval** | About 27 Jan |
| IG-1 iPhone gate | 3 Jan options paper | Your separate review | Before the G2 scope is finalised (by 11 Jan) |
| Privacy notice text (Q-9) | 15 Jan | Review | Built in February |
| R-4 (password check), R-5 (Dependabot #3 / #4) | — | Decisions before real data | Before G2 |

## 8. Daily schedule to 31 January 2027

**Contingency:** 24 Jan (protected), 26 Jan (flex: becomes contingency if 1C-3.6 moves to February), 30 Jan (half day). Plus the second cut line from 14 Jan.

**Assumptions:**
- B-1 given (27 Dec 2026);
- each commit approval within one day (B-6);
- each approval pack decided by the date shown.

| Date | Development | Owner | Cloud / backup / builds |
|---|---|---|---|
| Sun 27 Dec | — | ~~Decide B-1, B-7, B-8~~ **Approved 27 Dec**; commit approval for the two plan documents | — |
| Mon 28 | **1D-0a:** cloud batch A pack, backup pack, production checklist | Review the packs | — |
| Tue 29 | **1D-1** (day 1) | Approve batch A and the backup work | — |
| Wed 30 | 1D-1 (day 2) | Device checklist 1C-3.3 – 1C-3.5 | — |
| Thu 31 | 1D-1 (day 3) | — | **Batch A** cloud run |
| Fri 1 Jan | 1D-1 (day 4) | — | — |
| Sat 2 | 1D-1 (day 5); stop | Review 1D-1; commit approval | — |
| Sun 3 | **1D-0b:** Reports specification, M3, Sentry pack, IG-1 paper | Review | — |
| Mon 4 | **1D-2** (day 1; installs after B-2) | B-2; create the production project | — |
| Tue 5 | 1D-2 (day 2) | Reports specification and M3 decisions | **Batch B1** cloud run |
| Wed 6 | 1D-2 (day 3) | Sentry review decision | — |
| Thu 7 | 1D-2 (day 4); stop | Review; test panel in Expo Go | — |
| Fri 8 | **1D-S** Sentry, TC-SEC-06 | Sentry account | — |
| Sat 9 | **Ops-1a** backup workflow, first run, rehearsal drill | Storage, key, alert email | TC-BAK-01, 02, 04; rehearsal |
| Sun 10 | **1D-3** (day 1) | Approve build 1 | **EAS build 1** |
| Mon 11 | 1D-3 (day 2) | Install build 1; **early sync run on the A06 with the test panel (about 2 h)** | — |
| Tue 12 | 1D-3 (day 3); stop | Selling checks; figure check on Today | — |
| Wed 13 | **1D-4** (day 1) | **Early two-phone run: TC-SYNC-10 – 12 (about 1.5 h)** | — |
| Thu 14 | 1D-4 (day 2) including log out other devices; stop | **Mid-point review and cut line** | **Batch B2** cloud run |
| Fri 15 | **1C-2 (a)** (day 1) | Privacy notice draft available | — |
| Sat 16 | 1C-2 (a) (day 2); stop | **G2 device run 1:** TC-SYNC and TC-CANCEL on the real screens (about 3 h) | — |
| Sun 17 | **1C-2 (b)** (day 1) | — | — |
| Mon 18 | 1C-2 (b) (day 2); stop | Review | — |
| Tue 19 | **1D-5** (day 1) | — | — |
| Wed 20 | 1D-5 (day 2); stop | **G2 device run 2:** MD-01 – MD-18, two phones (about 3 h) | — |
| Thu 21 | **1D-6** expenses; B-5 function list | B-5 review | — |
| Fri 22 | **1D-7** closing; stop | Review | — |
| Sat 23 | **1D-8** reports; stop | Review; figure check on Reports | — |
| **Sun 24** | **Contingency (protected)** | — | — |
| **Mon 25** | **1D-9 G1 checkpoint** | G1 review | — |
| Tue 26 | **Flex:** 1C-3.6 launch screen and icon, or contingency; fixes | Approve batch C and build 2 | **Batch C** cloud run |
| Wed 27 | Production verification; fixes | Run the cloud workflows | **EAS build 2**; production TC-CLOUD |
| Thu 28 | **Final restore drill** on the final structure | Hold the key; sign off | TC-BAK-03, 05 |
| Fri 29 | Support; fixes | **G2 device run 3:** TC-SYNC-20 field test; TC-SYNC-16 upgrade (build 1 → 2); 1C-3.8 checks without motion (about 5 h) | — |
| Sat 30 | **Half-day contingency;** fixes and re-runs | Re-runs | — |
| **Sun 31** | Final regression; G2 evidence pack | **G2 go / no-go** | — |
| 1 – 12 Feb (fallback) | Fixes, re-runs, a second drill if the structure changed; then 1C-3.7 and the rest of 1C-3.8 | G2 by 12 Feb | — |

**Owner time:** about 35 hours over five weeks, including about 12 hours between 26 and 31 January.

## 9. Sentry review pack (to be presented by 3 Jan; nothing installed before your approval)

It will cover:
- **what is sent:** errors and technical context only;
- **the scrubbing rules for SEC-30:** no customer names, phone numbers, amounts or product names; IDs only;
- **the data region**, and which Sentry plan (free tier limits to be confirmed);
- **retention;**
- **who owns the account;**
- **how the project key is configured:** in build configuration, never in the repository;
- **whether source maps are uploaded** (that needs a secret);
- **how TC-SEC-06 is tested:** an automated scrubbing test, plus one real test event that you inspect;
- **the wording for the privacy notice** (SEC-32; Data Protection Act 2012, Act 843).

Sentry adds native code, so it must be **installed before EAS build 1**. Without approval by 6 Jan, build 1 goes ahead without it, and Sentry would need a later build. That puts TC-SEC-06, and so the 31 Jan stretch, at risk.

## 10. Packages and builds

| Need | Package | In Expo Go | Status | When |
|---|---|---|---|---|
| On-device store | `expo-sqlite` | Yes | Approved in principle; install at B-2 | 4 Jan |
| Connectivity | `@react-native-community/netinfo` | Yes | Approved in principle; install at B-2 | 4 Jan |
| Crash reporting | `@sentry/react-native` | JS errors only | **January, subject to the review pack** | 8 Jan |
| Launch screen | `expo-splash-screen` | — | Decided (SP-1); with 1C-3.6 (flex) | 26 Jan or February |
| CSV export | `expo-file-system`, `expo-sharing` | Yes | February | February |
| App lock | `expo-local-authentication` | Yes | Deferred (Q-4) | — |
| **EAS build 1, EAS build 2** | — | — | **Each needs separate explicit approval** | About 10 Jan / 27 Jan |

## 11. Risks

| Risk | Mitigation |
|---|---|
| First real-phone sync defects found late | Test panel and fault injection (§5.1): phone runs from 11 Jan, three runs before the G2 week |
| Financial errors found only by the Reports tests | Worked-example scenario tests and invariant tests from 1D-1 (§5.2) |
| Multi-device problems | Simulated devices from 1D-1 and 1D-2; two-phone runs on 13 and 20 Jan (§5.3) |
| Cloud and backup surprises at the end | Smaller early batches; rehearsal drill on 9 Jan (§5.4) |
| Sentry approval late, so build 1 lacks it | Pack by 3 Jan; decision by 6 Jan (§9) |
| EAS queue delays | Builds requested a day early; Expo Go remains a fallback for early runs |
| 1D-7 and 1D-8 at the end, one day each | Server-heavy work with tests written early; specifications approved by 5 Jan |
| Approvals arriving late (B-6) | One day per approval assumed; slips use the contingency days, then the cut lines |
| Contingency is thin (24 Jan, 26 Jan flex, 30 Jan half) | Flex item and cut lines; G2 fallback on 12 Feb |

## 12. Decisions

### 12.1 Still needed

| # | Decision | Blocks | Needed by |
|---|---|---|---|
| B-2 | Install `expo-sqlite` and NetInfo | 1D-2 | 4 Jan |
| B-3, B-4 | Reports specification; M3 decisions | 1D-8 (and the early expected-output tests) | 5 Jan for this schedule |
| B-5 | Functions to redefine for day adjustments (Q-7) | 1D-7 | 21 Jan |
| S-R | Sentry implementation and privacy review | 1D-S, build 1 | 6 Jan |
| IG-1 | Whether the iPhone is part of G2 (separate review) | The G2 scope | Before the G2 scope is finalised (by 11 Jan) |
| Cloud batches A, B1, B2, C and production verification | Each execution | TC-CLOUD, R-1 | §7 dates |
| Ops-1 (Q-11) | Backup work, storage, key, alert email | TC-BAK, R-3 | 29 Dec |
| EAS builds 1 and 2 | Each build | Device runs, TC-SYNC-16, 20 | 10 Jan / 26 Jan |
| R-4, R-5 | Release-readiness decisions | Real data | Before G2 |

### 12.2 Recorded

| # | Decision | Date |
|---|---|---|
| Q-1 | Motion and micro-interactions in February | 27 Dec 2026 (confirmed) |
| Q-2 | `expo-sqlite` approved in principle; **every EAS build needs separate explicit approval** | 27 Dec 2026 |
| Q-3 | NetInfo approved in principle | 27 Dec 2026 |
| Q-4 | Account-password re-authentication first; app lock deferred | 27 Dec 2026 |
| Q-5 | **Revised:** Sentry brought into January, subject to reviewing its implementation and privacy requirements (was: after G2) | 27 Dec 2026 |
| Q-6 | Reports read-function specification drafted for review | 27 Dec 2026 |
| Q-7 | Additive migrations for day adjustments, subject to implementation review | 27 Dec 2026 |
| Q-8 | Complete M3 decisions presented before approval | 27 Dec 2026 |
| Q-9 | Privacy notice drafted for review | 27 Dec 2026 |
| Q-10 | Cloud migrations: each batch and checklist presented and approved separately | 27 Dec 2026 |
| Q-11 | Backup: architecture, storage and costs presented before approval; separate approval | 27 Dec 2026 |
| B-6 | Approval per commit | 27 Dec 2026 |
| **B-1** | **Final implementation approval of plan revision 3** (D-12). Each commit, EAS build, cloud batch, backup operation and package installation still needs its own approval | 27 Dec 2026 |
| **B-7** | Test-only tools in §5 approved: development-only sync test panel (excluded from production builds), fault-injection and two-device simulations, financial invariant and worked-example scenario tests | 27 Dec 2026 |
| **B-8** | G2 device evidence: **development build, against the development cloud project, after batch B1 has passed** | 27 Dec 2026 |
| SEC-06 | "Log out other devices" brought into January | 27 Dec 2026 |
| Dates | G1 25 Jan (primary); G2 31 Jan (stretch); G2 12 Feb (fallback) | 27 Dec 2026 |
| IG-1 | To be reviewed separately before it is finalised | 27 Dec 2026 |

## 13. Change control

Revision 3 is approved (27 Dec 2026). Any change to it needs the owner's approval and is recorded in the revision history at the top, with a date. The master roadmap, the implementation status page and the test plan are updated at each increment's checkpoint.
