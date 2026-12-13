# PRIMEXA JELET — historical question archive

## Engineering entrance examination standard — required quality gate (13 December 2026)

PRIMEXA JELET is an **engineering entrance examination preparation course**, not a beginner-only matrix demonstration. Maintain the syllabus-aligned academic standard even when animations are highly guided.

- **Teach rigorously:** correct mathematical notation, derivations where syllabus-relevant, dimension checks, definitions, worked calculations and reasoned solutions. Animation supports the explanation but does not replace its content.
- **Progression:** foundational concept → intermediate application → exam-level reasoning and mixed problems. Label original teaching examples honestly; avoid passing easy warm-ups off as representative historical JELET/JEE Main difficulty.
- **Source control:** historical assessment questions only from verified JELET and JEE Main papers in the 2015–2025 archive; keep JEE Advanced and WBJEE set aside. Do not invent original exam years or repetition counts.
- **Question standards:** meaningful four-option distractors and a verified unique answer for each four-option single-answer test; identify multi-correct original-paper items separately and do not silently transform them into single-answer historical items.
- **Student labels:** original exam/year beside each historical question; confirmed exact repetition, equivalent variation and similar concepts, each with the actual exam and years. Display a repeated question once within its chapter while retaining the original source appearances.
- **Assessment behavior:** no correct options displayed while taking the chapter test. At the end show score and, for wrong/unanswered responses only, the correct option and full solution.
- **Release gate:** review conceptual accuracy, all calculations and options, year/source/answer-key provenance, four-option validity, chapter alignment, animation accessibility, authenticated access and browser behavior before deployment. Until those checks pass, do not claim engineering-exam readiness.
- **Current Matrices state:** eleven guided concepts and animations plus twelve *original* four-option formative questions. Historical Matrices questions have not yet been answer-verified, so this is not a complete historical entrance-level bank.

## ACTIVE COURSE QUESTION SCOPE — OWNER DECISION (13 December 2026)

**Only JELET and JEE Main previous-year questions may be selected for NEW JELET chapter MCQs, interactive practice and revision.** JEE Advanced is **set aside, not deleted**. WBJEE is likewise not part of the active two-exam selection; preserve both exams' originals in the historical source archive and existing PDF reference library.

Database enforcement (private Supabase schema `jelet_question_archive`):
- `active_exam_scope` — JELET: practice+mock candidates; JEE Main: practice candidates only; JEE Advanced/WBJEE: excluded from both.
- `active_question_candidates` — subject/chapter question-location index restricted to those two approved exams.
- `active_practice_ready_questions` — approved-source questions only, requiring complete question/answer verification.
- `active_mock_ready_questions` — **JELET originals only**, pending answer and pattern validation. JEE Main questions do NOT silently become official JELET mock questions.
- `active_chapter_coverage` — all 42 chapter containers with only JELET and JEE Main active counts.

When building any practice or mock API, derive the pool from the restricted views or enforce the same `active_exam_scope` constraint server-side. **Never query unfiltered `question_items` for student delivery.** Keep original exam/year beside each question, with verified exact/equivalent/similar-concept years; exact repeated questions appear once per chapter. Similar-concept questions remain separate.

As of the scope change: 5 provisional JEE Main question locations in active intake, 2 JEE Advanced locations held separately, 0 JELET question locations indexed, 0 questions approved for practice or mock. Not live/deployed.


## Ground truth and current state (13 December 2026)

- The 4 existing subject catalogs contain 119 subject-level links pointing to **44 unique original PDF destinations**, not 119 different papers.
- 44 source PDF records and 44 scan checklists are registered in the new Supabase private schema `jelet_question_archive`.
- Source breakdown: **JELET 8**, **WBJEE 14**, **JEE Advanced 22**. JEE Main official PDFs are not in the previously audited source catalogs and must be obtained/verified separately.
- Only **two question indices** have been tagged so far (JEE Advanced 2025 Paper 1, page 2, Q.3 Differential Calculus and Q.4 Matrices). These are **NOT published** and their wording, diagrams and answer keys require review.
- No public or paid question bank has been populated, no full paper has been transcribed, and no mock is ready.
- Do not silently count the same JELET full paper four times because it is linked from Mathematics, Physics, Chemistry and Electrical & Electronics catalogs.
- 2026 JELET previous-paper entries intentionally remain excluded until owner authorizes changing that rule.

