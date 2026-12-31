# Temporal Resolution Test: questions a study must answer (living journal)

Started 2026-12-14 for the wagon wheel test; rewritten 2026-12-31 for the current test, masked inspection time (IT), app 0.1.81.
The old text is kept in [study_questions_wheel.md](study_questions_wheel.md).

**Purpose.** List what studies must show before the app's measurements can be called valid and reproducible.

**What counts as evidence.** All runs so far are DEVELOPMENT runs: few people, including the developer, and a test that changed
between runs. They motivate questions here; they answer none of the study questions.

**How to use.** Question numbers are fixed, because other documents refer to them: a new question gets the next free number in its
group, a dropped one keeps its number. Change the status in place and add a dated line under the question
(`- 2027-01-10: ...`). Status: open | designed | running | answered | decided (by Barna, without study data) | dropped.
This repository is public: no tester names and no single person's results here. Those go to the private repository `wwit-data`.
Cite only papers that were checked (list at the end).

## The current test in short
- **Task:** a figure with one long (30 mm) and one short (25 mm) line is shown for 1-30 display frames at 60 Hz (1 frame = 16.7 ms), then
  covered by a mask of random line pieces. The person taps the side of the longer line, without time pressure.
- **Result:** IT = the display time at which 75% of the answers are right, in frames and ms. A longer IT means slower intake of
  visual information.
- **Run:** 80 trials, about 5 minutes, two short breaks. Durations are chosen by the Psi-marginal method (Prins 2013).
- **Second test:** visual temporal order judgement (TOJ), `?test=2`; see G7.
- Details: [design.md](design.md). Current version and decisions (D numbers): [handoff.md](handoff.md).

## The original wagon wheel test: abandoned, may be taken up again (D92)
- **Decision (Barna, 2026-12-31).** The original wagon wheel test was abandoned because it was possible to hit the technical limits of
  current phone technology with its 60 Hz refresh rate. It may be taken into consideration again if technology and hardware
  standards improve.
- **What was seen.** A 60 Hz screen can show at most 30 changes back and forth per second (30 Hz), which is below what healthy eyes
  can follow (about 35-45 Hz). Healthy testers therefore reached the limit of the screen instead of their own. 120 Hz was tried,
  but the one phone tested (Galaxy S22) kept it in the browser for only about 3 seconds after a touch.
