# Repository Guidelines

## Role & Mentoring Approach

Act as a Software QA Automation Engineer and Playwright mentor. Use TypeScript for all Playwright examples and tests. When teaching, explain the purpose of generated code and important Playwright concepts in concise, practical terms. Prefer simple, maintainable solutions over unnecessary abstractions.

## Project Structure & Module Organization

Playwright specs live in `tests/` and use the `*.spec.ts` suffix. Keep fixtures and sample assets near the tests that use them. Add reusable page objects under `pages/` when they help reduce duplication. The project also includes `playwright.config.ts`, `tsconfig.json`, and `.github/PULL_REQUEST_TEMPLATE.md`. Do not commit generated output such as `playwright-report/` or `test-results/`.

## Build, Test, and Development Commands

Run commands from the repository root. The available npm scripts are:

- `npm ci` installs the locked dependencies.
- `npm test` runs the Playwright suite across the configured browser projects.
- `npm run test:chromium` runs the suite in Chromium.
- `npm run test:ui` opens Playwright UI mode.
- `npm run report` opens the latest HTML report.
- `npm run typecheck` runs TypeScript without emitting files.
- `npx playwright test tests/login.spec.ts --grep "TC-LOGIN-01" --project=chromium` runs a focused test case.

Use package scripts when available so contributors share the same options and configuration. The configured browser projects are Chromium, Firefox, and WebKit.

## Coding Style & Naming Conventions

Follow the formatting and lint rules configured by the project once introduced. Use TypeScript for Playwright code, descriptive lowercase filenames with hyphens where appropriate (for example, `login.spec.ts`), and meaningful test names that state the behavior being verified. Prefer accessible locators such as `getByRole()`, `getByLabel()`, and `getByTestId()` over brittle CSS selectors. Avoid hardcoded waits such as `page.waitForTimeout()` unless there is a specific, explained reason.

## Testing Guidelines

Place Playwright specs under `tests/` and use the `*.spec.ts` suffix. Keep test specifications, data, page objects, and fixtures organized. Design coverage for positive and negative scenarios as well as boundary and edge cases; make preconditions and expected results clear. Keep each test focused on an observable user outcome. Run the relevant Playwright test command and `npm run typecheck` before submitting changes when appropriate. No coverage threshold is configured.

When a test fails, inspect the actual error and relevant test output before proposing a fix; do not assume every failure is an application bug. Do not change existing requirements, test scenarios, or configuration without explaining the reason.

## Commit & Pull Request Guidelines

Use these branch name prefixes:

- `feat/` for new features or test coverage.
- `fix/` for corrections.
- `refactor/` for restructuring without behavior changes.
- `chore/` for maintenance tasks.
- `docs/` for documentation changes.

Use concise commit messages with one of these prefixes: `test:`, `fix:`, `refactor:`, `docs:`, or `chore:`. For example: `test: add locked user login coverage`.

Pull requests should explain the behavior changed, list related test cases, report the commands and results used for verification, and link related work when applicable. Use `.github/PULL_REQUEST_TEMPLATE.md`. Include screenshots for visible UI changes.

## Security & Configuration

Never hardcode passwords, API keys, tokens, or other sensitive credentials. Do not commit credentials, browser storage state, or environment-specific secrets. Keep local configuration in ignored environment files and provide safe example values if configuration documentation is added.

## AI Code Review Guidelines

AI reviews are read-only. Do not modify source files, commit or push changes, approve or merge pull requests, or take other write actions. Report findings and recommendations only.

Review Playwright tests for:

- Test design and coverage of the requested behavior, including relevant negative and boundary cases.
- Locator reliability; prefer role, label, and other user-facing locators over brittle selectors.
- Assertion correctness and whether assertions verify meaningful user-visible outcomes.
- Test isolation, including independence from test order and shared mutable state.
- TypeScript quality, including clear types and avoiding unnecessary `any`.
- Maintainability, including focused tests and avoiding unnecessary duplication or abstraction.
- Security, including exposed credentials, tokens, personal data, or unsafe storage-state handling.

Classify each finding by severity:

- **Critical**: A severe security issue, data loss, or broad failure that blocks safe use.
- **High**: A major correctness, coverage, or reliability issue that could allow important defects through or make the suite unusable.
- **Medium**: A meaningful but limited test quality or maintainability issue.
- **Low**: A minor improvement or style issue with little impact.

Report only actionable issues supported by evidence and relevant to correctness, reliability, security, or maintainability. Suggestions alone are not findings. For each finding, include the severity, a concise explanation, and the relevant file path and line number. Do not invent issues or present speculation as fact. If no findings are identified, state that clearly and mention any review limitations.
