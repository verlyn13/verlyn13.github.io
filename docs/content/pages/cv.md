---
id: page_cv
type: page
source_file: cv.html
source_selector: main
route: /cv.html
content_hash: 90e54f2625adbe5689ad5121a0c3cc5f5e6d21b6f5994698df761f5aad38e89a
html_hash: b1ee5a9fb2762c017e38dccd50439a4db703a3fe7c29d4477024db27a9787172
normalizer_version: 1
sync_direction: html_to_markdown
protected_fields: [id, type, source_file, source_selector, normalizer_version]
---

# Jeffrey V. Johnson, Ph.D.

- Homer, Alaska
- [jeffrey@jvjohnson.dev](mailto:jeffrey@jvjohnson.dev)
- [github.com/verlyn13](https://github.com/verlyn13)
- [linkedin.com/in/drjeffreyjohnson](https://linkedin.com/in/drjeffreyjohnson)

Resume actions

Print / save PDF

Copy as Markdown

Download Markdown↓

## Summary

Mathematics professor whose teaching has come to involve a good deal of software work: interactive course sites, publishing tools and learning-system fixes. That grew alongside a long-running independent interest in software, now centered on checking the work of AI coding agents. The software projects below are independent, unpaid work done alongside a full-time faculty position, with much of the code written by AI agents under supervision.

## AI and evaluation work

### [AI Suite](/projects/ai-suite.html)

Python and TypeScript · Private source

- Supervises coding agents, accounts for the cost of each attempt, and saves the patch, test outcome and model usage separately. Used by one person.
- Traced two failed grades to an import error in the grader. Both original repairs passed unchanged once it was fixed.
- Ran the same four tests on seven saved repairs from four models, with a deliberately broken control. The control failed and every repair passed, so the tests could not rank the models and no ranking was reported.

### [Evaluation methodology](https://github.com/jefahnierocks/eval-lab-methodology)

Python and Quarto · Public source

- Statistical and reporting tools for comparing coding agents, with a separate verifier that rejects missing, inconsistent or altered evidence. Published examples use synthetic data.

### [Inspect Scout fix](https://github.com/meridianlabs-ai/inspect_scout/pull/632)

Python · Merged pull request, September 2026

- Carries provider error details from failed scan workers back to the parent process. Narrowed at the maintainers’ request, then merged. Coding-agent use was disclosed.
- Filed a [standalone reproduction](https://github.com/UKGovernmentBEIS/inspect_ai/issues/5399) of a related bug in Inspect AI, which another contributor fixed.

## Other software

- **[ScopeCam](/projects/scopecam.html):** Android microscope app in Kotlin and C++. The first signed build went out in June 2026. A third version is with a friend’s small business, awaiting feedback.
- **[Dicee](/projects/dicee.html):** multiplayer browser game in Rust, SvelteKit and Cloudflare Durable Objects, made as an experiment and [online to try](https://dicee.games/).

## Experience

### Kenai Peninsula College, University of Alaska Anchorage

Associate Professor of Mathematics (tenured), 2023–present · Assistant Professor, 2017–2023

- Teach mathematics and statistics, and write assessments and technical materials for students with varied preparation.
- Build and maintain course software, including an [interactive Calculus I site](https://jjohnson-47.github.io/math251-fall2026-site/) for Fall 2026.
- Wrote tools that convert LaTeX materials for Blackboard Ultra, and a framework for embedding interactive math tools that Blackboard blocks.
- Developed a five-part introduction to R for applied statistics students with no technical-software experience.
- Led the statistical analysis for a peer-reviewed study of 1,593 children and adolescents, using R and SPSS.

### American University in Cairo

Assistant Professor of Mathematics, 2014–2017

- Taught calculus through advanced courses and contributed to curriculum development.

### University of Montana

Post-doctoral Lecturer, August 2013–2014 · Course Coordinator, 2013 · Graduate Teaching Assistant, 2008–2013

- Coordinated two statistics lectures serving 480 students, and supervised lab instructors and graduate teaching assistants.

### U.S. Peace Corps, South Africa

School and Community Research Advisor, 2005–2007

## Education

- Ph.D., Mathematical Sciences, University of Montana, 2013
- B.A., Mathematics, Humboldt State University, 2004

## Publications

- Cadieux, Pyhala, Johnson. [Pediatric Walking Speed Normal Reference Values in a Local Population](https://doi.org/10.1097/PEP.0000000000001015). *Pediatric Physical Therapy*, 2023;35(3):314–320.
- Johnson and Tonev. Spectral Conditions for Composition Operators on Algebras of Functions. *Communications in Mathematics and Applications*, 2012;3(1).

## Tools

Python, TypeScript, SQL, R, Bash, Kotlin, C++, Rust, Docker, GitHub Actions