- **What to check before taking it up again** (Claude's suggestion, not decided):
  1. common phones hold 120 Hz or more in the browser for a whole wheel (5-10 s) without a touch, shown by the frame log and a
     camera or light sensor;
  2. healthy people then stay clearly below the limit of the screen;
  3. the wheel pattern itself does not set the result: with the dot wheel the turning point (about 12 degrees per frame) came
     from the dot spacing, which a faster screen does not cure;
  4. contrast stays good and each wheel can last 5-10 s, as elderly patients need.
- The wheel still runs with `?test=0`. Data and reasoning: [reversal_vs_guess.md](reversal_vs_guess.md),
  [design.md Section 2](design.md#2-why-inspection-time-the-history-of-the-measure).

## Development observations (O), not study data
O1-O6 belonged to the wheel (archive). For IT:
- O7: the first older testers needed clearly more frames than the younger developer and were well inside the 1-30 frame range, so
  neither end of the scale limited them. Phone types differed too (LCD iPhone vs OLED Samsung), so age is not the only explanation.
- O8: the developer's IT fell with practice, with some masks down to the 1-frame limit of the screen.
- O9: repeated runs of the same person differ by roughly 25% (SD of ln IT about 0.24, few people, practice included). Simulation
  without practice or fatigue gives about 16%.
- O10: the mask matters a lot. A checkered mask made the test about twice as easy on LCD iPhones, a solid black one too easy. Results
  with different masks are not pooled (D75).
- O11: some older testers are more often right when the longer line is on one particular side, in the same direction in most runs.
- O12: check with an easy figure shown for 1 frame on the S22: 35 of 40 right. Most 1-frame figures reach the screen; a minority of
  missing ones is not excluded.
- O13: TOJ results of older testers varied more between repeats than IT.

## Where things stand
**Settled:** what the test is for (D1), research use first (H3), IT instead of the wheel (G6), 80 trials (A3), score not
corrected for a side preference (C3).

**Suggested order for the rest** (Claude's proposal; the order is Barna's choice):
1. Before any study data: B6 (does every frame reach the screen?), B3 (figure size), F1-F2 (can older people do it?), H1-H2 (data
   protection, ethics), G4 (written analysis plan), G5 (frozen version).
2. First study: A1, A2 and C1 together (repeatability and practice, healthy adults, same phone).
3. Then B2, B4, B5 (phone, distance, light) and E1 (normal values by age).
4. Patients: D4, D7, then D8 and D9. Write the expected results down before the data are collected.

---

## A. Repeatability and measurement error

### A1. How reproducible is IT within a day and between days on the same phone? (open; Barna's main goal)
- Motivated by: O8, O9.
- Design: healthy adults (later patients), same phone, fixed time of day; practice round first; 2 runs on day 1 (about 10 min
  apart) and 1 run 1-2 weeks later. Sample size from Walter et al. 1998 (e.g. ICC 0.9 against a lower bound of 0.75).
- Analysis, on ln IT because people differ by a factor: ICC(2,1), absolute agreement, with 95% CI (Koo & Li 2016); standard error
  of measurement (SEM); smallest detectable change as a ratio, exp(1.96 x sqrt(2) x SEM); limits of agreement (Bland & Altman 1986).
  Judge the design with the COSMIN reliability standards (Mokkink et al. 2020).
- Why it matters: if O9 held in a study (SEM 0.24), one person's IT would have to change about 1.9-fold between two single runs
  to be more than noise. With the simulated 0.16 it would be about 1.6-fold.

### A2. Does the 95% interval of one run describe the real run-to-run spread? (open)
- Motivated by: simulated coverage is 95-98% ([it_design.md](it_design.md)), but a real person also practises, tires and lapses. In
  early runs the interval looked wider than the real spread.
- Design: data of A1. Analysis: share of repeat results as far apart as the two intervals predict; interval width against SEM.

### A3. How many trials are needed? (decided: 80)
- 2026-12-31 Barna (D91): stay at 80. In simulation 24 more trials (about 80 s) lower the run-to-run spread only from about 16% to
  14%.
- Still possible later without new runs: cut the A1 runs to their first 40 or 60 trials and compare the repeatability. If the
  shorter run is almost as good, it would be easier for patients.

### A4. Is it better to average several runs? (open; added 2026-12-31)
- Design: data of A1. Analysis: repeatability of one run against the mean of two. If day-to-day variation dominates, runs on
  different days help more than longer runs. More runs also cost more patience from patients.

## B. Phone and display

### B1. Does IT depend on the refresh rate? (dropped for now)
- The app accepts only 55-65 Hz (D34). Reopen if phones hold higher rates reliably; steps finer than 16.7 ms would then also
  measure fast people better (F3).

### B2. Do different phone models give the same IT? (open)
- Motivated by: O7, O10. LCD screens change more slowly than OLED screens, so a short figure may stay visible for longer.
- Design: each person on 2-4 models (OLED and LCD), random order, same session, enough practice first.
- Analysis: mixed model on ln IT with phone as fixed effect and person as random effect; equivalence test with a margin taken from A1.
  If phones differ: one study phone, or normal values per screen type.

### B3. Is the figure the right size on every phone, and does size matter? (open)
- The app knows the size of iPhones from a table. Among Android phones **only the Galaxy S22** is in the table; on any other the
  size is estimated and may be off by about 15% (the run gets the SIZE_ESTIMATED warning).
- Design: (a) ruler check of the 30 mm line on every study phone, and add each Android model to the table before use; (b) the
  same people with the figure at about 85%, 100% and 115%.
- Analysis: (a) error in mm; (b) change of ln IT with size. If size hardly matters, unlisted phones are less of a problem.

### B4. Does viewing distance change IT? (open)
- The app does not control the distance. The two lines differ by only 5 mm, so distance also changes how fine the difference looks.
- Design: same people at 30, 40 and 60 cm (measured), random order; in patients, note the distance they choose.
- Analysis: change of ln IT with distance. If it is large, the study protocol must fix the distance.

### B5. Do screen brightness, room light and display settings change IT? (open)
- Design: same people, 2 brightness levels x 2 room light levels (lux meter), and night-light filter on and off. Analysis: mixed model.
- Missing data: the CSV does not hold brightness or room light. Decide whether staff note them.

### B6. Do all frames really reach the screen, also a figure shown for a single frame? (open; needs a camera or light sensor)
- Motivated by: O12. The app logs when it asks for a picture, not when the screen shows it; browsers and phones differ (Anwyl-Irvine
  et al. 2021; Bridges et al. 2020; Pronk et al. 2020).
- Design: per study phone, slow-motion film (at least 240 pictures per second) or a light sensor, with figures of 1, 2, 3 and 6
  frames; compare with the frame log. Film at least 60 single-frame figures: if none is missing, the true share missing is below
  about 5% (one-sided 95%).
- Analysis: share missing, late or doubled; real duration on LCD and OLED; pass/fail rule per model, fixed beforehand.
- 2026-12-30 Barna: filming is not possible for the next few months. Until then, treat results near 1 frame with care.

### B7. Would a dark display (white on black) give the same IT? (open, low priority)
- Reason to ask: some patients may find a dark screen more comfortable. The app is black on white for readability (D28).
- Design: same people, both versions, random order, on one OLED and one LCD phone. Analysis: equivalence test as in B2.

## C. Learning, fatigue, answering habits

### C1. Does IT change with practice across runs and days? (open)
- Motivated by: O8. Practice could look like improvement (D8) and makes early runs hard to compare.
- Design: 4-5 runs over 2 weeks in people new to the test. Analysis: mixed model ln IT ~ run number; after how many runs is
  it stable? If the first run differs, make one unscored run part of the protocol.

### C2. Does performance drift within a run? (open)
- Analysis on A1 data: errors on easy trials and answer times by third of the run; trial number added to the model; effect of
  the two breaks.

### C3. What should be done about a side preference? (decided; one question open)
- Motivated by: O11.
- Tried in development: a correction from the run's own data did not make repeats agree better; equal-line trials suggested a
  favourite answer side, or a line that only looks longer, rather than unequal seeing (one person, D82); a pulsing centre mark
  showed no sign of help.
- 2026-12-31 Barna (D91): the score stays uncorrected; a preference is only reported as a flag when runs are analysed. The sides
  are balanced at every duration (D65).
- What it can do to the score (simulation): a moderate preference moves IT by only a few percent, a very strong one can raise it
  by about 40%.
- **Open: does a side preference shrink with practice?** Normal repeat runs can show it, no special test is needed. Analysis:
  difference in % right between the two sides against run number, per person, then together in the C1 data.
- Open for the analysis plan (G4): how strong must a preference be for a run to be flagged or left out?

### C4. Do attention and surroundings change IT? (open)
- Design: same people in a quiet room and with a light second task or ordinary ward noise. Analysis: mixed model.

### C5. Does the note "wrong answers are expected" change how hard people try? (open; added 2026-12-31)
- Since 0.1.79 (D88) the instructions say that the test deliberately goes to the limits of eye and brain. This may calm people, or
  make them try less. It was added without a comparison, so runs before and after it may differ. No run with the note has been analysed
  for this yet.
- Design: random halves of new participants with and without the note (this needs a link option, not built). Before/after
  comparison of the same people is weaker, because practice is mixed in.
- Analysis: errors on easy trials, answer times, runs stopped early, IT.
- Also open: check of the translated note by native speakers (Hungarian, Swedish, Norwegian, Danish).

### C6. Do people use a movement cue when the mask appears? (open; moved from G6)
- When the mask covers the figure, the short line may seem to jump or grow, which gives the answer without seeing the lengths.
- Design: ask every tester after the run, with a fixed question. Analysis: IT of those who report a cue against the others.

## D. Validity

### D1. What is the test for? (answered)
- 2026-12-14 Barna: grading the SEVERITY of neural (brain) effects of heart disease. No reference measurement exists or is considered
  reliable. Primarily research; a medical device is a possible later target (H3, H5).
- Consequence: validity must be built from a set of expectations written down BEFORE the data (Mokkink et al. 2010): what IT
  measures (D2), differences between groups (D4), relation to other tests (D7), change over time (D8). COSMIN counts validity as
  supported when at least 75% of the expectations hold.
- Severity is graded, so IT must order patients along a scale. The smallest detectable change (A1) sets the smallest step it can show.

### D2. What does IT measure in this app? (open)
- IT is taken as the speed of taking in visual information, without the speed of the hand. It must not mainly reflect eyesight,
  the screen or the mask.
- Design: IT together with near vision and contrast sensitivity (D6), a processing-speed test with and without a motor part (D7), and
  a figure so easy that only seeing it counts (short line 5 mm, as in O12).
- Analysis: how much of the variation between people is explained by eyesight, by phone and by processing speed.

### D3. Is the percept above the wheel's turning point reversal or guessing? (dropped)
- Wheel only. See the archive.

### D4. Does IT differ between groups that should differ? (open)
- Expectations to write down first (direction and rough size), for example: (a) heart patients have a longer IT than people of the same
  age and sex without heart disease; (b) IT rises with severity, e.g. NYHA class, or with a documented brain event; (c) patients
  with a low cognitive screening score have a longer IT.
- Background: cognitive problems are common in heart failure (Vogels et al. 2007; Connors et al. 2021). IT was longer in elderly people
  with untreated high blood pressure (Kalra et al. 1993) and in mild cognitive impairment (Bonney et al. 2006). No IT study in
  heart failure was found in PubMed (search of 2026-12-16).
- Design: cross-sectional, recruited by group, same phone model, adjusted for age, sex and eyesight.
- Analysis: ratio of IT between groups with CI; trend across ordered groups.
- **Barna's choice before recruiting:** which patient groups.

### D5. Agreement with a reference standard (dropped 2026-12-14)
- No reference standard exists (D1). Reopen if one appears, or for a defined clinical outcome (D9).

### D6. Which other influences must be recorded? (open)
- Candidates: near vision, contrast sensitivity, cataract or lens implant, cognitive status, tremor, depression, tiredness or
  breathlessness at the test, education, handedness, medicines acting on brain or pupil, recent anaesthesia.
- Medicines with anticholinergic effect deserve attention: drugs that block acetylcholine lengthened IT (Thompson et al.
  2000; Erskine et al. 2004).
- Low blood sugar also lengthens IT (McCrimmon et al. 1996), which matters in patients with diabetes.
- Decide: minimum eyesight for taking part.

### D7. Does IT relate to other tests as expected? (open)
- Should relate (write down direction and size first): processing-speed tests (e.g. Digit Symbol, Trail Making), a cognitive screening
  test (MoCA; Nasreddine et al. 2005), and TOJ (G7). Optional: brain MRI markers, markers of cardiac severity.
- Should relate only weakly: vocabulary, near vision within the allowed range. A strong relation to eyesight would mean that the
  test measures the eye rather than the brain.
- Analysis: correlations with CI against the written expectations, also adjusted for age.

### D8. Does IT change when the patient's state changes? (open; needs A1 and C1 first)
- Design: before and after an event or treatment expected to change the brain effects (e.g. a procedure, start of heart failure
  treatment, recovery after decompensation), with a stable comparison group to separate real change from practice and noise.
- Analysis: change against the smallest detectable change; relation to change in the D7 tests and to a rating by clinician or patient.

### D9. Does IT predict anything that matters to patients? (open, later)
- Design: patients with a baseline IT and follow-up for outcomes chosen by Barna (e.g. cognitive decline, delirium, daily function).
  In people aged 74-88, a longer IT predicted poorer everyday function 42 months later (Gregory et al. 2009).
- Analysis: association beyond known predictors. This is the closest substitute for a reference standard.

## E. Normal values

### E1. What are the normal values by age? (open, after A and B)
- Design: healthy adults, 20s to 80s, both sexes, one approved set of phones, frozen version. Separate reference intervals need
  about 120 people per age group (CLSI EP28-A3c); smooth curves over age need fewer per decade.
- Analysis: curves of ln IT over age (quantile regression or GAMLSS), with the influences of D6.
- Do not assume an age effect: some studies found one (Phillips et al. 1999), another did not (Ebaid et al. 2017).

### E2. Do normal values carry over between phones? (open, depends on B2)
- If phones differ by more than the margin of B2: normal values per screen type or model.

## F. Use by elderly patients

### F1. Can patients complete the test? (open)
- Design: pilot with about 30 elderly heart patients, supervised, incl. inpatients. Record: completed or not, duration, repeated
  trials, failed quality checks, help needed, use of breaks and practice, comments, System Usability Scale (Brooke 1996).

### F2. Do patients understand the task? (open)
- Check: errors on easy trials (24 frames) and in the practice round. The app already fails a run with more than 1/3 errors on easy
  trials. Test whether this limit separates people who did not understand from people who are slow.

### F3. How many people are at the lower or upper end of the scale? (open)
- Lower end: 1 frame (16.7 ms) is the shortest time a 60 Hz phone can show, so fast, young or practised people cannot be told
  apart. Upper end: 30 frames.
- Analysis: share of runs with the FLOOR or CEILING warning by age group. A few at the floor in the young is acceptable; in the target
  group it is not.

### F4. Can patients do the test at home without help? (open, later)
- Design: same patients supervised and at home, random order. Analysis: agreement as in A1.

## G. Test settings, analysis plan, version

### G1. Do careless errors bias IT? (open)
- The model allows 0-6% careless errors (Wichmann & Hill 2001). In simulation the bias is -9% with none and +5% at 8%.
- Analysis: errors on easy trials in patients; if more than 6% are common, repeat the analysis with a wider limit.

### G2. Does the short adaptive run give the same IT as a long run with fixed durations? (open)
- Design: same people, normal run against a long run with the same number of trials at each duration (not built). Analysis:
  agreement as in A1, and whether the assumed curve shape fits.

### G3. Do the quality limits keep good runs and catch bad ones? (open)
- The limits are judgement, not data ([qc_limits.md](regulatory/qc_limits.md)). Trials with a dropped frame are scored at the time
  actually shown (D51).
- Before the first study: apply the limits to all development runs. In the study: share of failed runs per phone, and IT with and
  without off-plan trials.

### G4. Analysis plan (open)
- Main outcome proposed: ln IT per run. Fix before any study data: outcome, model, exclusions, handling of failed runs, floor and
  side-preference flags (C3), number of runs per person. Pre-register.
- Barna's rule (D61): the slope of a run's curve comes from that run only, never from pooled data.

### G5. Version freeze (open; tool ready)
- Study data come only from a frozen copy (`release/<version>/`, made with `tools/publish_release.sh`). The normal link changes
  during development. Every CSV row carries version and build fingerprint. To do: choose and publish the study version.

### G6. Inspection time instead of the wheel? (answered 2026-12-15)
- Barna: IT is the default test since 0.1.35 (D43). The questions listed here before are now B2 (LCD and OLED), B6 (frames), A1
  (repeatability), C6 (movement cue) and E1 (young and old).

### G7. Is TOJ worth keeping as a second outcome? (open; added 2026-12-31)
- Motivated by: O13. TOJ asks which of two discs came first. Older adults need longer gaps (Busey et al. 2010; Ulbrich et al. 2009).
- Analysis: repeatability against IT in the same people, fit of the one-parameter curve (D59), and whether TOJ adds anything to IT
  in D4 and D7. Drop it from patient studies if it does not, to spare their time.

## H. Data protection, ethics, regulation

### H1. Personal data (open; before any patient run)
- Now: coded participant ID, a random phone ID, and upload to a private GitHub repository through Cloudflare after a button press.
  Both are US companies.
- Health data are a special category under GDPR (Art. 9). Needed: data protection impact assessment, an approved storage place
  (EU-hosted, institutional), rules for the key file that links codes to people, retention time.

### H2. Ethics and consent (open; before any study)
- Ethics approval for each study; consent wording for elderly patients, incl. capacity to consent.

### H3. Is the app a medical device? (answered 2026-12-14)
- Barna: primarily research now; a medical device is a possible later target if early studies show validity and clinical value. The app
  says "For research use only. Not for diagnosis."
- If it is later marketed to grade effects of heart disease, it is likely medical device software under EU MDR 2017/745, Rule 11,
  class IIa or higher (MDCG 2019-11). This is a preliminary reading, not a regulatory opinion.

### H4. Can every result be reproduced from the raw data? (open)
- The app's IT calculation is checked against an independent Python version (`tools/it_ref.py`, in `npm test`). Archive raw CSVs,
  analysis scripts and the frozen version together.

### H5. What to prepare now for a later MDR file? (running)
- Started 2026-12-18 (D64) in [regulatory/](regulatory/README.md): draft purpose, requirements linked to tests, risk log,
  change log, quality limits, build fingerprint, frozen releases. Full list of gaps: [handbook.md Section 10](handbook.md).
- Study data can count later only if they come from the same or a demonstrably equivalent version (G5) and were collected to a
  recognised standard. MDCG 2020-1 asks for valid clinical association (D), technical performance (A, B, G) and clinical performance
  (D8, D9).
- Still to do with the first studies: write up F1 and F2 as usability studies (IEC 62366-1), do B6 as timing verification, and word
  protocols and consent so that later regulatory use is allowed.
- Not needed yet: certified quality system (ISO 13485), notified body, CE file.
- Decision for later (Barna): when to run studies under device rules (ISO 14155). Take regulatory advice before the first study of
  clinical value (D9).

---

## References
Checked in PubMed for this project unless noted. Full entries for those marked * are in [design.md Section 23](design.md#23-references).
- Anwyl-Irvine A et al. 2021*. doi:10.3758/s13428-020-01501-5
- Bland JM, Altman DG 1986. Lancet 1:307-10. PMID 2868172
- Bonney KR et al. 2006*. doi:10.1016/j.neuropsychologia.2005.12.002
- Bridges D et al. 2020. PeerJ 8:e9414. doi:10.7717/peerj.9414
- Brooke J 1996. SUS: a quick and dirty usability scale (book chapter; not in PubMed)
- Busey T et al. 2010*. doi:10.1016/j.visres.2010.05.003
- CLSI EP28-A3c 2010. Defining, establishing and verifying reference intervals (standard; not in PubMed)
- Connors EJ et al. 2021*. doi:10.1007/s11065-020-09463-3
- Ebaid D et al. 2017*. doi:10.3389/fnagi.2017.00062
- Erskine FF et al. 2004*. doi:10.1002/hup.613
- Gregory T et al. 2009*. doi:10.1111/j.1741-6612.2009.00366.x
- Kalra L et al. 1993*. PMID 8345496
- Koo TK, Li MY 2016. J Chiropr Med 15:155-63. doi:10.1016/j.jcm.2016.02.012
- McCrimmon RJ et al. 1996*. doi:10.1093/brain/119.4.1277
- Mokkink LB et al. 2010. J Clin Epidemiol 63:737-45. doi:10.1016/j.jclinepi.2010.02.006
- Mokkink LB et al. 2020. BMC Med Res Methodol 20:293. doi:10.1186/s12874-020-01179-5
- Nasreddine ZS et al. 2005. J Am Geriatr Soc 53:695-9. doi:10.1111/j.1532-5415.2005.53221.x
- Phillips JG et al. 1999*. doi:10.1093/gerona/54.8.m404
- Prins N 2013*. doi:10.1167/13.7.3
- Pronk T et al. 2020*. doi:10.3758/s13428-019-01321-2
- Thompson JC et al. 2000*. doi:10.1007/s002130000409
- Ulbrich P et al. 2009*. doi:10.1080/13825580802411758
- Vogels RLC et al. 2007*. doi:10.1016/j.ejheart.2006.11.001
- Walter SD, Eliasziw M, Donner A 1998. Stat Med 17:101-10. PMID 9463853
- Wichmann FA, Hill NJ 2001*. doi:10.3758/bf03194544
- Regulatory texts and standards (not literature): EU MDR 2017/745; MDCG 2019-11; MDCG 2020-1; IEC 62366-1; ISO 14155; ISO 13485;
  GDPR Art. 9.
