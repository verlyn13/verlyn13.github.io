# Jeffrey V. Johnson, Ph.D.

**Mathematics professor building software with AI agents, and checking whether it works**

Homer, Alaska · jeffrey@jvjohnson.dev · github.com/verlyn13 ·
linkedin.com/in/drjeffreyjohnson

## Summary

Tenured mathematics professor who has spent the past several years building software, increasingly with AI agents. The work covers a native Android app, a multiplayer game, data pipelines, and tools for supervising coding agents: what they may do, what they cost, and whether the result is right. Background in published mathematical and statistical research, university teaching, and coordinating large courses. Interested in work on AI workflow design, cost management, testing and evaluation, or related research.

## Agent-development infrastructure

Independent, unpaid projects developed alongside a full-time faculty
appointment, using coding agents in implementation and test development.

### AI Suite

**Python, TypeScript, SQL, shell | private source, public case study**

- Built supervised jobs that save each agent's patch, test outcome and model
  usage separately, so a corrected grader can be rerun without paying for
  another generation.
- Traced two failed repairs to an import error in the grader; both passed
  unchanged once it was fixed, and a deliberately broken control failed all
  four tests.
- Reserved funds before each model request and reconciled six paid calls
  against reported usage and rates. Provider invoices were not checked.
- Used by one person; not tested with a team.

