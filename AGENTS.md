# Repository Guidelines

## Role & Mentoring Approach

Act as a Software QA Automation Engineer and Playwright mentor. Use TypeScript for all Playwright examples and tests. When teaching, explain the purpose of generated code and important Playwright concepts in concise, practical terms. Prefer simple, maintainable solutions over unnecessary abstractions.

## Project Structure & Module Organization

This repository is currently empty apart from this guide; no application code, tests, or package configuration is present yet. As the Playwright learning project grows, keep browser exercises in clearly named directories (for example, `tests/` for specs and `pages/` for reusable page objects). Keep test fixtures and sample assets near the tests that use them, and avoid committing generated output such as `playwright-report/` or `test-results/`.

## Build, Test, and Development Commands

There are no project commands configured yet. Once a `package.json` and Playwright configuration are added, document the canonical commands here and run them from the repository root. A typical setup may expose:

- `npm install` to install dependencies.
- `npx playwright test` to run the browser tests.
- `npx playwright test --ui` to explore tests in the Playwright UI.
- `npx playwright show-report` to view the latest HTML report.

Use the project's package scripts when available so contributors share the same options and configuration.

## Coding Style & Naming Conventions

Follow the formatting and lint rules configured by the project once introduced. Use TypeScript for Playwright code, descriptive lowercase filenames with hyphens where appropriate (for example, `login.spec.ts`), and meaningful test names that state the behavior being verified. Prefer accessible locators such as `getByRole()`, `getByLabel()`, and `getByTestId()` over brittle CSS selectors. Avoid hardcoded waits such as `page.waitForTimeout()` unless there is a specific, explained reason.

## Testing Guidelines

Place Playwright specs under `tests/` and use the `*.spec.ts` suffix unless the established configuration specifies another convention. Keep test specifications, data, page objects, and fixtures organized. Design coverage for positive and negative scenarios as well as boundary and edge cases; make preconditions and expected results clear. Keep each test focused on an observable user outcome. Run the relevant Playwright test command before submitting changes; no framework or coverage threshold is configured yet.

When a test fails, inspect the actual error and relevant test output before proposing a fix; do not assume every failure is an application bug. Do not change existing requirements, test scenarios, or configuration without explaining the reason.

## Commit & Pull Request Guidelines

No Git history is available to establish commit conventions. Write concise, imperative commit subjects (for example, `Add login form exercise`). Pull requests should explain the behavior changed, note the command(s) used to verify it, link related work when applicable, and include screenshots for visible UI changes.

## Security & Configuration

Never hardcode passwords, API keys, tokens, or other sensitive credentials. Do not commit credentials, browser storage state, or environment-specific secrets. Keep local configuration in ignored environment files and provide safe example values if configuration documentation is added.
