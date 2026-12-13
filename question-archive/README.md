# PRIMEXA JELET — historical question archive

## Ground truth and current state (13 December 2026)

- The 4 existing subject catalogs contain 119 subject-level links pointing to **44 unique original PDF destinations**, not 119 different papers.
- 44 source PDF records and 44 scan checklists are registered in the new Supabase private schema `jelet_question_archive`.
- Source breakdown: **JELET 8**, **WBJEE 14**, **JEE Advanced 22**. JEE Main official PDFs are not in the previously audited source catalogs and must be obtained/verified separately.
- Only **two question indices** have been tagged so far (JEE Advanced 2025 Paper 1, page 2, Q.3 Differential Calculus and Q.4 Matrices). These are **NOT published** and their wording, diagrams and answer keys require review.
- No public or paid question bank has been populated, no full paper has been transcribed, and no mock is ready.
- Do not silently count the same JELET full paper four times because it is linked from Mathematics, Physics, Chemistry and Electrical & Electronics catalogs.
- 2026 JELET previous-paper entries intentionally remain excluded until owner authorizes changing that rule.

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

## Separate content purposes

- **Chapter MCQ:** only verified questions relevant to one chapter, with explanations and source citation.
- **Interactive practice:** verified question pool with feedback and explanation; allow retry and review.
- **JELET mock:** locked until sufficient verified JELET-format questions exist for the official examination pattern; time limit and score rules require a confirmed active official bulletin.
- **JEE Advanced / WBJEE practice:** supplementary material explicitly labelled by exam, not passed off as JELET previous-year questions.

## Security

`jelet_question_archive` is a **private database schema**, all tables have RLS, and no anonymous/authenticated application grants exist. It stores the source catalog and editorial status, **not student results**.

Do not expose unreviewed question content via public JSON, unauthenticated JS imports, GitHub Pages, downloadable student files or a browser-accessible Supabase table.

## Next steps

Complete the source/page scan and verify official answer keys. Design student question delivery through a validated, access-controlled server route and review test mode before publishing any bank or starting real JELET mock exams.