## Mandatory JEE Main source intake — now a release blocker

JEE Main **Paper 1 (B.E./B.Tech)** is a required source for Mathematics, Physics and Chemistry practice alongside JELET, WBJEE and JEE Advanced.

`question-archive/jee-main-required-2015-2025.json` lists all **11 years from 2015 to 2025** and the official NTA archive/notice references. The new private database table `jelet_question_archive.required_exam_coverage` tracks each year's verified paper count and scan progress. A notice about candidate response sheets is **not a question-paper PDF**; it must not be inserted into `source_papers` or counted as scanned. JEE Main 2015–2018 predate the NTA era; validate the original CBSE-era archives and any historical mirror before tagging as authoritative.

Audit every available official Paper 1 exam date/shift and match the final official answer key by question ID. Include both MCQs and numerical-response questions; preserve their real format. Every question must carry exam/year/session/shift/question ID, subject and JELET chapter mapping, source-page reference, key status, and duplicate-repetition relationships. Out-of-syllabus problems are retained in the research archive but excluded from JELET student practice.

**Current status (13 Dec 2026):** JEE Main year-coverage records exist for 2015–2025. The separate `jee-main-pdf-catalog.json` now contains **11 candidate viewable third-party PDF copies, one for each year**, and the private database also lists 11 distinct JEE Main candidate sources. These files are **not authenticated original CBSE/NTA PDFs**, and original paper/official answer key audits remain pending. **Five question-location records** have been tagged as initial subject/chapter examples (2015: 2, 2016: 1, 2017: 1, 2025: 1), with no complete question transcription or verified key. None is ready for practice. Do not manufacture previous-year questions or claim the backlog complete. This requirement precedes all student-bank and mock releases.

## Required scan procedure for each one of the 44 PDFs

1. Open the official PDF, record URL, edition, question-paper version, page count, accessibility and SHA-256 checksum of downloaded bytes.
2. Review **every page**, including diagrams, question instructions, embedded figures, numerical-response items, appendices and any answer key.
3. Record each original question's **exam, year, paper, section, number, PDF page, subject and one of the 42 syllabus chapters**.
4. Identify question format correctly: single choice, multiple correct, numeric, matching or other. **Do not convert all JEE Advanced items to ordinary four-option MCQs.**
5. Capture source-backed wording and images only when rights and usage terms permit. Link to official questions otherwise; write independently authored equivalent practice questions with explicit provenance.
6. Locate official answer keys, recording URL, version, number and reason for any dispute. Never invent an answer or mark an unchecked answer as verified.
7. Check mathematical notation and diagrams against the visible PDF page, not OCR alone. Flag unclear or missing material instead of guessing.
8. Assign chapter according to the new Supabase `public.chapters` table (42 chapters); some cross-exam questions may be out of scope and must be explicitly tagged/rejected.
9. Check duplicate content across exams and years but **retain every original source reference**.
10. Reconcile the identified-question count with the source's section instructions and totals. Every mismatch remains an explicit open issue.
11. Advance review state only after two checks: a source/question mapping review and a separate answer-key verification.
12. Mark `ready_for_practice` only after source, chapter, question type, original/independently-authored material, options, correct answers and supporting evidence have passed review.

## Repeated questions: retain every year and exam

