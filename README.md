# Playwright Automation Learning

[![Playwright CI Tests](https://github.com/sandev27/playwright-automation-learning/actions/workflows/playwright.yml/badge.svg)](https://github.com/sandev27/playwright-automation-learning/actions)

A hands-on UI and REST API test automation project using **Playwright and TypeScript**, developed as part of my transition from manual QA testing into test automation.

## Project Overview

This repository demonstrates my hands-on learning in UI and REST API automation using Playwright, including browser interactions, reusable page objects, HTTP requests, assertions, debugging and CI/CD integration with GitHub Actions.


## Technologies Used

- Playwright Test
- TypeScript and JavaScript
- Node.js and npm
- Git and GitHub
- GitHub Actions (CI/CD)
- Visual Studio Code
- Playwright Inspector
- Trace Viewer and HTML Reports
- Page Object Model (POM)
- REST API Testing using Playwright
- HTTP GET Requests and Status Code Validation

## Test Scenarios

- **Login Testing:** Validating login functionality using SauceDemo.
- **Page Validation:** Verifying page titles and URLs.
- **Shopping Cart Testing:** Product selection and cart verification.
- **Form Testing:** Interacting with input fields, buttons and form elements.
- **Locators:** CSS selectors, text, roles, labels, placeholders and test IDs.
- **Assertions:** Validating element visibility, text content and input values.
- **Auto-Waiting:** Exploring automatic waiting behaviour and timeouts.
- **Codegen:** Generating and executing tests using Playwright Codegen.
- **UI Components:** Input fields, radio buttons, checkboxes, dropdowns, tooltips and dialog boxes.
- **Web Tables:** Interacting with table elements.
- **Datepicker:** Automating date selection.
- **Page Object Model:** Organising page interactions into reusable classes.
- **Cross-Browser Testing:** Practising browser configuration and test execution.
- **Debugging:** Using Playwright Inspector, Trace Viewer and HTML reports.
- **API Testing:** Sending HTTP GET requests to the Conduit API and validating response status codes.

## Page Object Model (POM)

Implemented the Page Object Model design pattern to organise test automation code and improve maintainability.

The framework includes:

- `navigation-page.ts` - Navigation between application pages.
- `form-layouts-page.ts` - Form interaction methods.
- `datepicker-page.ts` - Datepicker interaction methods.
- `page-manager.ts` - Centralised access to page objects.
- `helper-base.ts` - Shared page helper functionality.
- `test-step-decorator.ts` - Reusable test-step decorator.

The POM approach separates test scenarios from page-specific interactions, making tests easier to read, maintain and reuse.

## Practice Test Files

| Test File                        | Description                                   |
| -------------------------------- | --------------------------------------------- |
| `first_test.spec.ts`             | Locators, assertions and element interactions |
| `auto-waiting.spec.ts`           | Auto-waiting and timeout practice             |
| `codegen-practice.spec.ts`       | Tests generated using Codegen                 |
| `ui-components.spec.ts`          | UI component interaction and validation       |
| `test-with-page-objects.spec.ts` | Page Object Model implementation              |
| `login.spec.ts`                  | Login automation                              |
| `cart.spec.ts`                   | Shopping cart automation                      |
| `api-tags.spec.ts`               | REST API GET request and response validation  |

## CI/CD Integration - GitHub Actions

Implemented a GitHub Actions workflow to automatically execute Playwright tests when changes are pushed to the `main` branch or submitted through a pull request.

The pipeline performs the following steps:

1. Checks out the repository.
2. Configures Node.js.
3. Installs project dependencies.
4. Installs Playwright Chromium and required browser dependencies.
5. Executes the UI component tests in headless Chromium.
6. Uploads the Playwright HTML report as a workflow artifact.

**CI/CD Status:** Automated Playwright UI tests run on GitHub Actions. The latest workflow result is displayed in the status badge above.
[View GitHub Actions workflow](https://github.com/sandev27/playwright-automation-learning/actions)

## Applications Used

- [SauceDemo](https://www.saucedemo.com/)
- [Bondar Academy Playground](https://playground.bondaracademy.com/)

## Running the Tests

Install dependencies:

```bash
npm ci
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

Run UI component tests:

```bash
npx playwright test tests/ui-components.spec.ts --project=chromium
```

Run Page Object Model tests:

```bash
npx playwright test tests/test-with-page-objects.spec.ts --project=chromium
```
Run API tests:

```bash
npx playwright test tests/api-tags.spec.ts --project=chromium
View the HTML report:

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
- [x] UI component testing
- [x] Web tables and datepicker
- [x] HTML reporting
- [x] Playwright Inspector and Trace Viewer
- [x] Git and GitHub integration
- [x] Page Object Model (POM)
- [x] PageManager and reusable page classes
- [x] Reusable test-step helpers
- [x] GitHub Actions CI/CD integration
- [x] Successful Chromium test execution in CI
- [x] Basic API testing using Playwright
- [x] GET requests and HTTP status code validation
- [ ] POST, PUT and DELETE API automation
- [ ] API response body and schema validation

## Learning Goals

My goal is to strengthen my automation testing skills by:

- Developing reliable and maintainable automated tests.
- Applying reusable automation design patterns.
- Improving debugging and test failure analysis.
- Learning data-driven testing techniques.
- Expanding API testing knowledge.
- Building practical experience with CI/CD workflows.

This is an ongoing learning project that I will continue improving as I develop my automation testing skills.
