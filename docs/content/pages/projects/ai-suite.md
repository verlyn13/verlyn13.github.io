---
id: page_ai-suite
type: page
source_file: projects/ai-suite.html
source_selector: main
route: /projects/ai-suite.html
content_hash: 1cfe60a0b1e2515c30faf11047665c57ab91624129c3bcd8c086baec30ce06c6
html_hash: e8f776b4d1aa5012e8dc636ed38b0e37d8f3e5223944f6c0f9ee086e462277b9
normalizer_version: 1
sync_direction: html_to_markdown
protected_fields: [id, type, source_file, source_selector, normalizer_version]
---

# AI Suite

How I check the work of coding agents

December 2026 · Python, TypeScript, SQL and shell · Private source, used by one person

I built AI Suite to supervise coding agents, account for each attempt and compare models on the same tasks. I designed the workflows, set the acceptance criteria and reviewed agent-assisted development alongside my work as a mathematics professor.

For a supervised job, I choose a code revision and a verification command. The suite saves the patch, test outcome and model usage separately. That lets me rerun a corrected grader on the same code without paying for another generation, and account for a run that produced no code.

## The grader failed before the tests ran

A grader marked two proposed repairs as failures. I replayed the grading command and traced the problem to an import error. Once the grader could load the code, both original repairs passed unchanged.

I then ran the same four tests on all seven saved repairs, which came from four models.

| Input to the grader | Result across four tests |
| --- | --- |
| Seven saved repairs | All four passed for every repair |
| Deliberately broken control | All four failed |

A separate attempt failed during extraction and produced no testable file.

I didn’t rank the models. The control showed that these tests could catch a specific bug, but they couldn’t tell the repairs apart. Now, before requesting another repair, I check that the grader can accept a known solution and reject a known fault.

## The cost of a second attempt

I asked a coding agent to write a Python validator for request logs. On its first attempt, the model used its entire writing turn for reasoning. The provider recorded usage, but there was no file to review.

I made the brief more specific and allowed a longer response. The next attempt produced a module that passed 61 cases, including checks for malformed inputs and duplicate request fingerprints.

| Attempt | Paid calls | Result |
| --- | --- | --- |
| First | 2 | No file to review |
| Second | 3 | Validator passed 61 cases |

Five paid calls produced one working module. I recalculated the charges for those calls and one separate request from the reported usage and applicable rates, and all six matched the suite’s records. I didn’t check them against provider invoices.

## Engineering decisions

- **One job at a time.** Interactive coding and supervised jobs share an accounting layer. The queue trades throughput for simpler recovery.
- **Money is reserved first.** The suite checks permissions and reserves funds before sending a request. It calculates the charge from reported usage and flags incomplete records for review.
- **Retries are safe.** If a reply is lost, I can look up the batch. An identical submission returns that batch, and different inputs under the same identifier are rejected.
- **Recovery was tested.** In an isolated test after a partial write, the system rejected a conflicting retry. The original verdict survived an identical retry and two restarts.
- **Releases can be undone.** I check the running service and its usage report together after a release, and keep the previous version available.

## Limits

One person runs this, and it hasn’t been tested with a team. The examples are small and don’t say which model is better. The [evaluation method](https://github.com/jefahnierocks/eval-lab-methodology) is public and uses synthetic examples.