Do not discard repeated questions during transcription. The archive now has:
- `jelet_question_archive.repetition_groups`: tracks the comparison kind (`exact`, `equivalent`, `same_concept`) and review status (`candidate`, `confirmed`, `rejected`).
- `jelet_question_archive.repetition_members`: one record for each original question occurrence, retaining the original paper link, year, section and question number in `question_items`.
- `jelet_question_archive.repetition_year_report`: private report containing all exam years in ascending order, source occurrences, exam names, question numbers, PDF page numbers and original URLs.

**Mandatory process:** compare each newly reviewed question with previously indexed questions across all JELET, WBJEE, JEE Advanced and future verified JEE Main source papers. Inspect notation, values, diagram, options and required result. Do not classify merely from topic similarity: identical phrasing/values/choices → `exact`; mathematically equivalent question with superficial changes → `equivalent`; same underlying concept with materially different problems → `same_concept`. A similarity detection suggestion remains `candidate` until a human checks both originals; only then mark `confirmed`. Preserve every source occurrence and note every repetition year including multiple papers within the same year.

For each chapter, show **Years repeated**, **Exam(s)**, **Times asked**, **Original question locations**, and **repeat type**. Never conflate repeated appearances with different questions or count the same PDF listed in multiple subject catalogs more than once. For question-bank assembly, optionally avoid repeating identical questions within one practice session, while retaining full occurrence history and its year list. Never assert any year repetition until the original question pages are independently compared.

## Chapter-wise grouping: one repeated question, all years

The **42 chapter registry** is the single source of truth for the JELET classification. Chapter progress is available privately through `jelet_question_archive.chapter_coverage`; individual source occurrences through `jelet_question_archive.chapter_question_locations`.

**Owner requirement:** For any question confirmed to repeat exactly or as the same mathematical problem, **show that question only once within a chapter**, followed by all verified occurrence years, exam names, paper and question IDs. For example: `Repeated in: 2015, 2017, 2021` (illustration only, not a verified observation). Preserve all source appearances for audit, but suppress redundant copies from chapter-practice selection.

The database view `jelet_question_archive.chapter_unique_question_register` performs this canonical grouping **only for human-confirmed exact/equivalent repetitions**. It exposes `all_verified_appearance_years`, `matching_source_occurrences` and `source_appearances`; distinct years are listed once even if a problem occurs in multiple sessions of the same year. Similar-topic/same-concept questions remain separate. Unconfirmed matches remain separate, never falsely labelled repeated.

Each indexed question has exactly one primary JELET chapter through `question_items.chapter_id`; a constraint prevents mismatching chapter and subject. For an interdisciplinary problem, keep the primary chapter assignment in the existing table and document other relevant chapters in an explicit secondary-tag review rather than duplicating the question row.

**Status now:** 42 chapter containers; only 7 provisional question locations mapped to 5 chapters (Mathematics 4, Physics 3), **zero verified questions ready for practice and zero confirmed duplicates**. Do not treat the year list of *different* chapter questions as a repetition list: repetitions require a confirmed question-level match.

## Mandatory beside-question provenance label (every question, every mode)

Every question card in chapter MCQ, interactive practice, revision, and mock-test review **must show a compact source label immediately beside or below the question**, not hidden on a separate page. Include:
- **Exam and question year** (for example, `JEE Main · 2017`), original paper/session/shift and question number. Use `Year not verified` rather than guessing.
- **Exact repeat:** when independently confirmed, display `Exact repeat: 2017, 2020, 2024` using actual verified occurrence years only, sorted and deduplicated; show each exact/equivalent repeated problem just once in its chapter.
- **Equivalent variation:** display `Equivalent variation: [verified years]` with exam names and linked original question IDs; distinguish this from an exact repeat.
- **Similar concept:** display `Similar concept: [verified years]`, but keep these as separate questions because their values, wording or required solution differ.
- **No confirmed relation:** display `Repetition: not yet verified` (or `No verified repetition found in scanned papers` only once the relevant comparison scope is genuinely complete). Never present provisional matches as confirmed.
- **Evidence:** link source PDF/page/question, and make the source/answer verification state visible. In mock-test exam mode, place detailed relationship labels in the post-submit review if showing them during the timed test would reveal answers.

