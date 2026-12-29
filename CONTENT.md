# Portfolio content: facts and sources

Everything the site shows comes from `content/profile.json`, `content/projects.json`
and `content/certificates.json`. This file records where each fact came from, and what is
still missing (search for **TODO**).

## Sources read (2026-12-29)

| Source | Path / URL |
|---|---|
| Resume (docx + pdf) | `C:\Users\naran\Desktop\Jashith_Resume_PGIMER\Jashith_Narang_Resume.docx` (pdf copied to `public/resume.pdf`) |
| AISoC certificate (photo) | `C:\Users\naran\Desktop\Certificates\WhatsApp Image 2026-10-31 at 17.58.10.jpeg` -> `public/certificates/aisoc-2026.webp` |
| CodeAlpha certificate (pdf) | `C:\Users\naran\Desktop\Certificates\Certificate_Jashith Narang-1.pdf` -> rendered to `public/certificates/codealpha-ml-2026.webp` |
| CodeAlpha letter of recommendation | `C:\Users\naran\Desktop\Certificates\LOR_Jashith Narang-1.pdf` (text read, not shown on the site) |
| AISOC project report | `C:\Users\naran\Desktop\Project Report.pdf` (17 pages; app screenshots on page 5 composed into `public/screenshots/civicx-app.webp`) |
| GitHub profile | https://api.github.com/users/jashith123 (12 public repos, joined Aug 2020, avatar id 69253800) |
| GitHub repos + READMEs | uber_clone, smart-solid-waste-management, local-rag, CodeAlpha_DiseasePrediction, CodeAlpha_HandwrittenCharacterRecognition, amazon_ml |
| Local clones (screenshots only, read-only) | `C:\Projects\Ideas\Uber\docs\screenshots`, `C:\Projects\RAG\enterprise-ai-platform\docs\screenshots`, `C:\Projects\CodeAlpha\*\screenshots` |

`gh` is not installed on this machine, so the public REST API was used without authentication.

## Profile (resume)

- Jashith Narang, Chandigarh, India. Email jashithnarang09@gmail.com. Phone +91 6239353090 (in the PDF resume, deliberately **not** printed on the web page).
- LinkedIn: linkedin.com/in/jashith-narang-a83. GitHub: github.com/jashith123.
- B.E. Computer Science, UIET Panjab University, expected May 2028 (third year in 2026).
- Headline on the resume: "Computer Science Engineering Student / Full-Stack Web & Mobile App Developer".
- Summary claims used verbatim or lightly rephrased: ride-hailing platform (web + Android, 3 roles, payments ledger, 55 automated tests); citizen app, website and server of a deployed smart waste-management system (AISOC 2026); ML on medical data (F1 0.99).

## Experience

1. **AI Intern, AISOC 2026, Design Innovation Centre (DIC), Panjab University.** Resume says "2026"; the certificate says the programme ran 1 June to 30 July 2026, so the site uses those dates. Resume bullets reused as-is. Project report lists the team: Divyanshu (IT), Jagrat Khatter (ECE), Jashith Narang (CSE), Kartikey Gupta (ECE) — shown as "team of four" without names.
2. **CodeAlpha Machine Learning Internship (virtual).** Certificate: 10 June to 10 July 2026, ID CA/DF1/139457, issued 11 July 2026; LOR issued the same day. The resume lists this under projects rather than experience; the site shows it in both Experience (as an internship) and Projects (two tasks).
3. **Amazon ML Challenge 2026** team member (resume: "entity-resolution pipeline, LightGBM"). Details of the pipeline from the `amazon_ml` README. **TODO:** result / rank, if any, is not recorded anywhere; nothing is claimed.

## Projects (order on the site)

1. **SwiftRide** (`jashith123/uber_clone`, public, JavaScript/TypeScript). Facts from the resume and README. Resume dates Sep to Nov 2026; the repo was pushed on 2026-12-29, so the site says "Sep 2026 - present". No public live URL in the README (it describes Render / Fly deployment). **TODO:** add a live demo URL to `projects.json` (`live`) once it is hosted.
2. **CivicX / AI-Powered Smart Solid Waste Management** (`jashith123/smart-solid-waste-management`, public). App name "CivicX" comes from the app screenshots in the project report. Live dashboard `https://waste-detection-nexty.vercel.app` (the README and resume both link it; on 2026-12-29 it answered HTTP 503, so the link is shown with a note). **TODO:** check that the Vercel deployment is awake, or point `live` to a working URL.
3. **Local RAG** (`jashith123/local-rag`, public, Python). Facts from README (evaluation table: hybrid + rerank 100% recall@1, MRR 1.000).
4. **Disease Prediction** (`CodeAlpha_DiseasePrediction`). Numbers from README (F1 0.989, ROC-AUC 0.998, CV F1 0.985).
5. **Handwritten Character Recognition** (`CodeAlpha_HandwrittenCharacterRecognition`). README: 0.883 live-model accuracy, 36 classes.
6. **Amazon ML Challenge 2026** (`jashith123/amazon_ml`, team repo).
7. **Earlier web projects** (resume only): Shoes Shopping Website (PHP, MySQL), Attendance Management System (HTML/CSS/JS, team). **TODO:** which repo holds them? Possibly `codeCreate` (2024, HTML) — not linked because it has no README and could not be verified.

Other public repos not shown as projects (no README / not on the resume): `trentorch-solutions` (Python, "My TrenTorch solutions"), `facial-image-annotation` (Python), `ada` (Python), `dsa-practical` (C), `codeCreate` (HTML), `mymusic` (2020). They appear only through the "all repositories" link.

No private repositories were accessed (unauthenticated API), so none are shown.

## Certificates

1. AISoC Internship Program 2026, Certificate of Participation (image).
2. CodeAlpha ML internship certificate (PDF rendered to an image) + LOR (not shown).
3. be10x "AI Tools & ChatGPT Workshop", May 2026: listed on the resume only. **TODO:** add the certificate image/PDF to `public/certificates/` and set `image`/`file` in `certificates.json`.

Semester result reports (sem 1-4 PDFs on the Desktop) were not read; grades are not shown. **TODO (optional):** add CGPA to `profile.json` -> `education[0]` if you want it on the site.

## Not used

`C:\Users\naran\Desktop\3230853726.pdf` (RTO appointment), fee receipts, syllabus and the other PDFs on the Desktop are personal documents unrelated to the portfolio and were not used.
