# Requirements (REQ) and their tests

Started 2026-12-18 (D64) from the existing behaviour; extend with every new feature (rule 3 in README.md).

| REQ | Requirement | Test(s) |
| --- | --- | --- |
| REQ-T1 | Each trial records frame timestamps; dropped frames and 60 Hz gaps are counted | core: frame stats; frameStats maxGapFrame |
| REQ-T2 | Brief-target trials are scored at the duration actually shown | it: "a trial with a dropped frame counts at the duration actually shown" |
| REQ-T4 | The frame duration is measured without bias from rounded browser times and ignores missed frames; every duration up to 60 frames is counted right with whole-millisecond times | core: "framePeriod", "framesShown" |
| REQ-T3 | Runs with < 90% frame-exact trials or median refresh outside 55-65 Hz are marked invalid | qc: frame timing; incomplete/refresh |
| REQ-Q1 | Every run gets a QC verdict and flag codes from fixed limits (qc_limits.md) | qc: all tests |
| REQ-Q2 | Interrupted / timed-out trials are repeated and not counted | it: invalid trials shown again; toj: invalid shown again |
| REQ-P1 | Progress bar and breaks never depend on right or wrong answers; the bar never goes back; it is visible during the whole test and changes only between trials | pacing: "bar and breaks are neutral", "bar never goes back"; headless check (visibility) |
| REQ-P2 | Breaks are self-paced, come once each, and their length is recorded; app hidden in a break: see REQ-P4 | pacing: "breaks come once each", "break length goes into the CSV"; headless check |
| REQ-P3 | After a break or a pause neither answer side is highlighted before the next trial | pacing: "highlight of the last answer is cleared"; headless check |
| REQ-P4 | App hidden in a trial, the blank after it or a break = pause screen, new display check, and a new run from the beginning that records the given-up starts; wrong refresh rate in a trial = pause screen, new display check, and the run goes on (0.1.86, D97) | pacing: "the pause screen can show its text", "the run starts again"; headless check (app hidden in a trial and in a break) |
| REQ-V1 | Every CSV row carries app_version, build_hash, url_overrides, protocol JSON | qc: CSV carries build hash; core: CSV columns |
| REQ-V2 | build_hash matches the shipped files | build: fingerprint up to date |
| REQ-V3 | CSV rows carry the real OS and browser version where the browser gives them; a run never depends on it | screen: "OS and browser version"; qc: CSV columns |
| REQ-B1 | IT: at every planned duration the long side differs between left and right by at most one trial; run total within +-2 | it: "long side balanced at every duration" |
| REQ-E1 | IT equal-line trials: 6 of each kind spread over the run, marked in the CSV, without effect on placement, estimate or QC; `itEqual` 0 = no such trials | it: "equal-line trials" |
| REQ-E2 | IT fixation pulse (`itPulse`, default 0): symmetric, ends `itPulseGapMs` (400 ms) before the figure, same fixation time with and without it, stays between the legs, recorded in the CSV (`it_pulse`); no other setting changes. `itPulse` 2: half of the scored trials, balanced for side | it: "fixation pulse", "mixed fixation pulse" |
| REQ-S5 | IT figure and mask prepared in memory (`itPredraw` 1) give the same trials and the same pixels as direct drawing; recorded per trial | it: "drawing in memory first"; browser pixel comparison 0.1.72 |
| REQ-S4 | IT line-piece mask (default): 45-65% black over the patch, reproducible per run, new per figure, identical for both answers | it: "line-piece mask" |
| REQ-S3 | IT solid square mask (`itMask` 3; default 0.1.61-0.1.66): one black rectangle covering the whole figure, no checks, identical for both answers | it: "solid square mask", "noise mask" (coverage) |
| REQ-S1 | IT mask covers both lines and the bar at every shape, does not depend on the long side, is reproducible per run | it: "noise mask" |
| REQ-M1 | IT placement and estimate equal the Python reference | it: match tools/it_ref.py |
| REQ-M2 | TOJ placement and estimate equal the Python reference | toj: match tools/toj_ref.py |
| REQ-M3 | Psi posterior equals the Python reference | psi: match tools/psi_ref.py |
| REQ-M4 | Firth fit and profile CI equal the reference | firth tests (tools/firth_ref.py) |
| REQ-S1 | Stimulus size from device tables, no user calibration | screen: S22 lookup; iPhone keys |
| REQ-L1 | All texts in en/sv/nb/da/hu with the same placeholders | i18n tests |
| REQ-L2 | "For research use only. Not for diagnosis." on start and result screens | headless check (manual) |
| REQ-L3 | The look of the start, display-check, thank-you and result screens does not reach the instructions, practice, break, pause or test screens; all languages fit without scrolling from 568x320 (landscape); the start screen also in portrait from 320x480, the check, thank-you and result screens from 375x553 | checkring: "the new look is limited"; headless check of all languages (manual) |
| REQ-L4 | The IT and TOJ instructions say, in every language, that wrong answers are expected and that testers should still do their best, and keep the request to guess when unsure; the wagon wheel does not show the note; the page fits without scrolling in portrait and landscape | i18n: "wrong answers are expected"; headless check (fit) |
| REQ-L5 | The page names a home-screen icon for iPhone (180 px) and Android (192, 512 px), opaque and square, and has no web app manifest, so the icon does not change how the app opens | icon tests |
| REQ-D2 | Participant ID: spaces at the ends dropped, spaces inside become one underscore, other disallowed characters refused, max. 64 characters | core: "spaces in an ID", "QR payloads" |
| REQ-D1 | Uploads go only to named targets, never overwrite | upload: worker tests |
| REQ-IT-MASKBAL | The mask does not favour a side: in every IT mask the left and right leg ends, legs and halves are about equally black, the pattern order is new per run, independent of the longer side, and logged (0.1.85, D96) | it.test.mjs "IT balanced line mask"; tools/mask_balance_ref.py |