Beside-question label template:
`[Exam · Year · Paper/Shift · Q#] | [Exact repeat: years OR Equivalent: years OR Similar concept: years OR Unverified] | [Source checked / key pending]`.

**Always show the original year even when there are zero repeats.** For multiple relation types, show each verified category separately. Do not present years from unrelated questions in the same chapter as repetitions.

## Separate content purposes

- **Chapter MCQ:** only verified questions relevant to one chapter, with explanations and source citation.
- **Interactive practice:** verified question pool with feedback and explanation; allow retry and review.
- **JELET mock:** locked until sufficient verified JELET-format questions exist for the official examination pattern; time limit and score rules require a confirmed active official bulletin.
- **JEE Advanced / WBJEE practice:** supplementary material explicitly labelled by exam, not passed off as JELET previous-year questions.

## Security

`jelet_question_archive` is a **private database schema**, all tables have RLS, and no anonymous/authenticated application grants exist. It stores the source catalog and editorial status, **not student results**.

Do not expose unreviewed question content via public JSON, unauthenticated JS imports, GitHub Pages, downloadable student files or a browser-accessible Supabase table.

## JELET 2023 Paper I — first full question-number intake (13 December 2026)

WBJEEB original document: `https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2023/11/2023111575-2.pdf` — 24 PDF pages, 100 question-number slots. The official old-paper listing confirms the paper and 2023 year.

- Mathematics: Q1–40; Q1–30 category 1, Q31–40 category 2.
- Physics: Q41–70; Q41–65 category 1, Q66–70 category 2.
- Chemistry: Q71–90; Q71–85 category 1, Q86–90 category 2.
- Fundamentals of Electrical & Electronics: Q91–100; category 1.
- All 100 source slots were inserted in `jelet_question_archive.question_items`, **53 provisionally assigned to syllabus chapters by inspected PDF text**, 47 awaiting chapter review.
- **Not yet done:** every-page visual scan (the remote screenshot tool could not render the original PDF), original mathematical/diagram transcription, answer-key verification, cross-year duplication check, student-safe delivery, and MCQ publication.
- The `scan_progress` register deliberately has `scanned_pages=0` because selective PDF text inspection is **not** a complete page-by-page visual audit. `identified_questions=100` means numbered placeholders, **not 100 fully extracted questions**.
- **Exact source year labels** must read `JELET · 2023` for all these 100 records; do not attach repetition years without cross-paper comparison.
- The current active exam scope remains **JELET and JEE Main only**. Earlier JEE Advanced and WBJEE references remain archived but excluded from active student practice.

### Student question-card display implemented (13 December 2026)

- Reusable frontend helper: `question-provenance.mjs`. It displays original JELET/JEE Main exam + original year beside every question, optional source link and **confirmed** exact/equivalent/similar-concept relations with the corresponding years and exam names. Each list is deduplicated and sorted.
- Integrated into `matrices.html` after the question heading, before answer options.
- Current Matrices lesson has PRIMEXA original instructional questions, **not verified JELET/JEE Main past-paper questions**. Those cards therefore say `PRIMEXA original practice · No verified exam/year` and `Repetition: not evaluated`. This prevents false historical labels.
- Later reviewed historical-question delivery must supply `q.provenance = {verified:true, exam, year, paper, question, sourceUrl, relationships:[{kind,status:'confirmed',years,exams}]}` **from the authorized server**, never from unreviewed draft content. This is UI presentation, not access control.
- The feature is on GitHub's review branch; **not yet deployed or browser-tested**. No source questions have been published yet.

## Guided Matrices interactive and 4-choice chapter test (13 December 2026)

`matrices.html` review branch has been upgraded with color-coded stage tabs, 11 concept panels, expandable worked examples, Previous/Next concept navigation, and a **12-question / 4-option** chapter test using the existing PRIMEXA-authored question data. Test choices can be changed before submission; no correct answer is exposed by the test interface before submission. The final score displays **only wrong/unanswered questions' correct options** and explanations, never repeating the correct options of correctly answered questions. Retry restarts the full set.

