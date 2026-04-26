# SDET-AI-Course

Hands-on beginner-to-interview-ready repository for an SDET + AI Automation Engineer journey in 3 months.

## Source of truth

Primary source: `SDET_AI_Automation_full_roadmap.pdf`

Rules used in this repo:
- PDF decides what to learn.
- Repo decides how to learn it.
- Notes stay short, practical, and interview-focused.

## How this repo is organized

Each top-level module is a practical repo module mapped back to one or more PDF modules.

1. `01-foundation-and-computer-basics` -> PDF Modules 0-1
2. `02-programming-fundamentals` -> PDF Module 2
3. `03-web-fundamentals` -> PDF Module 3
4. `04-testing-fundamentals` -> PDF Module 4
5. `05-selenium` -> PDF Module 5
6. `06-playwright` -> PDF Module 5
7. `07-api-testing` -> PDF Module 6
8. `08-database-sql-data-validation` -> PDF Module 7
9. `09-git-linux-ci-cd` -> PDF Module 8
10. `10-framework-architecture` -> PDF Module 9
11. `11-ai-foundations` -> PDF Modules 10-11
12. `12-llm-testing` -> PDF Modules 12-15
13. `13-cloud-reliability-security` -> PDF Modules 16-17
14. `14-interview-prep` -> PDF Module 18
15. `15-projects-and-learning-loop` -> PDF Modules 19-20

## Module file pattern

Most modules use:

```text
module-name/
  README.md
  00-overview.md
  01-topic.md
  02-topic.md
  exercises.md
  cheatsheet.md
  interview-questions.md
  implementation/   # only when needed
```

## Learning style

Each topic note is intentionally short, but complete enough for a beginner:
1. What it is
2. Why it matters
3. How it works
4. How I use it
5. Small examples
6. Quick practice
7. Common mistakes
8. Where used in SDET/AI

Rule:
- short does not mean shallow
- beginner-friendly does not mean missing detail
- every topic should remove confusion, not create it

## Current progress

- Repo scaffold created
- Tracker system created
- `01-foundation-and-computer-basics` fully authored
- `02-programming-fundamentals` fully authored
- `03-web-fundamentals` fully authored with notes, exercises, cheatsheet, interview questions, and a small static demo
- `04-testing-fundamentals` fully authored with testing mindset notes, exercises, interview prep, and sample QA artifacts
- `05-selenium` and `06-playwright` are fully authored
- `07-api-testing` onward are scaffolded for next passes

## Branch strategy

Suggested branch names:
- `module/foundation-computer-basics`
- `module/programming-fundamentals`
- `module/web-fundamentals`
- `module/testing-fundamentals`
- `module/selenium`
- `module/playwright`
- `module/api-testing`
- `module/llm-testing`

## Commit style

Examples:
- `feat(module): add foundation and computer basics notes`
- `feat(module): add python basics notes`
- `docs(module): update cheatsheet`
- `chore(repo): update tracker`
