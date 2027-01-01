# Measurement change log (newest first)

"Meas." = can the change move a result? Results across a "yes" line are not pooled without a bridging check.
Full reasons: docs/handoff.md decisions (D numbers).

| Version | Date | D | Change | Meas. |
| --- | --- | --- | --- | --- |
| 0.1.87 | 2027-01-01 | D98 | the note that wrong answers are expected (D88) ends with the request to do one's best with every answer | possible (instruction: may change effort; trials, timing and scoring unchanged) |
| 0.1.86 | 2027-01-01 | D97 | app hidden during a run (phone call, other app, screen lock) = the run starts again from the beginning (was: went on with the remaining trials); `restartedAfter` in the protocol JSON | only for interrupted runs (no distraction inside a run, but more trials seen before it); uninterrupted runs unchanged |
| 0.1.85 | 2027-01-01 | D96 | IT mask `itMask` 5: same random line pieces, only patterns equally black on the left and right, shuffled per run, half mirrored; new columns it_mask_seed, it_mask_mirror | yes: single answers are no longer pulled to a denser leg end. Expected change of IT about 2% or less (simulation), not yet measured. Not pooled with 0.1.65-0.1.84 without a bridging check |
| 0.1.84 | 2027-01-01 | D95 | the answer button chosen last is no longer blue during the 1 s after a break (or when the test starts again after a pause) | no expected difference (trials, timing and scoring unchanged; a possible pull towards the last side in the first trial after each of the 2 breaks is removed). Also: the pause screen appears again when the app is hidden during a trial or the refresh rate is wrong (since 0.1.30 the test froze there and the run was lost) |
| 0.1.83 | 2027-01-01 | D94 | frame duration of the display check = mean of the ordinary intervals (was the median of rounded browser times, always 17 ms on iPhone, 16.7 ms on the S22); used for `calib_hz`, frames shown and all ms values | yes, small: ms on iPhone 2.0% lower (earlier values x 0.980), S22 0.2% higher (x 1.002); IT in frames unchanged (31 pilot iPhone runs refitted: 30 under 0.01%, one 0.44%). Earlier runs may be pooled in frames; convert ms first |
| 0.1.81 | 2026-12-31 | D90 | icon for the home-screen shortcut and the browser tab | no (page header only; no screen, trial or timing code changed) |
| 0.1.80 | 2026-12-31 | D89 | result plot: P(correct) axis starts at 0.5 and goes lower only to include a lower point; points under 0.4 are now drawn at their true value (were drawn at 0.4) | no (picture only; score and CSV unchanged) |
| 0.1.79 | 2026-12-31 | D88 | instructions (IT and TOJ): note that the app deliberately tests the limits of the human eye and brain and that wrong answers are expected | possible (instruction: may change effort or guessing; trials, timing and scoring unchanged) |
| 0.1.78 | 2026-12-31 | D87 | result plot is higher in portrait (was a low strip); its P(correct) axis starts at 0.4 (was 0) | no (picture only; plotted values unchanged) |
| 0.1.77 | 2026-12-31 | D86 | display check ring and result plot are drawn again when the phone is turned (were stretched) | no (picture only; the check measures as before) |
| 0.1.76 | 2026-12-31 | D85 | start screen: participant and change button in one field; start, thank-you and result screens fit in portrait | no (no test screen changed) |
| 0.1.75 | 2026-12-31 | D84 | still picture (bird in flight) on the start screen | no (start screen only) |
| 0.1.74 | 2026-12-31 | D83 | new look of the start, display-check, thank-you and result screens; the check shows a ring that fills once instead of the turning wheel | no (trials, timing, scoring and limits unchanged; the check still measures for 3 s with a full canvas redraw per frame) |
| 0.1.73 | 2026-12-31 | D82 | live: figure and mask drawn in memory first; pulse and equal lines off by default (options) | no expected difference vs 0.1.71 (same trials and pixels; check run on one phone found no difference) |
| 0.1.72 | 2026-12-30 | D81 | (preview) figure and mask drawn in memory during the fixation and copied when due; pixels, order and frame counts unchanged | possible (only if direct drawing made a phone skip figures; check run planned) |
| 0.1.71 | 2026-12-30 | D80 | spaces inside a participant ID become underscores (typed and QR); 0.1.68-0.1.70 are previews on branches | no (ID text only) |
| 0.1.70 | 2026-12-30 | D79 | (preview) gentler pulse: 6 -> 7 mm, 900-400 ms before the figure; `itPulseMm`, `itPulseGapMs`; fixation timing in the CSV | no with the default; yes with `itPulse` 1 or 2 (not pooled with 0.1.69 pulse runs) |
| 0.1.69 | 2026-12-30 | D78 | (preview) option `itPulse`: fixation mark pulses 500-100 ms before the figure; default off | no with the default; yes with `itPulse` 1 or 2 (do not pool with steady-mark runs) |
| 0.1.68 | 2026-12-30 | D77 | (preview) 12 unscored equal-line trials per IT run (6 both long, 6 both short) | possible (run 92 instead of 80 trials, trials without an answer; estimate and placement unchanged) |
| 0.1.67 | 2026-12-29 | D74, D75 | first live version with D69-D72: 0.1.64 + 0.1.65 + 0.1.66 in one build; nothing new | yes (stimulus D72, pacing D69/D71, vs live 0.1.66) |
| 0.1.66 | 2026-12-26 | D73 | OS version and full browser version recorded in the CSV | no (recording only) |
| 0.1.65 | 2026-12-25 | D72 | IT mask: random line pieces of the figure's line width (pattern mask; was solid rectangle) | yes (stimulus) |
| 0.1.64 | 2026-12-25 | D71 | (preview) progress bar on screen during the whole trial (static while figure and mask are shown) | possible (extra static element) |
| 0.1.63 | 2026-12-25 | D70 | (preview) repeat schedule of 0.1.62 removed; breaks, progress bar and thank-you screen kept | no (vs 0.1.62) |
| 0.1.62 | 2026-12-24 | D69 | (preview) 2 self-paced breaks per run; progress bar instead of the trial number; thank-you screen; schedule of 3 runs on 3 days | possible (fatigue, attention) |
| 0.1.61 | 2026-12-22 | D68 | IT mask: one solid black rectangle over the whole figure (was check patch) | yes (stimulus) |
| 0.1.60 | 2026-12-22 | D67 | (preview only, rejected) check patch + solid strips over both legs: short leg appeared to grow | yes (stimulus) |
| 0.1.59 | 2026-12-21 | D66 | IT backward mask: random check patch over the whole figure (was two lightning bars) | yes (stimulus) |
| 0.1.58 | 2026-12-21 | D65 | IT long side balanced at every duration (left/right pair per frame count; was over the run) | yes (trial order) |
| 0.1.57 | 2026-12-18 | D64 | Build hash, URL overrides and run QC (verdict + flags) in CSV; research-use label; QC fail notice | no (adds checks) |
| 0.1.55 | 2026-12-18 | D62 | Hand demo before practice; round-start captions | possible (instruction) |
| 0.1.54 | 2026-12-18 | D61 | IT easy trials 13 -> 6 (warm-up 2, every 16th), total 80 | yes |
| 0.1.53 | 2026-12-18 | D60 | TOJ back to 80 trials | yes |
| 0.1.52 | 2026-12-17 | D59 | TOJ one-parameter curve on abs. SOA | yes |
| 0.1.51 | 2026-12-17 | D58 | TOJ primary = abs. delay threshold | yes |
| 0.1.47 | 2026-12-16 | D54 | Practice only on its own button | possible |
| 0.1.46 | 2026-12-16 | D53 | Optional IT practice (6 slow trials) | possible |
| 0.1.45 | 2026-12-15 | D51 | IT trials with dropped frames scored at shown duration | yes |
| 0.1.44 | 2026-12-15 | D50 | IT short leg 25 mm (was 20) | yes |
| 0.1.39 | 2026-12-15 | D48 | IT diverging legs + bull's-eye fixation default | yes |
| 0.1.35 | 2026-12-15 | D43 | IT becomes the default test | yes |
Older versions (wagon wheel): docs/handoff.md.
