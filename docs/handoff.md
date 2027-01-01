# temp_res_test web app handoff
**BUILT, NOT LIVE (2027-01-01): 0.1.87 (D98; branch do-your-best; thread "Tell testers mistakes are expected") = 0.1.86 + the note
on expected wrong answers asks testers to do their best. Next free after it 0.1.88, D99.**
**CURRENT (2027-01-01): live 0.1.86 (D97; Barna, card: "Put it live"; branch restart-after-call) = 0.1.85 + the run starts again from the
beginning when the app was hidden (phone call). Next free version 0.1.87, next free decision D98.**
**Before it (2027-01-01): 0.1.85 (D96; Barna, card: "Put it live"; branch balanced-mask) = 0.1.84 + line mask equally black on
the left and right (itMask 5).**
**Before it (2027-01-01): 0.1.84 (D95; Barna, card: "Put it live"; branch highlight-pause) = 0.1.83 + no highlight of the last
answer after a break, pause screen repaired.**
**Before it (2027-01-01): 0.1.83 (D94; Barna, card: "Put it live"; branch frame-rate-fix) = 0.1.81 + corrected frame duration
(refresh rate, frames shown, ms). 0.1.82 / D93 = preview trace-marks (phone recording, not live). D91, D92 = decisions
without an app change.**
**Before it (2026-12-31): 0.1.81 (D90; Barna, card: "1. Bird with trail, put it live"; branch app-icon) = 0.1.80 + home-screen
icon.**
**Before it (2026-12-31): 0.1.80 (D89; Barna, card: "Put it live"; branch plot-axis) = 0.1.79 + result plot axis from 0.5,
lower only for lower points.**
**Before it (2026-12-31): 0.1.79 (D88; Barna, card: "Put it live"; branch mistakes-expected) = 0.1.78 + note on the
instructions screen that wrong answers are expected.**
**Before it (2026-12-31): 0.1.78 (D87; Barna, card: "Live, axis from 0.4"; branch plot-portrait) = 0.1.77 + higher result
plot in portrait, P(correct) axis from 0.4.**
**Before it (2026-12-31): 0.1.77 (D86; Barna, card: "Put it live") = 0.1.76 + ring and result plot keep their shape when the phone
is turned.**
**Before it (2026-12-31): 0.1.76 (D85; Barna, card: "Put it live") = 0.1.75 + start screen fits in portrait.**
**Before it (2026-12-31): 0.1.75 (D84; Barna, card: "Put it live") = 0.1.74 + bird picture on the start screen.**
**Before it (2026-12-31): 0.1.74 (= 0.1.73 + new look of the start, display-check, thank-you and result screens; D83; Barna,
card: "Put it live now"; measurement unchanged).**
**Before it (2026-12-31): 0.1.73 (= 0.1.71 + figure and mask drawn in memory first; pulse and equal lines are link options,
default off; D82). Preview 0.1.72 stays at preview/pulse-marker/. Older "next
free" notes below are history.**
**NEXT STEPS.** The side-preference work agreed on 2026-12-29 (D76) is finished: per-run correction (does not make repeats
agree better), equal-line trials (D77) and pulsing marker (D78, D79) are analysed; results in D82, details in the private
repository wwit-data, `analysis/side_correction/method.md`. Decided 2026-12-31 (D91): the app's score stays uncorrected, a side
preference is reported as a flag when runs are analysed, and the IT test stays at 80 trials.
Private analysis files named below as "project files wwit/analysis/..." are also in wwit-data under `analysis/`.
REPOSITORY RENAMED wwit -> temp_res_test (2026-12-29, Barna; thread "Rename repository to temp_res_test"). App address is
now https://szabobarnaki.github.io/temp_res_test/ ; GitHub Pages does not redirect the old one. No app file changed
(relative paths; still 0.1.67). Unchanged: wwit-data, the wwit-upload Worker, CSV names, storage keys on phones.
0.1.67 (D74, D75) DEPLOYED to web-app + main 2026-12-29 (Barna: "Push those settings as default"; branch combined-test;
thread "Combine newest features into test link") = 0.1.66 + progress-breaks (0.1.64) + line-mask (0.1.65), nothing else
new. Default IT mask = random line pieces. Both source branches are contained in main. (Next free at that time: 0.1.68, D76.)
0.1.66 (D73) DEPLOYED to web-app + main 2026-12-26 (Barna card "Deploy 0.1.66 now"; branch os-version, from 0.1.61) (2026-12-26, thread "Add automatic phone timing
report"): CSV columns os_version, browser_version (js/screensize.js detectVersions). Measurement unchanged. Phone timing
report itself = GitHub Action in wwit-data (its README). Unmerged: 0.1.62-0.1.64 progress-breaks, 0.1.65 line-mask.
(Next free at that time: 0.1.67, D74.)
0.1.65 (D72) on branch line-mask (from main 0.1.61), NOT deployed (2026-12-25, thread "Correct inspection time scores
for response bias"): IT mask itMask 4 (default) = random line pieces (3 mm wide, 5-14 mm, angles 0-180, ~55% black,
seeded per mask) in the patch rectangle. Reason: Barna's 0.1.62 square run 67/68 correct at 1 frame ("the black square
makes it easy"; "Find another mask"). D69-D71 / 0.1.62-0.1.64 = branch progress-breaks (other thread); merge both
before deploying. npm test 81/81. (Next free at that time: 0.1.66, D73.)
0.1.64 (D71) PREVIEW ONLY, live stays 0.1.61 (2026-12-25, same thread and branch) = 0.1.63 with the progress bar on
screen during the whole test, not only between trials. (Next free at that time: 0.1.65, D72.)
0.1.63 (D70) preview only, replaced by 0.1.64 (2026-12-25, thread "Add progress bar, breaks, repeat schedule"; branch
progress-breaks, preview/progress-breaks/) = 0.1.62 without the repeat schedule: neutral progress bar, 2 breaks per run
(js/pacing.js), thank-you screen. Known, older than this change: the result screen WITH the quality-fail notice
overflows by a few px (hu at 740x360; all languages at 568x320).
0.1.62 (D69, 2026-12-24, preview only, replaced by 0.1.63) = the same plus a schedule of 3 runs on 3 days.
0.1.61 (D68) DEPLOYED to web-app + main 2026-12-22 18:45 UTC (Barna card "Go live now"; branch square-mask) (2026-12-22, thread "Correct inspection time scores for response bias"):
IT mask itMask 3 (default) = solid black rectangle over the whole figure (same outline as the 0.1.59 check patch).
0.1.60 (D67, branch solid-mask, preview only) = checks + solid strips over both legs: REJECTED by Barna (short leg
appears to grow). Dev helper tools/render_it_mask.html?itMask=N. npm test 80/80. (Next free at that time: 0.1.62, D69.)
0.1.59 (D66) DEPLOYED to web-app + main 2026-12-21 20:07 UTC (Barna card "Deploy 0.1.59 live now"; branch noise-mask) (2026-12-21, thread "Check inspection time symbol for cultural meanings"):
IT backward mask = random black/white check patch over the whole figure (itMask 1); the lightning bars (itMask 0) can be
read as SS runes. No preview was published. Needs re-pilot (not pooled with
<= 0.1.58). npm test 79/79. (Next free at that time: 0.1.60, D67.)
STANDING RULES (Barna 2026-12-18, D64): every change follows docs/regulatory/README.md (diagnostic readiness:
build hash stamp, change log, REQ + test, risk log, QC never weaker, frozen releases for studies, no diagnostic claims).
0.1.58 (D65) DEPLOYED to web-app + main 2026-12-21 15:26 UTC (Barna card "Deploy 0.1.58 now"; branch it-side-balance) (2026-12-21, thread "Correct inspection time scores for response
bias"): IT long side balanced at every duration (per-frame-count left/right pair; new pair opens with the side that is
behind over the run; ?itSideBalance=0 = old run-level pairs). (Next free at that time: 0.1.59, D66.)
HANDBOOK (Barna 2026-12-19): docs/handbook.md is the entry document for newcomers; update it with EVERY app change (rule 11).
0.1.57 DEPLOYED to web-app + main 2026-12-19 01:10 UTC (Barna card "Deploy 0.1.57 now"; thread "Prepare app for diagnostic use"): build fingerprint js/build.js
(tools/stamp_build.mjs; npm test fails when stale), CSV build_hash/url_overrides/run_valid/qc_* columns, run QC
js/qc.js (QC_VERSION 1, docs/regulatory/qc_limits.md), "For research use only" label, fail notice on the result
screen, tools/publish_release.sh (frozen release/<version>/ + tag). Based on main 0.1.55; 0.1.56 = branch qr-session.
npm test 77/77; headless start + result (fail notice) OK. (Next free at that time: 0.1.58, D65.)
MAIN UPDATE (2026-12-18, Barna: "Include its changes in main" after testing the 0.1.54 preview): main = 0.1.55 =
0.1.54 (IT easy trials 13 -> 6: itWarmup 2, itTrials 78, itEasyEvery 16, total 80; D61) + hand demo before the
practice and round-start captions (D62, branch hand-demo). Deployed to web-app + main.
Analysis of D61 (private, project files): wwit/analysis/it_trial_count_2026-12-18.md.
PREVIEWS: `sh tools/publish_preview.sh <branch>` on main copies the branch's index.html/css/js/vendor to
preview/<branch>/; commit and push main + web-app. Link: https://szabobarnaki.github.io/temp_res_test/preview/<branch>/
(same origin as the live app, so upload works; root app unchanged). Old previews (it-easy-trials, hand-demo) are now
equal to or older than main; delete them when no longer needed.
NEXT (2026-12-18, thread "Switch TOJ to 40-trial curve scoring"): 0.1.53 = 0.1.52 with TOJ back to 80 trials
(tojTrials 76; D60), one-parameter curve kept. Reason: older testers' 40-trial repeats varied widely (project file
wwit/analysis/toj_older_testers_2026-12-18.md). npm test 71/71; headless 80/80 valid.
0.1.53 deployed to web-app + main 2026-12-18 17:22 UTC (Barna card "Deploy 0.1.53 now").
2026-12-17: 0.1.52 = TOJ one-parameter curve, 40 trials (D59), deployed to web-app + main 2026-12-17 22:06 UTC (Barna card).
2026-12-17 thread "Add TOJ test to the app": 0.1.51 = 0.1.50 + TOJ primary result = |SOA| at 75% correct (D58). Deployed to web-app + main 2026-12-17 08:18 UTC (Barna card "Deploy 0.1.51 now").
2026-12-16 thread "Add TOJ test to the app": 0.1.50 = 0.1.49 + TOJ offset variant ?test=2&tojMode=1 (D57). Deployed to web-app + main 2026-12-16 22:55 UTC (Barna card "Deploy 0.1.50 now").
2026-12-16 thread "Add TOJ test to the app": 0.1.49 = 0.1.48 + second test, visual temporal order judgement, with
?test=2 (D56); plain link still IT. Deployed to web-app + main 2026-12-16 22:36 UTC (Barna chose "Deploy 0.1.49 now" on a card; 98174c5). npm test 66/66.
2026-12-16 thread "Add flag language picker to start page": 0.1.48 = 0.1.47 + app renamed "Temporal Resolution Test"
(D55), deployed to web-app + main 2026-12-16 17:21 UTC (Barna chose "Deploy 0.1.48 now" on a card).
2026-12-16 thread "Add flag language picker to start page": 0.1.47 = 0.1.46 + practice only on its own button (D54),
deployed to web-app + main 2026-12-16 10:46 UTC (Barna chose "Deploy 0.1.47 now" on a card).
2026-12-16 thread "Add flag language picker to start page": 0.1.46 = 0.1.45 + slow IT practice (6 trials with feedback,
D53) deployed to web-app + main 2026-12-16 10:38 UTC (Barna chose "Deploy 0.1.46 now" on a card). Note: D49-D52 were used twice on 12-15 by two threads.
2026-12-15 thread "Add flag language picker to start page": 0.1.43 = 0.1.42 + popup shows flags only (D52), deployed to web-app +
main 2026-12-15 22:05 UTC (Barna chose "Deploy 0.1.43 now" on a card).
2026-12-15 thread "Add flag language picker to start page": 0.1.42 = 0.1.41 + IT title "Temporal Resolution Test"
(translated name small in brackets) and one flag button opening a language popup (D51), deployed to web-app + main
2026-12-15 21:56 UTC (Barna chose "Deploy 0.1.42 now" on a card).
2026-12-15 thread "Add flag language picker to start page": 0.1.41 = 0.1.40 + five flag buttons (en/sv/nb/da/hu) on the
start screen (D50), deployed to web-app + main 2026-12-15 21:47 UTC (Barna chose "Deploy" on a card).
2026-12-15 thread "Compare phone tests of temporal vision": 0.1.35 deployed to web-app + main (Barna chose on a card
13:33 UTC "Deploy with IT as default") = 0.1.32 + masked inspection time (D43, docs/it_design.md), now the DEFAULT test;
?test=0 = wagon wheel.
Barna: TOJ is the second alternative to explore after IT (D44). npm test 58/58 (4 new in tests/it.test.mjs).
2026-12-15 thread "Add new default wheel image": 0.1.31 deployed to web-app + main 2026-12-15 11:17 UTC (Barna chose "Deploy now as a pilot" on a card) =
0.1.30 + sinusoidal radial grating as default stimulus (D39); old dot wheel with ?stim=0. Re-analysis of all runs:
docs/reversal_vs_guess.md (2026-12-15 section): dot-wheel v50 ~12 is set by the spiral geometry, Barna's 12-15 10:34 run
matched everything up to 14.9. OPEN: with the grating, guessing (not reversal) is expected below the 9 deg/frame
ceiling; the 1->0 fit may not suit it. Pilot runs decide (possible guessing model, 75% point).
2026-12-15 thread "Translate app into five languages": 0.1.30 = 0.1.29 + five languages (D38), deployed to web-app + main
2026-12-15 05:52 UTC (Barna chose on a card "Deploy now").
Older header: updated 2026-12-14 12:30 UTC by thread "Add Bayesian wheel placement" (web-app = main = 0.1.27)
Versions: app 0.1.29 (swapped-arrow correction, D37; web-app = main); app 0.1.27 (Bayesian placement, D35; on web-app = main); app 0.1.26 (0.1.26: whole test at 60 Hz, D34; 0.1.25: wheel stopped at a 60 Hz drop, reason refresh_drop; 0.1.24: download/share buttons hidden from testers, shown by 1 s press on the result text or ?admin=1; 0.1.23: re-exports of old rpm/deg-s fits converted to deg/frame (csv.js fitInDpf); 0.1.22: upload turned on, Worker https://wwit-upload.szabo-barna-md.workers.dev/ -> private szabobarnaKI/wwit-data runs/; 0.1.19-0.1.21 = UI/data only: white screens, remembered participant, GitHub upload, phone ID; protocol = 0.1.18)
Tests: `npm test` 45/45 (0.1.27, incl. tests/psi.test.mjs; headless smoke run not done for 0.1.27). 41/41 (0.1.26; headless smoke run at 60 Hz OK, incl. tests/upload.test.mjs for the Worker with GitHub mocked).
Tests: `npm test` 33/33 (0.1.18); headless Chrome smoke run (844x390@3, overrides) completed: result screen in
deg/frame, CSV has speed_dpf/v50_dpf, no console errors. Simulation: docs/sim_0.1.17.md.

## Goal of this phase
Static web app (no backend): rotating dot wheel, Left/Right response, 10 s cap, Firth logit match~step,
v50 = -b0/b1 in DEGREES PER FRAME, profile CI, QR/typed ID, CSV export.

## State
0.1.17 = interval protocol (D25) + deg/frame primary with per-run ceiling (D26); 0.1.18 adds the high check (D27).
Not yet run on a phone.
Confirmed earlier: Firth (estimates + profile CI) matches tools/firth_ref.py on 13 fixtures; S22 120 Hz runs OK.
Not yet confirmed: 5 cm ruler check, QR camera, iPhone Safari.

## Next steps, in order
00. DONE: 0.1.27 Bayesian placement (D35) deployed to web-app + main 2026-12-14 16:01 UTC (Barna chose on a card
   "Deploy 0.1.27 now"). Next: Barna runs 0.1.27 on the S22 (60 Hz); check: CSV level_phase ramp/psi/high,
   psi wheels cluster near v50, psi_v50_mean_dpf converges to v50_dpf, CI width vs 0.1.26 runs.
   Open: CI coverage 90-94% in some sim cells (docs/sim_0.1.27.md); if Barna cares, options: bootstrap/calibrated CI,
   or a few wheels spread (e.g. every 5th Psi wheel at v50 +- 2 SD).
0. Barna runs 0.1.18 on the S22 (start screen must show 0.1.18) and uploads the CSV; check: ramp intervals, tip,
   dense windows, v50_dpf vs earlier runs (~11.2-12.0 deg/frame = 224-240 rpm at 120 Hz), wheel count (sim: ~53 + 6 high),
   high_match_share (expected ~0 for Barna = reversal).
1. S22 reproducibility (uploads/, docs/journal.md): 120 Hz v50 240.0 / 226.2 / 223.7 rpm (0.1.13-0.1.15) = 12.0 /
   11.3 / 11.2 deg/frame; 60 Hz (0.1.4) 106.5 rpm = 10.7 deg/frame. Barna to add 3-5 runs on separate days.
2. Barna: 5 cm ruler check on the S22; QR camera test; iPhone Safari test.
3. Slow-motion video check of timing on a real phone.
4. Reversal vs guessing: docs/reversal_vs_guess.md (S22: reversal, 0/20 above tip, floor <= 0.10). Per-person check = D27.
5. Possible: allow 60 Hz phones again now that the measure is deg/frame (D19 refused them because rpm differed);
   only if Barna asks.

## Decisions
- D98 2027-01-01 (Barna: "In the instructions, at the end of the text on errors being expected, add that the user is still asked to
  do his/her best with the answers."; 0.1.87): one sentence added to limitsNote in the five languages; nothing else changed.
- D97 2027-01-01 (Barna: "If the run is paused due to a call, restart it instead of continue, as a phone call may be a significant
  distraction."; 0.1.86, branch restart-after-call, from main 0.1.85): a web page cannot see why it was hidden, so ANY hiding of the
  page (call, other app, screen lock) during a trial, the blank after it or a planned break gives the run up; the pause screen says so and
  the next start is a new run (new session id, seed and trials) after a new display check. The given-up trials are not saved or uploaded;
  the protocol JSON of the new run has `restartedAfter` = trials shown in each given-up start, e.g. "3 7". Unchanged: a wrong refresh rate
  pauses and goes on (the person may have to open the phone settings); planned breaks. Not detected: a call that only rings or shows a
  banner while the page stays visible. Checked headless (hidden in a trial and in a break), not on a phone.
- D96 2027-01-01 (Barna: "the line mask is often asymmetrically distributed, and dense sides may modify the side perception
  heavily ... would a more balancedly distributed line mask be more appropriate?"; 0.1.85, branch balanced-mask, from main 0.1.84;
  tried as a preview first: "The mask felt ok", live the same evening): the exact masks of 21 pilot runs (1776 trials) were rebuilt. Answers are pulled to the side with more black at the leg
  end (0.14 probit units per SD, p 0.005 corrected for 4 zones; up to 4 frames 77% correct with the denser end on the longer side,
  60% on the shorter side). IT itself changes by about 2% at most in simulations, the run-to-run spread not at all. Private report: wwit-data
  analysis/mask_balance/report.md. Also found: the mask seed was the mask's number, so every run showed the same masks in the
  same order. New itMask 5 (default): same line pieces, only the 132 patterns of js/masks.js (tools/make_balanced_masks.mjs; about 1 in
  2500 random patterns passes: left-right difference of the black share at the leg ends <= 0.08, whole leg 0.06, lower part 0.05, half 0.03 on the
  tool's grid, leg ends neither bare nor solid, total black as before); shuffled per run, half mirrored, no pattern twice in a run,
  seed and mirror in the CSV (it_mask_seed, it_mask_mirror). All 132 looked at once: no recognisable symbol. Checked with an
  independent raster (tools/mask_balance_ref.py). Rejected: mirror-symmetric mask (strong shapes, may make the task easier; not
  tested). ?itMask=4 = old mask. The list holds for the default figure only (itShortMm 25, tilt 12, 3 mm lines).
- D95 2027-01-01 (Barna: "After each pause during the runs, the most recently chosen side stays highlighted, which is slightly
  disturbing."; 0.1.84, branch highlight-pause, from main 0.1.83): cause = the app itself (class `chosen`), not the phone: it
  was cleared only when the next trial started, so it came back for the 1 s (`breakReadyMs`) between a break and that trial. Now cleared
  before the break and when the test starts again. Unchanged: between ordinary trials the chosen side stays blue for the
  500 ms blank and is cleared when the fixation starts, 1 s before the figure.
  Found in the check: when the app was hidden during a trial (or its refresh rate was wrong), the pause screen never came; the
  test froze and the run was lost. Cause: local `t` in runTrials hid the text function t() (since the translations, 0.1.30). Repaired in 0.1.84. Both checked in
  desktop Chrome, old against new build; not yet on a phone.
- D94 2027-01-01 (Barna: "Is there a chance that the frame counting process is buggy?"; card: "Fix it, show me before it goes
  live"; 0.1.83, branch frame-rate-fix, from main 0.1.81): the frame duration was the median of rounded browser times
  (iPhone 17 ms = 58.82 Hz in every run, S22 16.7 ms = 59.88 Hz). True rates: iPhone 60.00, S22 59.76 (its own display log
  agrees). Side effect on iPhone: 399 ms counted as 23 frames instead of 24 (16 of 2,889 figures). Now framePeriod = mean of
  the intervals between 0.5 and 1.5 x the median. `qc_median_hz` stays a median (limit check only). Report: project files
  wwit/analysis/frame_count/report.md.
- D93 2026-12-31 (Barna: "Yes" to preparing a phone recording that checks which figures reach the screen; 0.1.82, branch
  trace-marks, preview only): `?traceMarks=1` labels the figure and mask onsets with performance.mark and stores the clock time
  (`fig_epoch_ms`). The phone records itself (Developer options > System Tracing, categories gfx + webview, Chrome flag
  enable-perfetto-system-tracing); no computer or camera. Reader: read_recording.py (wwit-data
  analysis/screen_recording/), tested on desktop Chrome 159 only. CHECK LINK: preview/trace-marks/?traceMarks=1&itWarmFrames=1
  &itEasyEvery=1&itWarmup=2&itTrials=28&itEqual=0&breaks=0&itShortMm=5 , ID CHECK, 30 trials of 1 frame. READING (fixed before
  the run): 30/30 shown for 1 frame excludes more than about 10% missing figures (one-sided 95%). The recording shows that a
  frame was presented and when, not what was in it or how fast the pixels change.
  RESULT (2027-01-01, S22, 30 figures of 1 frame): none missing (one-sided 95% limit 10%); 29 on screen for 1 frame, 1 for 2
  frames because the mask reached the display one refresh late. The app's frame log cannot see such a delay (it said 1).
  Limits: Chrome's own record was readable for figures 1-5 only, the rest rests on the phone's display log plus 1 dropped frame in
  697 readable ones; the recording itself may have slowed the phone. Details: wwit-data analysis/screen_recording/README.md.
- D92 2026-12-31 (Barna: "Note in the journal that the original wagon wheel test was abandoned as it was possible to hit the technical
  limits of the current phone technology with 60Hz refresh rate, but may be taken into consideration again if technology and
  hardware standards improve."; no app change): docs/study_questions.md rewritten for inspection time, same question
  numbers; the wheel version is kept as docs/study_questions_wheel.md.
- D91 2026-12-31 (Barna: "agree" to both; no app change): 1) the IT score stays uncorrected for a side preference; a preference
  is only reported as a flag when runs are analysed (not a message in the app). 2) The IT test stays at 80 trials; 24 more
  would take about 80 s and lower the run-to-run variation only from about 16% to 14% in simulation.
- D90 2026-12-31 (Barna: "Can you create an icon for the app, that is shown when a shortcut icon is set on the phone screen?";
  0.1.81, live; branch app-icon): the bird of the start screen on light blue, css/app-icon.svg = source of the PNGs (180 iPhone, 192 and
  512 Android). Kept inside the middle of the square, since Android may cut it to a circle. Barna, card: "1. Bird with trail, put it
  live": two paler copies of the bird behind it (other ideas shown: single bird, eye with clock). No web app manifest, and the existing header lines are unchanged, so
  the app opens as before. A shortcut made earlier may keep its old icon: remove it and add it again.
- D89 2026-12-31 (Barna: "Everything below 0.5 is blank, no axis, no labels, no estimated curve. Use 0.5 as default minimum, and
  change flexibly if any measurement point shown is below that."; 0.1.80, live): js/plotaxis.js accAxis: axis from 0.5; with a lower point it
  goes down to the next lower 0.1, with a line and label there. Points are no longer lifted to 0.4. The curve cannot go below 0.5
  (guessing). IT and TOJ 75% plot. Replaces the 0.4 axis of D87.
- D88 2026-12-31 (Barna: "In the instructions, include that the app tests the limits of the human eye and brain deliberatedly, and
  it is expected that the test feels impossible to complete without wrong answers."; 0.1.79, live): framed note (key limitsNote, five
  languages) on the instructions screen of IT and TOJ; not for the wagon wheel, which has no wrong answers. Right column
  in landscape, below the instructions in portrait. Paddings and text of that screen are smaller only on small phones.
- D87 2026-12-31 (Barna: "The results graph is vertically compressed in portrait."; 0.1.78, live): cause = fixed low plot height in portrait
  (240 px; 24% of the screen height on screens up to 700 px high, from 0.1.76), not the turning fault of D86. Now the plot takes the
  height left on the page, up to a square. Card: "Live, axis from 0.4": the P(correct) axis
  (IT, TOJ 75% plot) starts at 0.4, was 0, in both orientations; values below 0.4 are drawn at 0.4 as before. Checked at 320x480 to 800x1200, en + hu, with and without the
  quality notice, opened in portrait and turned.
- D86 2026-12-31 (Barna: the new image on the refresh-rate page "is ok in portrait but becomes horizontally compressed in
  landscape"; 0.1.77, live): cause = the ring was sized once, before Continue turns the phone to landscape, and its
  box was not square in portrait. Now redrawn on a size change; the same for the result plot. Check every page by TURNING the
  phone while it is open, not only by opening it in each orientation.
  Test and practice screens checked for the same fault (0.1.36, 0.1.48, 0.1.67, 0.1.76; simulated, 24 size changes per run): no
  stretched frame. js/wheel.js resizes the canvas on every size change (same code in those versions), and a trial during which
  the size changes is interrupted and repeated. Earlier results are not affected.
- D85 2026-12-31 (Barna: "The first page does not fit on a screen in portrait format. Can you merge the participant name and the
  button to change the participant into a single field, to spare space?"; 0.1.76, live): one field = button
  #btn-change-user. In portrait the page is as high as the visible screen and the picture takes the height that is left.
- D84 2026-12-31 (Barna: "propose some figure or background image for the very first page, that matches the app's purpose";
  card: "3. Bird in flight"; 0.1.75, live): still picture of one bird at five successive moments, start screen
  only. The two small buttons stand side by side under it. Other ideas shown: bouncing ball, eye with a clock, drop.
- D83 2026-12-31 (Barna: "Propose changes that make the app more visually appealing for the users, but not distracting during
  the measurements"; 0.1.74, live by Barna's card "Put it live now"): only the start, display-check, thank-you and result screens change.
  Backgrounds almost white (#f3f7fc) so the eyes are not adapted to a dark or coloured screen before the test. Check: ring
  that fills once (js/checkring.js, drawn in memory, same frame loop as before) instead of the black-and-white wheel, then a
  still tick or exclamation mark; answer large, numbers small. Thank-you: one tick, the same whatever the result. Only
  animation outside the check: that tick is drawn once (0.6 s, off with the phone's reduced-motion setting). No new texts.
- D82 2026-12-31 (Barna, card: "Only drawing in memory"; 0.1.73, live): 0.1.72 goes live with `itPredraw` 1, `itPulse` 0 and
  `itEqual` 0 (was 6 in the previews). Runs are the same as in 0.1.71 trial by trial and pixel by pixel. The options stay
  available in the link (`?itEqual=6`, `?itPulse=2`).
  Result behind it, two mixed runs of the person with a lean (plan D78): equal lines 34 of 48 answered to the favoured side
  (p 0.006), similar for both kinds (18/24 long, 16/24 short) = a favourite answer side, or a line that only looks longer, rather than unequal
  seeing. Pulse: no sign of help (lean -0.10, 95% -0.30 to +0.11, against all steady trials; 59/80 right with and without).
  The side difference in the scored trials was smaller than in earlier runs, with and without the pulse (practice possible).
- D81 2026-12-30 (Barna: in most 1-frame trials it seemed that no figure was shown; "Can it be drawn in memory first, before
  displaying the 2-arms object?"; 0.1.72, branch pulse-marker, preview only): `itPredraw` 1 (default) = figure and mask are drawn
  on canvases in memory at the start of the fixation (ItFigure.prepare, warm) and only copied to the screen when due; 0 = drawn
  when due (<= 0.1.71); 2 = half of the trials each way. Pixel-identical (4 masks, 6 figures, 2340 x 1080). Generating the 67 line pieces
  takes next to no time; drawing them is the work: about 6 ms on a slowed-down test computer (black square 2.5 ms) of the 16.7 ms
  frame, so a skipped figure looks unlikely, but a phone was not measured. New CSV columns it_predraw, it_fig_draw_ms, it_mask_draw_ms (script
  time only; a browser cannot see the graphics chip's work or what the screen really showed).
  CHECK WITHOUT CAMERA (filming is not possible for months): `?itPredraw=2&itWarmFrames=1&itEasyEvery=1&itWarmup=2&itTrials=38
  &itEqual=0&breaks=0&itShortMm=5`, ID CHECK: 40 trials of 1 frame, line mask, half old and half new drawing, short line 5 mm
  instead of 25 so that the figure is easy IF it is shown. READING (fixed before the run): nearly all right in both = the screen
  showed the figures in both, so the earlier impression is masking (20/20 excludes more than about 28% missing figures, 40/40
  more than about 14%, one-sided 95%); new clearly better than old = the old drawing lost figures; both near half = undecided
  (the mask may hide even this figure, or both ways lose it).
  Live runs stay comparable only if the check shows no difference between old and new drawing.
  RESULT (2026-12-30, S22): old 18/20, new 17/20 right (p 1.0), 4 of the 5 errors in the first 9 trials. Script time at mask onset
  0.8 ms (max 3.3) old, 0.2 ms (max 0.6) new. Closest to "nearly all right in both": most figures reached the screen and the old
  drawing lost no more than the new, so the earlier impression is masking. Not excluded: a minority of missing figures (one-sided 95%
  limit 49% over all 40 trials). Live and new runs stay comparable. Recommendation: test runs of the person with a lean can
  start; take the drawing in memory into the next live update, no hurry (Barna decides).
- D79 2026-12-30 (Barna after his 0.1.69 run: "The pulsating marker was extremely distracting: both the magnitude of pulsation
  felt too large, and the time between pulsation and showing the object too short"; 0.1.70, branch pulse-marker, preview
  only): pulse 6 -> 7 mm (was 9) between 900 and 400 ms before the figure (was 500 to 100), so 500 instead of 400 ms long and
  growing about 4 times slower. New values chosen by Claude; adjustable in the link: `itPulseMm` (6-12), `itPulseGapMs` (0-500).
  Fixation stays 1000 ms in every trial, pulse or not. New CSV columns it_fix_ms, it_fix_max_gap_ms. 0.1.69 pulse trials are
  not pooled with later ones. No other tester runs it before Barna has tried it and is satisfied. A gentler pulse may also
  guide the gaze less, so "lean unchanged" says even less about gaze. The rest of the plan in D78 is unchanged.
- D78 2026-12-30 (Barna: "Add the pulsing center marker as an option that is not yet default. Can I test the equal length
  arms and pulsing center marker options so that their effect can be evaluated?"; 0.1.69, branch pulse-marker, on top of
  equal-lines, preview only; then "Try to minimize the number of necessary test runs", to preserve compliance): `itPulse`
  1 = the bull's-eye grows 6 -> 9 mm and back between 500 and 100 ms before the figure (js/it.js pulseScale, js/config.js
  PULSE); default 0 = 0.1.68 exactly. 2 = MIXED: within one run half of the scored trials pulse, balanced per duration and
  side (ItSession.pulse), equal-line trials always steady. Size and timing chosen by Claude, open to Barna. CSV per trial:
  `it_pulse`. Preview runs of 0.1.68 count as steady.
  TEST PLAN: one link for everyone, `?itPulse=2&itEqual=12` (80 scored + 24 equal-line trials, about 80 s longer than live).
  TWO runs of the person with a lean; runs of people without a lean are not needed. This replaces the "about 5 runs" of D77.
  The run's own IT mixes both marks: do not pool it with other runs.
  READING (fixed before any data; script `side_correction/pulse.py` in wwit-data). Lean = % correct with the right line longer
  minus % correct with the left line longer.
  1) Pulse: lean in the pulsing trials vs the steady trials of the same runs plus the person's earlier steady line-mask runs
     (z test); the same-run comparison alone is the check. Simulated with the app's placement, lean c 0.7, five earlier
     runs: 2 runs find a lean that disappears in 88% (same runs alone 76%), one that halves in 41%; 3 runs 97% / 56%. Lean gone
     = it came largely from gaze or attention. Lean unchanged = no support for gaze, but a pulse may fail to move the gaze.
  2) Equal lines: first both kinds together (48 trials in 2 runs, power 92% for the expected 74% answers to one side), then
     per kind as in D77 (24 each, power 60%), so preference vs seeing may stay open.
  3) IT with vs without the pulse: only a rough ratio (95% limits about x/÷ 1.65 after 2 runs); a lower IT could also be
     the pulse's warning effect. A pulse in half of the trials could carry over to the steady ones and hide part of the effect.
- D77 2026-12-30 (Barna: "Introduce the equal lines after tomorrow's runs"; 0.1.68, branch equal-lines, preview only):
  12 equal-line trials per IT run on top of the 80: 6 with both lines long (30 mm), 6 with both short (25 mm); `itEqual`
  per kind, 0 = the 0.1.67 run exactly. Number, spacing and durations chosen by Claude, open to Barna. One at a random
  place in each of 12 equal blocks of the main trials (after the first 6), kinds in random pairs, each at the duration
  the placement would choose at that moment. No right answer (match empty): never in the IT fit, placement, easy-trial or
  side checks; not shown to the person. CSV: equal_lines, eq_long_n/right, eq_short_n/right. About 40 s longer.
  READING (fixed before any data; answers "right" per kind, person's runs added up, exact binomial test against 1/2):
  lean in both kinds of similar size = preference (or a line that only looks longer); lean only with both LONG = gaze or
  seeing; no lean in either while the side difference in the 80 trials remains = seeing. Power for a 75% lean at the 5%
  level: 39% with 12 trials of a kind (2 runs), 61% with 24 (4 runs), 80% with 30 (5 runs), so ONE run says little.
- D76 2026-12-29 (Barna: correction "solely based on the same run's data, without pooling with earlier measurements";
  "Introduce the equal lines after tomorrow's runs"; yes to the order in NEXT STEPS). SIDE PREFERENCE. Some testers are
  much more often right when the longer line is on one side. Calculation only so far, scoring unchanged.
  Method (fixed before the 12-30 runs): the app's own model, grids and priors plus one number c per run,
  P(right | side s) = lapse + (1 - 2 lapse) Phi(s z(p0) + c), c uniform on -2..2; c = 0 is exactly the app model.
  Findings from simulation with the app's own placement: without a preference the correction changes IT by about -2%;
  with a clear preference (c about 0.6) 80 trials are too few to measure c well, so the corrected IT is about 15% too
  low (app about 5% too high) and varies more from run to run. Letting c change with the frame count (separate values
  or a smooth curve) does not help single runs. Recommendation, accepted by Barna 2026-12-31 (D91): keep the app's
  score and report the preference as a flag.
  Open question: the same data can come from answering (a favourite side) or from seeing (gaze usually a little to one
  side of the marker, phone held off-centre, one side seen less well). One run cannot separate them.
  Equal-line trials: any lean there cannot come from a length difference. A lean only with both lines LONG points to
  gaze or seeing; a similar lean with both SHORT points to preference (a line that only looks longer could do the same).
  To settle when building: number of trials, durations, that they have no right answer and so stay out of the IT fit,
  Psi placement and the easy-trial and side checks in js/qc.js; CSV marking; REQ, tests, risk and change log.
  Considered, not planned: figure shifted left or right of the marker, naming a symbol at the centre, camera eye tracking.
- D80 2026-12-30 (Barna: "change spaces in ID to _"): cleanId (js/qrpayload.js) turns each run of spaces inside a typed or
  scanned ID into one underscore; spaces at the ends are dropped, so "ABC " and "ABC" stay the same person. Before, an ID
  with a space was refused. Stored runs are not renamed. Branches with an older cleanId need main merged in.
- D75 2026-12-29 (Barna after testing 0.1.67 on the S22: "No direct comparison is needed to the previous masks, use the
  one I most recently tested as the default. The other features I tested were also fine. Push those settings as
  default."): 0.1.67 goes live with itMask 4, progress bar and breaks. The planned ABBA runs against ?itMask=0 are
  dropped; results are not pooled with earlier masks.
- D74 2026-12-29 (Barna: "Provide a new link to test inspection time with the newest mask, progress bar, pauses and
  error reporting features"; 0.1.67): one build with 0.1.64, 0.1.65 and 0.1.66, as a preview; live unchanged.
- D72 2026-12-25 (Barna: "Find another mask", after the solid square left him at the 1-frame floor): IT mask 4 =
  random line pieces of the line width (pattern mask), default on branch line-mask. Uniform mask hides but does not
  disrupt the figure; pieces share the figure's features, none is tied to a leg (no growth cue), a trace in a gap
  looks like another piece.
- D71 2026-12-25 (Barna: "Make the progress bar visible all time during the test"; 0.1.64): the bar stays on screen in
  every phase of a trial (top edge, clear of the figure and mask). Its length changes only at the start of the blank
  after an answer, so nothing moves while a figure or mask is shown. Not shown in the demo or the practice.
- D70 2026-12-25 (Barna after trying 0.1.62: "The scheduler is only disturbing, remove it"; 0.1.63): repeat schedule
  removed completely (js/plan.js, texts, settings planRuns/planGapDays, CSV run_no/plan_run/prev_run_h). Do not add it
  back. Progress bar, breaks and thank-you screen stay. Repeat runs are still told apart by ID, phone and start time.
- D69 2026-12-24 (Barna: "Yes, add these to the app", to the offer of a neutral progress bar, planned breaks, a
  thank-you screen and a fixed schedule of 2-3 runs per person as a preview; 0.1.62). Defaults chosen by Claude, open to
  Barna: bar grey, only in the blank between trials (replaces the trial number), same for right and wrong answers;
  2 breaks (after 27 and 53 of 80 trials), self-paced, no countdown, then 1 s of fixation; 3 runs, each on a later
  calendar day than the last counted one; the plan is shown, never enforced. A run that fails QC does not count and
  may be repeated at once; other early runs are "extra". The plan is kept on the phone per participant ID, test and app
  address. Trial count unchanged (D61). No points, themes, sounds or countdowns. ?bar=0&breaks=0 = the 0.1.61 run.
- D68 2026-12-22 (Barna on 0.1.60: "adds a motion signal on the shorter arm (getting longer) ... Even a black solid
  square would work"): IT mask 3 = one solid black rectangle (check-patch outline), default; no line-shaped parts, no
  white gaps. itMask 2 is not used in code (it was the 0.1.60 preview).
- D67 2026-12-22 (Barna: "Yes, build the solid mask"), REJECTED the same day (D68): 0.1.60 on branch solid-mask =
  check patch + solid strips over both legs at the long length. Reason for it: two older testers on iPhones, ABBA,
  check-patch IT about half the bar IT (details private, project files).
- D66 2026-12-21 (Barna, thread "Check inspection time symbol for cultural meanings": "Yes" to building a noise or
  jagged mask after the check found that the two lightning bars side by side can be read as SS runes, banned in DE,
  AT, HU; private note wwit/analysis/it_symbol_check_2026-12-21.md in project files): itMask 1 (default) = one
  rectangle of square checks (half the line width, 1.5 mm; black with p 1/2) covering both legs, the cross bar and a
  2 mm margin; a new seeded pattern after every figure (mulberry32(0x5eed + n), n = mask number in the run), the same
  pattern on all frames of one mask; white ring around the bull's-eye. Mask does not depend on the long side (no cue).
  itMask 0 = lightning bars (<= 0.1.58). Measurement-relevant: IT values may shift; re-pilot before study use.
- D65 2026-12-21 (Barna, after his "leaning right when unsure" report and the side-bias re-scoring of all IT runs,
  private analysis wwit/analysis/it_bias_2026-12-21.md in project files: "Implement alternative 4"): IT long side
  balanced at EVERY duration, not only over the run. Up to 0.1.57 one duration could get e.g. 15 left / 5 right, so a
  side bias fell unevenly. Now each planned frame count has its own left/right pair (random order); a new pair opens
  with the side behind over the run (run total 40 +- 2). Requeued invalid trials keep their side. itSideBalance 0 =
  old behaviour. Measurement-relevant (trial order); scoring unchanged.
- D64 2026-12-18 (Barna: "steer the app development so that moving to an accepted diagnostic tool is as easy as
  possible, including frame drops, version tracking, validity flags, etc."; 0.1.57): run-level QC with fixed limits
  (js/qc.js, QC_VERSION 1; fail = INCOMPLETE, FRAME_TIMING, REFRESH_RATE, EASY_ERRORS, NO_ESTIMATE; warn = others,
  docs/regulatory/qc_limits.md). D51 kept at trial level (shown duration used); the run fails only when < 90% of
  trials are frame-exact. Build hash over the shipped files in every CSV row and on the start screen; URL overrides
  in CSV. Research-use label on start and result screens; failed runs show "repeat the test"; flags with ?dev=1.
  Records in docs/regulatory/ (rules, intended purpose draft, REQ list, risk log, change log). Frozen study releases
  via tools/publish_release.sh. Limits are provisional: check against all pilot runs before the first study.
- D62 2026-12-18 (Barna: "The practice runs are somewhat difficult to understand, and it would be necessary to show more
  clearly when each trial starts and ends ... an animation, showing a hand that clicks at the appropriate side for a few
  turns"; 0.1.55): "Practice first" now plays cfg.demo (3, ?demo=0 off) example rounds before the practice (IT and both
  TOJ modes): caption "Example i of n: look at the centre", fixation, figure at practice-start speed, mask, then a hand
  (emoji, CSS transform) moves to the correct answer icon and taps it (icon highlighted, ring), green caption with the
  reason, "End of this example", empty screen; "Skip" button; "Now it is your turn". Practice rounds open with a
  caption "Practice i of n: look at the centre" (demoCaptionMs 1400). Practice-done screen has "Show the example
  again". Demo taps are not answers and nothing is recorded. Headless screenshots en/hu, IT + TOJ: OK, no errors.
- D61 2026-12-18 (Barna chose on a card "Build 0.1.54, fewer easy trials"; main goal = reproducibility; Barna: do NOT
  fix the IT slope from pooled data, slope only from the current run): IT easy trials 13 -> 6 (2 warm-up + every 16th
  main trial), total 80. Reason: simulation with the slope learned from the run: run-to-run SD of log IT ~5-10% lower
  at 80 trials, more at 40 trials and with early lapses. Psi also learning the slope and a wider lapse prior did not
  help (not adopted). Real 80-trial runs cut to 40/60 trials (Psi is nested) are the planned basis for choosing the
  trial count after more testers' repeat runs.
- D60 2026-12-18 (Barna: "Set 80 runs as default for TOJ", after older testers' 40-trial repeats varied widely;
  0.1.53): tojTrials 76 (total 80) again; model of D59 unchanged. ?tojTrials=36 still gives 40 trials.
- D59 2026-12-17 (Barna asked whether systematic error sources could be corrected to cut trials; chose on a card
  "Switch and cut to 40 trials" although keeping 80 until older testers confirm the shape was recommended; 0.1.52):
  TOJ primary = T from P(correct | |SOA|) = lapse/2 + (1-lapse)/(1+3^(-|SOA|/T)) (js/toj.js pAbs, TojAbsPosterior,
  makeTojAbsPsi, tojAbsEstimate; config tojThrMin/Max/N, tojFitThrN; tojAlpha*/tojBeta* removed), tojTrials 36 (total
  40). Reason: free log-logistic slope was the systematic error (analysis wwit/analysis/toj_error_sources_2026-12-17.md).
  Sim of the JS (40 runs/cell): bias -4..-15%, SD log 0.26-0.33, coverage 93-100%. Caveat: shape advantage partly
  built into the sim; check fit on older testers. Fit record measure 'abs75toj', no slope; app plot uses pAbs.
- D58 2026-12-17 (Barna: "the real aim should be to test whether short absolute duration is noticeable or not, rather
  than left-to-right and right-to-left are balanced"; chose on a card "Switch to absolute-delay threshold"; 0.1.51):
  TOJ scored correct/incorrect vs |SOA| with the IT model + IT Psi (js/toj.js tojItCfg/makeTojAbsPsi/tojResult; config
  tojAlpha*/tojBeta*), sides balanced in pairs; JND/PSS fit kept as secondary (CSV). Barna's offset run 05:07 UTC: 80/80
  correct but never below 3 frames. Sim: bias -7 to -18%, SD log 0.14-0.39, coverage 78-90% (open). npm test 68/68;
  headless 80 trials valid. Analysis: project files wwit/analysis/toj_first_run_2026-12-16.md.
- D57 2026-12-16 (Barna's first TOJ run, S22 0.1.49: 79/80 correct, JND 0.67 frames = floor, "It felt very easy in all
  steps"; Barna chose on a card "Build a harder variant"; 0.1.50): tojMode 1 = offset order. Both discs on together
  after fixation for tojOnMs 600 + uniform 0-tojOnJitterMs 300 ms, then one goes, the other N frames later; answer =
  side that disappeared first. TojFigure target/mask by o.mode; shared loop waits t.tojOnMs with both discs first.
  CSV toj_mode, toj_on_ms. Default tojMode 0 (onset). Headless: 80/80 valid, shown SOA = planned. npm test 67/67.
- D56 2026-12-16 (Barna: "Add the TOJ test to the existing app: a run command option shall switch between the current
  test and the new one"; 0.1.49): ?test=2 = visual TOJ (js/toj.js; docs/design.md Section 22). Two empty grey rings at
  +-20 mm + bull's-eye; black 10 mm discs, second onset N frames after the first, both held 500 ms, then off together;
  untimed answer = tap the half whose disc came first (light grey "1" icons). Signed SOA (> 0 = left first), no SOA 0.
  4 warm-up + 76 (every 8th easy) at |SOA| 15; Psi-marginal on JND with first side from balanced pairs, |SOA| 1-20.
  Model P(left) = lapse/2 + (1-lapse) expit(ln3 (s - PSS)/JND); result = posterior median JND (frames, ms), CI only
  with ?dev=1; PSS in CSV. Shares the IT trial loop (B settings in app.js: second disc = "mask" onset, hold = mask time,
  shown SOA measured like D51) and practice (6 trials 40 -> 15 frames, slow replay as feedback). Validated vs
  tools/toj_ref.py (tests/toj.test.mjs); headless 80-trial run with a pixel-reading observer: 80/80 valid, shown SOA =
  planned; sim: SD log JND ~0.3, bias -8 to -16% (JND 3-10 frames), floor below ~2 frames. Not tried on a phone yet.
- D55 2026-12-16 (Barna: "Rename the app to temporal resolution test, as it no longer uses the wagon wheel illusion";
  0.1.48): page title, home-screen name (application-name, apple-mobile-web-app-title), start heading (English name +
  translated name in brackets, now for both tests) and i18n key title in all 5 languages = Temporal Resolution Test.
  "Interrupted wheel" pause text made neutral (item/task). Repository, URL, file names (wwit_...) and CSV unchanged.
- D54 2026-12-16 (Barna: "Move the practice run to a separate button, so that the user can decide whether to practice or
  to start the test at once, without doing the practice before each test run."; 0.1.47): IT instructions screen has
  Start (test at once) and "Practice first" (D53 practice, then Practise again / Start the test). Button hidden for
  the wheel test and with ?itPractice=0. protocol.practice is written only for a run that followed a practice.
- D53 2026-12-16 (Barna: "Can you add either a tutorial task of 5-6 choices that is slow, or a tutorial video showing how
  it looks like during the test, but slowed down?", after the first older testers, one of whom seemed to learn during
  the run; 0.1.46): practice chosen over a video (it lets the person try both answers and get feedback). Start on the IT
  instructions -> itPractice (6) trials, long side balanced and shuffled, figure itPracticeStart 90 -> itPracticeEnd 24
  frames (geometric: 90 69 52 40 31 24), same mask; after each answer "Correct!" or "the LEFT/RIGHT line was longer"
  and the figure shown unmasked for itPracticeFeedbackMs (2500). Then a screen "Practice finished: k of n" with
  "Practise again" / "Start the test". Not trials, not in the estimate; protocol JSON practice = "k/n" per round.
  App hidden during practice -> back to the instructions. ?itPractice=0 = no practice. Headless run en + hu: OK.
- D51 2026-12-15 (Barna: "If frame durations do not match the intended, use the duration actually shown rather than
  dropping the measurement."; 0.1.45): IT trials with a dropped frame stay valid; duration = rAF time from the 2nd
  callback (figure on screen) to the callback after the mask, in whole frames (CSV it_frames_shown, it_shown_ms);
  fit and Psi use it. Invalid now only when incomplete (interrupted/timeout) or the refresh rate is wrong. Before
  0.1.45 all 320 S22 trials were frame-exact (0 invalid). Wheel test unchanged.
- D50 2026-12-15 (Barna chose on a card "Yes, default 25 mm"; 0.1.44): itShortMm default 25 (long 30). Evidence:
  Barna's runs with 20 mm were at the floor (0.1.35 0.7, 0.1.36 0.8, 0.1.42 0.64 frames; 56/62 correct at 1 frame),
  with 25 mm IT 2.0 frames [1.2-3.2] (20:57). ?itShortMm=20 = old look.
- D52 2026-12-15 (Barna: "In portrait format, the language selector texts ar overlapping. It is enough to show the flags
  only"; 0.1.43): popup flags without names (names kept as aria-label/title); one row of up to 120 px buttons in
  landscape, 3 + 2 in portrait. Headless check 390x844, 360x780, 320x568, 844x390, 667x375: no overlap, none off screen.
- D51 2026-12-15 (Barna: "Change the text on the main screen from inspection time test to temporal resolution test,
  and in non-english versions, show the english name and in brackets show the translated name with smaller letters.
  Change the language selector to a single flag-button, that leads to a language selector popup"; 0.1.42): itTitle
  en "Temporal Resolution Test" (sv tidsupplösning, nb tidsoppløsning, da tidsopløsning, hu Időbeli felbontás);
  start title = English + (translated) at 0.7em (app.js startTitle; wheel test ?test=0 title unchanged). Start
  screen: one 104x72 button with the current flag (top right); popup of five 120 px flag buttons with native names,
  tap = switch + close, tap outside = close. Flags in js/flags.js (unique clip-path ids). Headless check 3 sizes OK.
- D50 2026-12-15 (Barna: "Add language choice settings to the first page. Prefer flag-button format rather than text
  choices. Remember the language choice between runs. At first run, default to the phone's language, and use english
  as a fallback"; 0.1.41): inline SVG flags (UK, SE, NO, DK, HU; emoji flags do not show on Windows) in the start
  screen's right column, 72 px tall, chosen one framed blue; tapping switches all texts at once (no reload) and saves
  localStorage wwit.lang. Order (js/i18n.js resolveLang): ?lang= > saved flag > navigator.languages > en. Tapping a
  flag drops ?lang= from the address. Headless check 844x390, 667x375, 780x360: no scrolling, choice survives reload.
- D49 2026-12-15 (Barna: "Keep the confidence interval calculation but hide the values. CI shall be visible using a
  run command option during the development phase only."; 0.1.40): result screen shows the CI line only with ?dev=1
  (both tests); CI still computed and in the CSV. Before a study: decide whether ?dev stays in the code (G5).
- D48 2026-12-15 (Barna: "Use the center point and new shape as default"; 0.1.39, deployed to web-app + main):
  itShape 1 (diverging legs) and itFix 1 (bull's-eye) are the defaults; ?itShape=0&itFix=0 = the 0.1.36 look.
  Barna's 0.1.38 run 20:57 (shape 1, fix 1, itShortMm 25): IT 2.0 frames (34 ms), 95% CrI 1.2-3.2, off the floor.
- D47 2026-12-15 (Barna: "Can the cross in the middle be exchanged to something that makes it easier to look at the
  screen's distance?"; yes to a link option; 0.1.38, deployed to web-app + main): ?itFix=1 = 6 mm bull's-eye with
  cross hair (Thaler et al. 2013, doi:10.1016/j.visres.2012.10.012) on screen for the whole trial; default itFix 0.
- D46 2026-12-15 (Barna: "Parallel black lines make it very difficult to focus with both eyes"; said yes to a link
  option; 0.1.37, deployed to web-app + main): ?itShape=1 = diverging legs (open Lambda), each leg turned outwards by
  itTiltDeg (12); masks follow the legs. Default itShape 0 (standard parallel Pi) unchanged.
- D45 2026-12-15 (deployed to web-app + main 15:15 UTC, Barna chose on a card "Deploy 0.1.36 now") (Barna after his first IT run, S22 14:00: "The masks were ok, nothing revealed the length of the
  lines. It was difficult. The lines were quite narrow, difficult to see."; result was at the floor, 22/24 correct at
  1 frame): 0.1.36 lines 3 mm (itLineMm, was 1.5), short leg configurable (itShortMm, default 20; closer to 30 =
  harder at full contrast), mask stroke now always covers the leg (0.1.35 left 0.1 mm at the zig-zag peaks).
- D44 2026-12-15 (Barna): visual temporal order judgement is the second alternative, to explore after IT
  (docs/it_design.md, last section). Not built.
- D43 2026-12-15 (Barna: "Implement the masked IT approach for now"; 0.1.35; deployed as the DEFAULT test after Barna's card choice 13:33 UTC, ?test=0 = wheel):
  ?test=1 = masked inspection time (js/it.js): Pi figure for N frames, zig-zag mask 500 ms, untimed left/right answer;
  4 warm-up + 76 trials (every 8th easy), Psi-marginal placement 1-30 frames, result = posterior median IT in frames
  and ms with 95% credible interval (lapse 0-0.06 marginalised). Validated vs tools/it_ref.py; sim and design in
  docs/it_design.md. CSV columns test, it_frames, it_shown_ms, long_side, it_est/lo/hi_frames and _ms, etc.
- D42 2026-12-15 (Barna, card): elderly patients need good contrast and 5-10 s per wheel, so low contrast (D40 setting
  stays, default 1) and brief wheels (0.1.33, branch only, NOT live) are out. Barna chose: pilot 0.1.32 (grating, full
  contrast) on older testers first; if they fall below 9 deg/frame the healthy ceiling may not matter for grading
  patients. Not chosen for now: 8 s continuous-WWI mode (hold the seen arrow, share of time reversed, 5-15 Hz).
  Healthy (Barna) grating runs 11:18 / 11:29 / 11:35: ceiling, and sticky bistable streaks at contrast 1 (journal).
- D41 2026-12-15 (0.1.33; contrast 0.15 was "barely visible" for Barna yet still at ceiling, so lower contrast is not
  practical): cfg.stimMs (default 0 = unchanged) = brief presentation: the wheel turns stimMs ms, then only the
  fixation stays and the answer is taken until the timeout. Aim: make direction harder for healthy observers and stop
  the sticky bistable percept seen at 11:29 (needs seconds to build). Try ?stimMs=300.
- D40 2026-12-15 (deployed to web-app + main 11:28 UTC, Barna chose "Deploy now") (Barna: "both" = leak-check wheel at exactly 9 deg/frame + lower grating contrast; 0.1.32): after the
  high wheels, cfg.probe (6) wheels at EXACTLY half the period per frame (Session.addProbe, phase 'probe'), drawn
  frame-locked (angle = start + dir x half-period x round(elapsed / frame)), so both directions show identical frames:
  probe_match_share (CSV) must be ~0.5, more = the direction leaks another way. Not in the fit or the Psi posterior.
  cfg.contrast (default 1; ?contrast=0.1 etc.) = grating Michelson contrast in luminance, with a 4x4 ordered dither so
  low contrast keeps a clean sinusoid (render check at 0.1: harmonics 40/60 < 0.6% of the fundamental). npm test 54/54.
- D39 2026-12-15 (Barna: "Add an alternative test image ... Use the new image as default ... recalculate rotation
  speeds based on the new spoke distribution"; 0.1.31): stimulus 1 = sinusoidal radial grating, 20 cycles (counted in
  Barna's image by FFT: period 18.0 deg, SD 0.2), drawn procedurally (js/wheel.js GratingWheel), NOT the JPEG: its text,
  degree labels and 2-deg tick ring would rotate too (ticks alias at 1 deg/frame) and its spokes are uneven. Luminance
  sinusoid (sRGB-encoded) so no 2nd harmonic; raster built once per scale and rotated; static black centre, white circle,
  red fixation dot (also shown alone during fixation), thin dark rim. Outer diameter 50 mm, inner 0.235. cfg.stim
  (default 1; ?stim=0 = dot wheel); cfg.dots = periods per turn from STIMULI (20) -> ceiling 9 deg/frame (90 rpm at
  60 Hz). Every speed default scaled by period/30 = 0.6 (slope grid by 1/0.6), URL values unscaled (config.js
  SPEED_KEYS). Sim (tools/sim_protocol.mjs SIM_STIM, 100 reps, psi-marg): same wheel counts and coverage as the dot
  wheel, errors x0.6. Instruction text instr1g in 5 languages. CSV protocol JSON stimulus = grating20.
- D38 2026-12-14 (Barna: "Add multi-language covering, including english, swedish, norwegian, danish, hungarian.
  Choose the language based on the phone settings."; 0.1.30): js/i18n.js holds EVERY user-visible string (en, sv, nb,
  da, hu; Hungarian formal Ön form). Language = first supported entry of navigator.languages (no/nn -> nb), else en;
  ?lang=xx overrides. Static HTML texts via data-i18n / data-i18n-html / data-i18n-placeholder / data-i18n-aria,
  dynamic texts via t(key, params); numbers on screen via num() (decimal comma in sv/nb/da/hu); CSV unchanged
  (English, dot decimals). Language recorded in the CSV protocol JSON as lang. New UI text MUST get a key in all five
  languages (tests/i18n.test.mjs checks keys and placeholders). Fit checked headless at 667x375 and 780x360 in all
  languages: no screen scrolls. Samsung menu names in sv/nb/da/hu (rateTooHigh) are best guesses, not verified on a phone.
- D37 2026-12-14 (Barna: "Do not add a practice wheel. Identify when arrows are used in the opposite way and correct
  for it automatically"; 0.1.29, branch arrow-flip on top of 0.1.27): slow check (4 wheels 0.5-1 deg/frame) after a
  first ramp interval with <= 50% matched; <= 25% matched there -> all answers read reversed, ramp restarted; CSV
  response_flipped. Sim docs/sim_0.1.29.md: swapped caught 97-100% (v50 >= 4), no false flips for v50 >= 1.5.
  Deployed to web-app + main 2026-12-15 05:50 UTC (Barna chose "Deploy 0.1.29" on a card). 0.1.28 (calibrated CI, D36) is NOT in this branch: Barna kept 0.1.27's CI.
  The i18n thread takes 0.1.30.
- D35 2026-12-14 (Barna: "Do the bayesian placement"; 0.1.27, deployed after Barna's card choice "Deploy 0.1.27 now"): after the ramp's tipping interval,
  psiWheels 30 wheels (= dense A + B) each at the step with the smallest expected entropy of the v50 posterior
  (Psi-marginal, Prins 2013; psiTarget 1; joint Psi = 0) on a grid (v50 0.5-16 step 0.1, slope 0.3-30 log x16, lapse
  0.04, candidates 0.5, 0.6, ... < 15 deg/frame); posterior starts flat and takes every valid wheel incl. the ramp
  (no resume rule needed). Directions balanced in pairs. Ramp, 15 deg/frame ceiling, 6 high wheels, Firth + profile CI,
  60 Hz unchanged. ?bayes=0 = old protocol. Sim (docs/sim_0.1.27.md): CI 10-15% narrower for slope 3, 31-42% for
  slope 8, fewer open CIs; coverage 90-94% in some cells. js/psi.js validated vs tools/psi_ref.py (tests/psi.test.mjs).
- D34 2026-12-14 (Barna chose on a card "Run the whole test at 60 Hz", after hz_hold tests: video/CSS/WebGL/finger/
  scroll do not hold 120 Hz on the S22, fullscreen only ~3 s; "2-3 seconds is way too short for an elderly test
  subject"; 0.1.26): targetHz 60, minHz 55, maxHz 65, maxGapMs 25. Screens above 65 Hz are refused with the hint
  "Samsung: Motion smoothness > Standard". Supersedes D19. dropStop guard kept. 120 Hz still possible by URL override
  (study question B1). Barna to do ~3 S22 runs at 60 Hz to compare v50_dpf with the 120 Hz runs (11.2-12.0).
- D33 2026-12-14 (Barna's S22 run 10:14, 0.1.24, wwit-data runs/BARNA/5PABFPWX: wheels he watched > 2 s changed look):
  the S22 falls from 120 to 60 Hz about 1.9-2.0 s after wheel onset (~3 s after the last touch: response, 500 ms ITI,
  500 ms fixation), although rAF keeps drawing. Time-based drawing then doubles the step per frame (9 -> 18 deg, past
  the 15 deg ceiling). All 8 such wheels were already invalid (dropped_frames). 0.1.25: cfg.dropStop (3) missed
  frames in a row end the wheel, response/reason 'refresh_drop', re-queued like other invalid wheels; replay on the
  run: stops at 2.0-2.15 s, no valid wheel lost. Resolved by D34 (60 Hz). Test page tools/hz_hold.html.
- D32 2026-12-14 (Barna: yes to hiding the download buttons behind a long-press/admin setting; "hide the Share button
  as well, or change to a not so dominant share-icon"; 0.1.24): row #fallback (Trials CSV, Frame log, small share
  icon that shares both files) hidden; 1 s press on #res-main toggles it, ?admin=1 shows it; always shown if
  UPLOAD.url is ''.
- D31 2026-12-14 (Barna: users type any name, so IDs may repeat across phones but not on one phone; each person may
  run and upload many times; 0.1.21): random 8-char PHONE ID per phone (localStorage 'wwit.deviceId', alphabet
  without I O 0 1), shown on the start screen. CSV column device_id (trials + frames). File names
  wwit_<ID>_<phone>_<startedAt ms>_trials|frames.csv (downloads too); upload path runs/<ID>/<phone>/. Runs saved
  before 0.1.21 get the current phone's ID. Cleared site data -> new phone ID. Worker PATH_RE requires the phone folder.
- D29 2026-12-14 (Barna: "phone remembers the user from run to run, with the option to change", 0.1.19): last ID in
  localStorage 'wwit.lastUser' (saved on Continue). Start screen shows it with "Change participant" (then the ID input
  and QR scan); a QR scan also switches to the input. Result screen button "New participant" -> "Back to start".
- D28 2026-12-14 (Barna: text backgrounds too dark, elderly readers, 0.1.19): all screens white (#fff, was grey #808080)
  like the stimulus; secondary buttons light with a 2 px grey border; result plot has a thin border.
- D30 2026-12-14 (Barna: "I prefer having the files in Github. Clicking on a button in the app to start upload (and
  to consent ...) is an acceptable alternative"; 0.1.20): result screen button "Upload to GitHub" (press = consent),
  js/upload.js -> Cloudflare Worker tools/upload-worker/worker.js (holds a fine-grained token, commits
  runs/<ID>/<base>_trials.csv + _frames.csv to a data repo, never overwrites, 422 = already there). Upload state per
  run in the history entry (s.upload); pending runs retried 3 s after app start and on 'online'. Button hidden
  while UPLOAD.url in js/config.js is ''. Setup for Barna: tools/upload-worker/SETUP.md. Options considered:
  docs/auto_upload_options.md. Worker deployed by Barna, URL set in 0.1.22. CONFIRMED 2026-12-14: first real upload (S22, old 0.1.15 run) landed in wwit-data runs/B/5PABFPWX/.
- D27 2026-12-14 (Barna chose on a card "Add 6 high wheels", 0.1.18): after dense B, `high` (6) wheels uniform in
  [v50 + highAbove (1), ceiling), v50 from a fit of all non-high valid wheels clamped to window B (no fit -> window B
  top); window at least highMinWidth (1) wide below the ceiling. High wheels are NOT in the v50 fit (fitData);
  CSV high_n, high_match_share (~0 = reversal, ~0.5 = guessing). level_phase 'high'.
- D26 2026-12-14 (Barna: "Use degrees per frame as the primary measure. Set an absolute ceiling for the speed increase
  to the theoretical maximum within each run, based on actual settings and refresh rate."; 0.1.17): protocol values,
  fit (b1_per_dpf, v50_dpf, CI), result screen and plot in deg/frame; rpm secondary (CSV speed_rpm, v50_rpm,
  v50_lo/hi_rpm = dpf x run Hz / 6; result screen line "= x rpm at y Hz"). Each wheel stores dpf; deg/s = dpf x
  state.calib.hz, re-set by Session.setHz at every start/resume after the refresh check. Ceiling = half dot spacing
  (180/dots = 15 deg/frame), steps drawn strictly below. ruleHz removed. Old history entries (units rpm) still render.
- D25 2026-12-14 (Barna's request; rules posted in thread, 0.1.17): interval protocol, js/trials.js IntervalSession,
  replaces buildSchedule levels + adaptive max/min/refine (D20/D22/D23 superseded). Ramp: 1 deg/frame intervals from
  2 deg/frame (= 20 rpm from 40 rpm at 120 Hz), 2 wheels each (directions balanced, step uniform in the interval).
  All match -> next; none -> tip; else 2 confirm wheels, >= 3/4 -> next, else tip. Ceiling reached -> top is tip.
  Dense A: 15 wheels uniform in [tip lo - 1, tip hi + 1]; if >= 80% of them match the tip was a lapse -> resume ramp
  above it (max 3). Dense B: interim Firth v50 (no CI) clamped to window A, 15 wheels uniform in v50 +- 0.75.
  Fit uses all valid wheels. CSV level_phase ramp|denseA|denseB, interval_lo/hi_dpf. Progress counter shows only the
  wheel number. Sim (docs/sim_0.1.17.md): bias < 0.5 rpm for v50 80-230, coverage 94-98%, 37-58 wheels vs 60-94;
  SD equal or smaller than 0.1.16 everywhere. buildSchedule/base Session kept for fixed schedules (tests).
- Superseded (see docs/journal.md): D1/D2 (-> D19), D6 (-> D10), D7/D13/D14/D17/D21 ranges and D20/D22/D23 adaptive levels (-> D25/D26).
- D24 2026-12-14 (Barna chose on a card, 0.1.16): app CI for v50 = profile penalized-likelihood (chi2(1) 3.84; slope
  profiled out; open side -> NaN, shown "open"). Wald kept in CSV v50_lo_wald_rpm/v50_hi_wald_rpm. Validated against
  tools/firth_ref.py profile_ci (scipy) on 13 fixtures incl. the four S22 05-xx runs (rel 1e-5). ~0.2 s per fit.
- D3 2026-12-14 (Barna's image variante-s.png, 250 px): vector redraw in js/wheel.js RINGS: 10 rings x 12 black dots
  on white, 30 deg apart within a ring, successive rings offset 15 deg (spiral look), radii/dot sizes measured from the
  image (scipy.ndimage). Mean abs pixel difference vs image 3.3/255. Outer dot edge diameter = 50 mm. No fixation dot
  during the stimulus; black cross only in the 500 ms before it. tools/render_stimulus.html renders it at image size.
- D4 2026-12-14: NO user screen-size calibration (Barna rejected it). Scale from device: iPhone table by CSS size+dpr
  (js/screensize.js), Android model via UA Client Hints + ANDROID_PPI table, fallback 160 CSS px/in (+-15%).
- D5 2026-12-14: timeouts / dropped frames / interruptions re-queued at end (design 5.3 recommendation).
- D8 2026-12-14: Galaxy S22 (SM-S901*) in ANDROID_PPI: 425 ppi, 1080 px short side (GSMArena spec).
- D9 2026-12-14 (Barna): landscape only during trials, big bent-arrow buttons filling the strips beside the wheel
  (SVG in js/app.js bentArrowSvg). Portrait shows "turn the phone sideways" before the next trial; Android also
  locks landscape in fullscreen. Rotation/resize mid-trial -> response "interrupted", trial re-queued.
- D10 2026-12-14 (Barna: "swap the direction arrows; radius = distance from image centre"): LEFT button = CLOCKWISE,
  RIGHT = COUNTER-CLOCKWISE. Each arrow is an arc concentric with the wheel, through the middle of its side strip,
  both pointing up (the way that side of the wheel moves). js/app.js drawArrows/arcArrowPath.
- D11 2026-12-14 (Barna: robust for elderly patients): solid black thick arcs hugging the wheel, big heads; tap
  target = whole left/right half of the screen except the wheel disc; first tap per trial only, then both arrows
  grey until the next wheel (double taps cannot answer the next trial); chosen arrow turns blue + 40 ms vibration.
- D19 2026-12-14 (Barna chose on a card: "Fixed 120 Hz updates"): test runs only at 115-125 Hz; 60 Hz phones are
  refused at the display check (Samsung hint: Motion smoothness). Missed 120 Hz frame (> 12.5 ms) -> trial invalid.
  Supersedes D1/D2 thresholds. iPhone Safari caps rAF at 60 Hz by default -> iPhones likely refused.
- D18 (rpm shown) superseded by D26 (deg/frame primary, rpm secondary).
- D16 (counter "n / total") superseded by D25: counter shows the wheel number only.
- D15 2026-12-14: progress counter now visible only in the 500 ms blank after each response (hidden from fixation
  onset), and the arrows turn active at fixation onset; taps before the wheel appears are still ignored.
- D12 2026-12-14 (Barna): every screen fits landscape without scrolling (two-column grid); result screen shows only
  plot + v50 + 95% CI (+ export buttons); b0/b1/SEs/warnings only in the CSV. Wheel canvas re-sizes its backing
  store every frame if its on-screen size changed (fixed oval check image after rotation).

## Definitions
- match: response direction equals physical direction (1/0). v50: step (deg/frame) where P(match)=0.5.
- dpf: degrees per frame = deg/s / measured refresh rate (primary speed measure since 0.1.17).
- gaps_over_25ms: frame intervals > 25 ms during a stimulus (missed 60 Hz frame).
- max_gap_frame: frame number (1-based) that ends the longest interval; 2 = first interval after wheel onset.

## Do not retry
- Credit-card size calibration: rejected by Barna.

## Open questions for Barna
- Further study phone models after the S22 (add to ANDROID_PPI).


## Files
- js/it.js inspection time (model, posterior, session, figure); tools/it_ref.py reference; docs/it_design.md.
- docs/study_questions.md: living list of questions a validation study must answer (Barna's S22 runs = development only).
- js/i18n.js: all on-screen texts in 5 languages (D38).
- index.html, css/app.css, js/app.js: UI flow. js/wheel.js stimulus. js/screensize.js physical scale.
- js/psi.js Psi posterior/placement (0.1.27), tools/psi_ref.py its reference; js/trials.js BayesSession (0.1.27), IntervalSession (protocol) + base Session, tools/sim_protocol.mjs (simulation), js/framestats.js, js/firth.js, js/csv.js, js/qrpayload.js, js/config.js.
- tests/*.test.mjs, tests/fixtures/firth_cases.json; tools/firth_ref.py (reference: Firth 1993 penalized likelihood),
  tools/firth_check.do (optional Stata check). vendor/jsQR.js (Apache-2.0) for iPhone QR.