[Case study](https://jvjohnson.dev/projects/ai-suite.html)

### Host Capability Substrate

**TypeScript, Zod, JSON Schema | public source**

- Modeled host capabilities, authorization, policy decisions, and evidence as
  explicit typed contracts, with schema and architecture checks.
- Made execution contexts, scoped permissions, approvals, and evidence
  provenance inspectable in the public model.
- Evidence covers implemented contracts and source checks; organization-wide
  runtime enforcement remains unestablished.

[Capability contracts](https://github.com/jefahnierocks/host-capability-substrate)

### Agentic Architecture Audit

**Specification authoring, Python, JSON Schema | public source**

- Authored an audit method that separates evidence collection from judgment
  and produces structured findings.
- Built a Python drift linter that binds derived documentation to specification
  content and checks conformance, with negative self-tests.

[Audit method and tooling](https://github.com/verlyn13/agentic-architecture-audit)

### Governance and agent-control architecture

**OpenTofu, OPA/Rego, TypeScript | anonymized private case study**

- Designed a multi-repository architecture separating human decision rights,
  agent permissions, identity and authorization, infrastructure controls,
  runtime admission, and repository-local authority.
- Modeled agent authority through mandate, available capability, and credential
  reach, with structured handbacks for human judgment and privileged work.
- Implemented selected policy-as-code, repository-governance, and drift controls.
  Runtime admission is source-tested; this single-operator case study does not
  establish organization-wide deployment or enterprise adoption.

[Public case study](https://jvjohnson.dev/projects/governance-agent-control.html)

## Selected applications and evaluations

### ScopeCam

**Kotlin, Jetpack Compose, C++/JNI, USB/UVC | private source**

- Built a multi-module Android microscope application spanning camera discovery,
  preview, photo/video capture, media review, native rendering, persistence,
  and debug/QA telemetry.
- Traced a camera-replug deadlock across Kotlin, JNI, and native teardown;
  implemented bounded recovery and documented its resource-leak tradeoff after
  timeout.
- Delivered a first signed build in June 2026. A third version is with a friend's
  small business, awaiting feedback; the app is not broadly released.
- Corrected a CI dependency gap that could report success after an upstream
  failure skipped the actual checks. Source change reviewed in September 2026.

[Engineering case study](https://jvjohnson.dev/projects/scopecam.html)

### Budget Triage

**TypeScript, Hono, React, PostgreSQL | public snapshot; private development**

- Built document-processing and review workflows that retain provenance,
  use exact monetary arithmetic, and route uncertain extraction to human review.
- Implemented context-specific data relationships with explicit transitions,
  tenant checks, database row locks, and stale-update protection.
- Diagnosed an authentication test that failed on database reuse, tracing the
  interaction between rollback and persistent audit records.
- Implemented synthetic known-answer and browser/API observation harnesses.
  Recorded evidence covers bounded workflows; end-to-end financial
  certification and production operation remain unestablished.

[Public source snapshot](https://github.com/jefahnierocks/budget-triage)

### Agentic-Coding Evaluation Lab

**Python, Quarto, JSON contracts | public methodology and verifier prototype**

- Built evaluation reporting and a separate verifier that recomputes a synthetic
  `NOT_EVALUABLE` result and rejects missing, inconsistent, or altered evidence.
- Distinguished framework verification from scientific findings: the public
  sample does not establish a powered real-model comparison.

[Methodology and verification code](https://github.com/verlyn13/eval-lab-methodology)

### Additional systems

- **Agent-runtime experiments:** built Python/C request-guard and process-launch
  experiments with faulty senders, receiver-side checks, and paired event-order
  tests. Source and recorded bounded experiments support failure analysis;
  overall runtime acceptance remains open.
- **Dicee:** built and deployed a multiplayer browser game using Rust/WebAssembly,
  SvelteKit, Cloudflare Durable Objects, and WebSockets. [Live game](https://dicee.games/).
- **Fall course publishing:** built a registry-driven pipeline with isolated
  public output, checksummed manifests, and executable checks for broken links
  and accidental source publication.

## Upstream contribution

### Inspect Scout reliability correction

**Python, multiprocessing, pytest | merged upstream**

Python correction for provider-error details lost between worker processes and the parent process, so information such as HTTP status and request ID survives a failure. I narrowed the change at the maintainers' request, and they reviewed and merged it.

[Merged pull request](https://github.com/meridianlabs-ai/inspect_scout/pull/632)

## Technical skills

- **Languages:** Python, TypeScript/JavaScript, SQL, R, Bash, Kotlin, C++, Rust.
- **Systems and data:** Android, JNI/NDK, PostgreSQL, Redis, Docker, Cloudflare,
  GitHub Actions, OpenTelemetry.
- **Verification and controls:** Zod, JSON Schema, OPA/Rego, OpenTofu, CI checks,
  evidence provenance, negative controls, and prototype evaluation tooling.
- **Agent-assisted engineering:** task decomposition, context preparation,
  bounded delegation, implementation review, failure analysis, and validation
  of agent-produced work.
- **Research and communication:** functional analysis, applied statistics,
  experimental design, technical writing, and cross-disciplinary teaching.

## Professional experience

### Kenai Peninsula College, University of Alaska Anchorage

**Associate Professor of Mathematics (tenured), 2023-present**

**Assistant Professor of Mathematics, 2017-2023**

- Teach mathematics and statistics, develop course materials, and communicate
  technical ideas to audiences with varied backgrounds.
- Developed a five-part introductory R module for applied statistics and
  online instructional materials for computational methods.
- Led statistical analysis for a peer-reviewed study of 1,593 children and
  adolescents, collaborating with physical therapy researchers using R and SPSS.
- Contribute to institutional service and mathematics outreach.

### American University in Cairo

**Assistant Professor of Mathematics, 2014-2017**

- Taught mathematics from calculus through advanced courses; contributed to
  curriculum development and external-review implementation.

### University of Montana

**Post-doctoral Lecturer, 2013-2014; Course Coordinator, 2013; Graduate Teaching Assistant, 2008-2013**

- Coordinated two statistics lectures serving 480 students; supervised lab
  instructors and graduate teaching assistants and developed teaching materials.
- Conducted doctoral research in functional analysis and co-authored a
  peer-reviewed mathematics paper.

## Education

**Ph.D., Mathematical Sciences, University of Montana, 2013**

Dissertation: *Peripherally-Multiplicative Spectral Preservers Between Function
Algebras*.

**B.A., Mathematics, Humboldt State University, 2004**

## Publications

- Cadieux, J. M., Pyhala, S. L., & Johnson, J. V. (2023). Pediatric Walking
  Speed Normal Reference Values in a Local Population. *Pediatric Physical
  Therapy*, 35(3), 314-320. Led the statistical analysis.
- Johnson, J. V., & Tonev, T. (2012). Spectral Conditions for Composition
  Operators on Algebras of Functions. *Communications in Mathematics and
  Applications*, 3(1).

## Service

U.S. Peace Corps, Republic of South Africa, 2005-2007; MathCounts coaching;
Economic Development Council, Homer, Alaska, 2020-2022.