The original Matrices chapter data is not historical-paper data. Until a JELET or JEE Main original problem has a verified source, question, four responses and official answer key, do not relabel PRIMEXA original questions as past-exam questions. The private `active_practice_ready_questions` pool currently has **0 approved historical questions**. The student UI already supports the exam/year/repetition metadata for the future approved pool, but production historical test delivery needs a server-side authenticated implementation and browser testing. Do not claim historical paper questions are included in the current MCQ set.

## Animated guided Matrices lesson — added 13 December 2026

- `matrices-animation.mjs`: eleven topic-specific, three-frame original animated demonstrations tied to the eleven live Matrices lesson sections (33 guided animation frames total).
- `matrices.html`: embeds the diagrams after each concept. Color semantics: **blue** highlights selected entries, **amber** highlights calculation/working, **green** highlights results.
- Controls: Previous animation, Next animation, Play/Pause autoplay (1.8 seconds per step), Restart. Automatically resets to frame 1 on topic change, and stops playback when the student leaves the lesson or browser tab.
- Accessibility: readable static concept text and worked examples, keyboard-operable controls, manual stepping, and disabled autoplay under `prefers-reduced-motion`. The animated graphics are original educational diagrams, not purported historic exam images.
- All 11 examples are Matrices topics: order/entries, types, addition, multiplication, transpose, determinant/inverse, 3×3 adjugate, eigenvalues, Cayley–Hamilton, diagonalisation and dimensional checks.
- Four-option assessment remains unchanged: students can modify their selection before evaluation, then see *only* incorrect/unanswered items' correct answers at the end. Current 12 practice MCQs are original material; confirmed JELET/JEE Main repetition labels will be applied only when verified historical questions become available.
- **Verification completed:** source/module JS parse, 11 storyboard sections, control wiring, source-label guard and evaluation logic structural checks. **Not yet done:** live authenticated browser acceptance test or deployment to production.

## Matrices entrance-level implementation checkpoint — 13 December 2026

The existing authorized JELET lesson in the **new educational Supabase project** has been upgraded; the GitHub `matrices.html` and `matrices-animation.mjs` were updated in the **review branch only**:

- **11 guided teaching sections**, including rank, orthogonal determinant tests, nilpotent matrix powers, dimensional compatibility, inverse, transpose, eigenvalues and Cayley–Hamilton.
- **37 animated educational frames**, with new entrance-level scenes covering matrix rank, `Aᵏ=I+kN` where `N²=0`, and orthogonal determinant logic.
- **15 four-option single-correct MCQs** in the lesson: 12 pre-existing PRIMEXA-authored formative items + **3 historical JELET 2024 Paper I, Set A Matrices questions** (Q1 orthogonal matrices, Q2 rank, Q3 matrix powers).
- Original JELET 2024 paper URL in WBJEEB's historical library: `https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2024/12/2024120234.pdf`.
- Original WBJEEB 1-August-2024 **final answer key**, page 2, Set A: `https://cdnbbsr.s3waas.gov.in/s3d2a27e83d429f0dcae6b937cf440aeb1/uploads/2024/08/2024080190.pdf` — Q1 A, Q2 C, Q3 A. Independently checked mathematical solutions.
- Source review status: question/options transcribed and checked against an indexed paper copy, official answer key verified, and `ready_for_practice` for these three in the private archive. The original official 2024 PDF URL is grounded by the WBJEEB source listing, **but the web screenshot/rendering service could not open that original PDF**, so a direct official-page-image comparison remains an outstanding final audit item.
- **All original JELET 2024 category-II multi-correct questions stay outside this single-correct, four-option chapter test** until a dedicated multi-correct practice mode is built.
- Existing original MCQ answers and all three sourced official-answer indexes are validated for four choices; student-facing source labels show `JELET · 2024 · Paper I · Set A · Q#` for only the historical items.
- **No repeated/similar-question years are asserted**: no exact/equivalent cross-exam repetition has yet been confirmed. The UI must display `Repetition: not yet verified`, not `No repetitions`.
- Test navigation/score: student can change answers during test; after final submission show the correct answer **only for wrong/unanswered items** plus explanation. Correctly answered items have no answer disclosure in the final review.
- Source parse and database consistency checks passed. **Authenticated end-to-end browser test, deployment, comprehensive JELET+JEE Main 2015–2025 Matrices source coverage, cross-year repetition audit, and full official 2024 PDF-page image cross-check are not yet complete.** Do not call the entire historical chapter bank complete.

