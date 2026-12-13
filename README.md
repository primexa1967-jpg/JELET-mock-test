# JELET preparation platform

## Public portal
No login required. Latest official rules, eligibility, dates, subjects, detailed syllabus, exam pattern, marking, application, counselling, institutions, official downloads, course information, demo and FAQ. Permanent official link: https://wbjeeb.nic.in/jelet/. Every update must carry applicable year, official source, publication date and verification date. Unverified information must not be represented as current. Admin approves updates before publication.

## Student portal
1. Chapter-wise interactive learning with MCQs.
2. Previous-year JELET question PDFs.
3. Comprehensive interactive practice.
4. Final full-length mocks after completion of learning and practice, according to verified applicable official rules. No separate test of knowledge or qualifying test.

One common doubt-clearing window across all subjects and chapters; student submissions, admin answers, searchable approved answers.

## Architecture
Standalone repository, database, authentication and exam engine. Public information separate from protected enrolled-student content. Admin manages content, notices, doubts, question banks and mock rules. Server-side access enforcement required before launch.

## Release gates
Verify current official bulletin and syllabus; configure independent authentication/database and hosting; implement and test student/admin permissions, content and mock scoring. No production deployment until these gates pass.
