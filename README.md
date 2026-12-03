# Playwright Automation Learning

A hands-on UI automation testing project using **Playwright** and **TypeScript**. This project demonstrates practical Software QA Automation skills through test scenario design, browser automation, assertions, and test reporting.

## Tech Stack

- **Playwright**: Browser automation and end-to-end testing
- **TypeScript**: Programming language
- **Node.js & npm**: Runtime and package management
- **Git & GitHub**: Version control and project hosting

## Project Structure

```text
playwright-automation-learning/
├── tests/
│   ├── example.spec.ts
│   └── login.spec.ts
├── .gitignore
├── AGENTS.md
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Ahmad-Adhar/playwright-automation-learning.git
```

Navigate to the project directory:

```bash
cd playwright-automation-learning
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npm test
```

Run tests using Chromium:

```bash
npm run test:chromium
```

Open Playwright UI mode:

```bash
npm run test:ui
```

Generate TypeScript type checking:

```bash
npm run typecheck
```

View the HTML test report:

```bash
npm run report
```

## Current Test Coverage

| Test Case | Description | Status |
|---|---|---|
| TC-LOGIN-01 | Login with valid credentials | Implemented |

### Application Under Test

[SauceDemo](https://www.saucedemo.com/)

The application is used as a practice environment for learning UI automation testing.

## Testing Approach

This project focuses on:

- Positive and negative test scenarios
- UI element identification and locators
- User interaction automation
- Assertions and expected results
- Test execution and reporting
- TypeScript fundamentals for test automation

## Learning Objectives

- Build practical Playwright automation skills.
- Write readable and maintainable test scripts.
- Understand browser automation and locator strategies.
- Apply QA testing principles to automated test scenarios.
- Develop a foundation for scalable automation frameworks.

## Author

Software QA Engineer | Manual Testing | Automation Testing | Mobile Testing | AI-assisted QA

---

*This is a learning project and will be continuously improved as new automation concepts and test scenarios are introduced.*
