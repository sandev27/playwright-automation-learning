# Playwright Automation Learning

A hands-on UI test automation project using **Playwright, TypeScript and JavaScript**, developed as part of my journey from manual QA testing into test automation.

## Project Overview

This repository demonstrates my practical learning and experimentation with Playwright for web application testing.

It includes hands-on exercises covering element locators, assertions, auto-waiting, browser interactions, UI components and test debugging.

## Technologies Used

- Playwright Test
- TypeScript
- JavaScript
- Node.js and npm
- Git and GitHub
- Visual Studio Code
- Playwright Inspector and Trace Viewer

## Test Scenarios

- **Login Testing:** Practising successful login validation using SauceDemo.
- **Page Validation:** Verifying page titles and URLs.
- **Shopping Cart Testing:** Practising product selection and cart verification.
- **Form Testing:** Interacting with input fields, buttons and form elements.
- **Locators:** Exploring CSS selectors, text, roles, labels, placeholders and test IDs.
- **Assertions:** Validating element visibility, text content and input values.
- **Auto-Waiting:** Understanding Playwright's automatic waiting behaviour and timeouts.
- **Codegen:** Generating and executing automated tests using Playwright Codegen.
- **UI Components:** Practising input fields, radio buttons, checkboxes, dropdowns, tooltips and dialog boxes.
- **Web Tables:** Practising interactions with table elements (Part 1).
- **Cross-Browser Testing:** Running tests using Chromium, Firefox and WebKit.
- **Debugging:** Using Playwright Inspector, Trace Viewer and HTML reports to investigate test failures.

## Practice Test Files

| Test File                  | Description                                      |
| -------------------------- | ------------------------------------------------ |
| `first_test.spec.ts`       | Locators, assertions and element interactions    |
| `auto-waiting.spec.ts`     | Auto-waiting and timeout practice                |
| `codegen-practice.spec.ts` | Automated tests generated using Codegen          |
| `ui-components.spec.ts`    | UI component interaction and validation practice |

## Applications Used

- [SauceDemo](https://www.saucedemo.com/)
- [Bondar Academy Playground](https://playground.bondaracademy.com/)

## Running the Tests

Install the dependencies:

```bash
npm install
npx playwright install
```

Run all tests:

```bash
npx playwright test
```

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

Run a specific test file:

```bash
npx playwright test tests/ui-components.spec.ts --project=chromium
```

View the HTML test report:

```bash
npx playwright show-report
```

Run tests in debug mode:

```bash
npx playwright test --debug
```

## Current Progress

- [x] Playwright project setup
- [x] Basic UI automation scripts
- [x] Locators and form interactions
- [x] Assertions and validations
- [x] Auto-waiting and timeouts
- [x] Playwright Codegen
- [x] Input fields
- [x] Radio buttons
- [x] Checkboxes
- [x] Lists and dropdowns
- [x] Tooltips
- [x] Dialog boxes
- [x] Web Tables (Part 1)
- [x] Cross-browser test execution
- [x] HTML test reporting
- [x] Playwright Inspector and Trace Viewer
- [x] Git and GitHub integration
- [x] UI Components module completed
- [x] Web Tables and Datepicker
- [x] 11 UI component tests passing in Chromium
- [x] Debugging and fixing locator issues
- [ ] Page Object Model (POM)
- [ ] Data-driven testing
- [ ] GitHub Actions CI/CD integration

## Learning Goals

My goal is to strengthen my automation testing skills by:

- Developing reliable and maintainable automated test scripts.
- Applying the Page Object Model design pattern.
- Creating reusable test components.
- Improving debugging and test failure analysis.
- Learning data-driven testing techniques.
- Integrating automated tests into CI/CD workflows.

This is an ongoing learning project, and I will continue updating the repository as I develop new skills.