## Additional network-sourced Matrices verification — 13 December 2026

The source pool has been expanded using official websites plus independently readable historical copies, answer-key archives and topic indexes. Scope remains JELET and JEE Main only; JEE Advanced/WBJEE stay excluded from student questions.

**New fully keyed old-paper item:** JEE Main 2022, 28 June Shift 1, Mathematics Q4, **NTA ItemCode 174**. The original NTA paper is `https://nta.ac.in/Download/ExamPaper/Paper_20230322113147.pdf`; NTA Session 1 provisional final key `https://nta.ac.in/Download/Notice/Notice_20220706175655.pdf`, under 28 June Shift 1, lists `174 → A`. The question involves determinants, `adj(A^3)`, and `det(A)=2`; its four-option correct result is `512 × 10⁶`. Verified independently by the matrix determinant/adjugate identities. The NTA paper is also linked from the 2022 PDF viewer.

**First confirmed similar-concept historical connection:** JELET 2023 Paper I Q3 (parameter-dependent matrix rank equals one) and JELET 2024 Paper I Q2 (rank of a concrete matrix). Their shared *matrix-rank concept* is confirmed by both papers; they are **not** exact/equivalent repeats. Private `repetition_groups` record uses `same_concept`, years **2023 and 2024**, and both original question IDs. Student Matrices question 14 displays this distinction. The 2023 question is still unverified for full transcription/answer, so not in the test.

**Student lesson and assessment current checkpoint:** 11 animated teaching sections, 37 animations, **16 four-option MCQs** (12 PRIMEXA-authored formative + JELET 2024 Q1–Q3 + JEE Main 2022 Q4), four securely indexed keyed historical questions in the lesson database. Exact-repeat count remains **0 confirmed**. Only wrong/unanswered answers are revealed at the end.

**Limits:** This is not a complete 2015–2025 exam scan. Other official JELET PDFs (including 2017/2018 scanned files) were found and opened but had zero readable text; their image screenshot service failed, so do not claim their questions classified. Individual NTA shift-wise paper scans, the full chapter's repeats, original paper-page images and authenticated end-to-end browser QA remain unfinished. Continue one verified question/page at a time.

## Guided lesson versus MCQ test — explicit separation

Owner instruction (13 December 2026): **Do NOT place four-option multiple-choice questions inside the guided lesson.** Guided instruction contains animated explanations, formulas, standalone worked problems and original exam/year/source references only. The guided historical preview deliberately omits every option list. A standalone chapter test contains **up to 50 four-option MCQs**, allowing question-by-question navigation; it reveals correct answers only for incorrect or unanswered submissions after final evaluation.

The Matrices test has been expanded to **50 distinct four-option questions**: twelve original foundation items, six sourced/answer-checked historical JELET/JEE Main items, and thirty-two newly authored PRIMEXA practice items. Every historic item identifies the paper and year; no fabricated repeat years. The complete 2015–2025 paper scan is still pending. Source-code parse and guided/test separation checks passed; authenticated browser QA and production deployment remain pending.

## Next steps

Complete the source/page scan and verify official answer keys. Design student question delivery through a validated, access-controlled server route and review test mode before publishing any bank or starting real JELET mock exams.
