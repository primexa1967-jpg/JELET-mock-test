# PRIMEXA JELET Matrices — academic and functional audit
Date: 13 December 2026
Source: WBJEEB official JELET-2026 Information Bulletin, Appendix 5, Mathematics sections A and B.
https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2026/03/20260318287108702.pdf

## Outcome

The original Matrices bank incorrectly included Determinants up to Order 3 material.
This is **corrected** in the dedicated JELET education Supabase project:

- Published Matrices chapter ID 10: **40 four-option MCQs**, 40 different question prompts, 40 valid answer indexes, sequential numbering. 4 historical (JELET 2024 Q1/Q3, JEE Main 2022 28 June Q4, JEE Main 2022 26 June Q3), 36 PRIMEXA original.
- Unpublished draft for Determinants chapter ID 5: **10 retained MCQs**, including 2 historical (JELET 2024 rank Q2, JEE Main 2022 26 June linear-system Q4). No questions deleted.
- Historical paper archive items 45 (JELET 2023 rank), 109 (JELET 2024 rank), 113 (JEE Main 2022 consistency) moved to chapter 5; verified 2023/2024 *same-concept* group moved to chapter 5.
- Matrices concept 11 now explicitly directs rank, elementary determinant expansions and simultaneous-equation consistency to chapter 5.
- Animated `matrices-animation.mjs` no longer uses rank as a Matrices teaching frame. It uses symmetric matrices instead and retains **37 original frames**.

## Exam-standard upgrade

Nine questions in the Matrices bank were rewritten to go beyond recall and basic arithmetic.
Revised positions: 1 (rectangular trace identity); 3 (associativity and dimensions); 4 (negative powers of a nilpotent perturbation); 6 (defective 3×3 eigenvalue/diagonalizability); 16 (3×3 matrix power via binomial expansion); 17 (commuting diagonal matrices); 18 (trace of commutator); 22 (trace of polynomial in matrix); 24 (skew-symmetric square).
Independent symbolic checks completed for negative matrix powers, defective eigenstructure, (I+N)^4, commutator, skew-square, parameter determinant and the NTA adjugate identity.
Editorial classification (not official JELET classification): **10 basic, 17 intermediate, 13 advanced** = 25% / 42.5% / 32.5%.

## Evaluation UI

- The guided lesson exposes NO four-option question choices (only teaching, worked examples, historical problem statements and provenance).
- The standalone chapter test has one chosen option per question and a maximum bank of 50.
- Post-submit review shows the correct choice and explanation only for WRONG or UNANSWERED items; correctly answered choices are not listed again.
- UI reports raw correct count and **JELET Category-1-style practice marks**, calculated as +1 correct / −0.25 wrong / 0 unanswered. This is not an official JELET mock: Category 2 requires one-or-more-correct multi-select questions and different scoring.
- JS syntax, rendering hooks, 37 animation scenes, answer-key index ranges, question option counts, ordering and source metadata passed structural/database checks.

## Release blockers and remaining work — NOT AUDITED AS COMPLETE

1. **Answer-key exposure**: current `matrices.html` loads `content.practice` (with `a` answer indexes and explanations) directly into the authenticated browser. Normal test UI hides correct choices until submission, but a technical student can inspect the network payload. For anti-cheat secure assessment, move answer keys into a private server-held store, return redacted questions to the browser, and perform evaluation via an access-checked server endpoint. This architectural change has NOT been made.
2. **Original-paper visual cross-check**: historical items are source and answer-key checked, but PDF screenshot of the original official paper remains unavailable in the browsing tool. Verbatim fidelity must be compared on paper pages before final certification.
3. **History coverage**: full JELET and JEE Main 2015–2025 Matrices extraction and cross-year exact/equivalent repetition audit remain incomplete. Four historical items are not representative of full coverage.
4. **Authenticated browser and DigitalOcean**: production page could not be accessed via the available browsing tool. No end-to-end authenticated browser test or hosting deployment confirmation.
5. **Persistent test attempts**: final results are currently calculated locally and are not persisted to the student's record.
6. **Academic review**: nine replacement items were algebraically checked, and all option indexes are valid, but independent second-editor review of each of the 40 questions and any unverified historical transcription remains necessary.

## Guardrails

No other PRIMEXA finance/trading repository or database was modified.
Changes to JELET question data are immediate in its dedicated Supabase educational project, and the animated/scoring UI changes were committed to the JELET GitHub production main branch.
Do not claim the chapter is a certified secure entrance mock before these blockers are resolved.
