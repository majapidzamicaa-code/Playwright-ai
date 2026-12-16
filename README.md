
# Playwright & AI-Assisted Test Automation

## Project Overview

This portfolio project demonstrates a practical approach to modern software quality assurance, combining traditional test automation with AI-assisted test planning, generation, and maintenance.

The project covers UI testing, API testing, end-to-end business scenarios, reusable test architecture, and CI/CD integration using Playwright and TypeScript.

A key focus is combining AI capabilities with human QA expertise to improve test coverage, maintainability, and reliability.

## Technology Stack

| Technology                   | Purpose                                       |
| ---------------------------- | --------------------------------------------- |
| Playwright                   | UI and API test automation                    |
| TypeScript                   | Type-safe test development                    |
| Node.js & npm                | Runtime and dependency management             |
| Git & GitHub                 | Version control                               |
| GitHub Copilot               | AI-assisted test development                  |
| Model Context Protocol (MCP) | AI interaction with browser and testing tools |
| Playwright Test Agents       | Test planning, generation, and healing        |
| Jenkins                      | CI/CD pipeline                                |
| GitHub Actions               | Automated test execution                      |
| Allure                       | Test reporting                                |
| Playwright HTML Report       | Test results and failure analysis             |
| dotenv                       | Environment configuration                     |

## Test Coverage

The project includes a selected CI suite of 25 automated tests covering the following areas.

### UI and End-to-End Testing

- Positive and negative login scenarios
- Product selection and shopping cart validation
- Checkout and order confirmation
- Product price validation
- Password masking
- Keyboard interactions
- Browser navigation and logout behavior

### API Testing

- Successful authentication
- Invalid authentication
- HTTP status code validation
- Response body validation
- Order creation through API requests
- API and UI integration testing
- Authentication using an API-generated token

### Data-Driven Testing

- External JSON test data
- Parameterized product scenarios
- Reusable test logic
- Environment-specific configuration

### Additional Playwright Practice

The repository also includes practical examples covering:

- CSS, XPath, and built-in Playwright locators
- Forms, checkboxes, and radio buttons
- Dynamic dropdowns
- Mouse interactions
- Browser dialogs
- Tables
- Test annotations and fixtures

## Framework Architecture

The framework follows the Page Object Model (POM) design pattern to separate test scenarios from page-specific implementation details.

The main objectives are:

- Reusable page objects
- Separation of test logic and test data
- Readable and maintainable test scenarios
- Reduced code duplication
- Reliable assertions
- Centralized environment configuration

## Project Structure

| Directory / File               | Description                                  |
| ------------------------------ | -------------------------------------------- |
| `pages/`                     | Reusable Page Object classes                 |
| `tests/`                     | UI, API, and end-to-end test scenarios       |
| `tests/practice-test-login/` | AI-assisted login test suite                 |
| `testdata/`                  | JSON test data and environment configuration |
| `test-plan/`                 | Test planning documentation                  |
| `utils/`                     | Shared utility functions                     |
| `.github/agents/`            | Playwright AI Test Agent definitions         |
| `.github/workflows/`         | GitHub Actions configuration                 |
| `.vscode/`                   | MCP configuration                            |
| `Typescript-practice/`       | TypeScript learning exercises                |
| `playwright.config.ts`       | Playwright configuration                     |
| `Jenkinsfile`                | Jenkins pipeline definition                  |

## AI-Assisted Testing

One of the main objectives of this project is to explore how AI agents can support the software testing lifecycle.

The project uses GitHub Copilot, MCP, and specialized Playwright Test Agents.

### Planner Agent

- Explores the application through browser interaction
- Identifies relevant test scenarios
- Generates structured test plans
- Supports positive, negative, boundary, and exploratory testing

### Generator Agent

- Converts reviewed test scenarios into executable Playwright tests
- Reuses existing Page Objects
- Generates test assertions
- Supports structured and maintainable test implementation

### Healer Agent

- Investigates failed automated tests
- Analyzes locators and application behavior
- Suggests corrections to test implementation
- Supports test maintenance and debugging

### Human QA Oversight

AI-generated results are reviewed before being accepted into the test framework.

The QA review focuses on:

- Test coverage and business relevance
- Correctness of expected results
- Locator reliability
- Test data management
- Code maintainability
- Distinguishing application defects from automation defects

AI agents should not automatically weaken assertions, change expected business behavior, or skip failing tests simply to achieve a passing result.

## AI-Assisted Testing Workflow

```mermaid
flowchart TD
    A[Requirements and Application Analysis] --> B[AI Planner Agent]
    B --> C[Human QA Review]
    C --> D[AI Generator Agent]
    D --> E[Code Review]
    E --> F[Test Execution]
    F --> G{Test Passed?}
    G -->|Yes| H[CI/CD Pipeline]
    G -->|No| I[Failure Analysis]
    I --> J[AI Healer Agent]
    J --> K[Human Review and Approval]
    K --> F
    H --> L[Test Reports]
```

## Applications Under Test

The project uses publicly available demo applications:

- [Rahul Shetty Academy – E-commerce](https://rahulshettyacademy.com/client)
- [SauceDemo](https://www.saucedemo.com/)
- [Practice Test Automation](https://practicetestautomation.com/practice-test-login/)

These applications are used for educational and portfolio purposes.

## Installation

Clone the repository:

```bash
git clone https://github.com/majapidzamicaa-code/Playwright-ai.git
cd Playwright-ai
```

Install dependencies:

```bash
npm ci
```

Install the Chromium browser:

```bash
npx playwright install chromium
```

## Running Tests

### TypeScript Validation

```bash
npm run typecheck
```

### Selected CI Test Suite

```bash
npm run test:ci
```

### QA Environment

```bash
ENV=qa npm run test:ci
```

### Sequential Execution

```bash
npm run test:ci -- --workers=1
```

### All Playwright Tests

```bash
npx playwright test
```

### Headed Mode

```bash
npx playwright test --headed
```

### Playwright UI Mode

```bash
npx playwright test --ui
```

## Environment Configuration

The framework supports environment-specific configuration through external environment files.

Available configurations:

- QA
- Staging
- Production

The configurations demonstrate environment management using public demo applications rather than separate production infrastructure.

## CI/CD Integration

The project includes a Jenkins pipeline and GitHub Actions workflow configuration.

The automated testing workflow includes:

- Source code checkout
- Dependency installation
- Browser installation
- Automated test execution
- Test result collection
- Report and artifact publishing

## Test Reporting and Debugging

### Playwright HTML Report

```bash
npx playwright show-report
```

### Allure Report

```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

The framework supports failure analysis using:

- Screenshots
- Video recordings
- Playwright traces
- Error messages
- Test execution reports

## Current Validation Status

- TypeScript validation: passed
- Selected CI test suite: 25 tests
- Latest local execution: 24 passed, 1 failed
- The e-commerce end-to-end scenario has passed independently but has shown intermittent failure during full-suite execution.

Further investigation is required to determine whether the intermittent failure is related to synchronization, shared test data, or another application dependency.

## Key Skills Demonstrated

- Software Quality Assurance
- Test Automation
- UI and API Testing
- End-to-End Testing
- Test Design
- Page Object Model
- Data-Driven Testing
- Test Failure Analysis
- AI-Assisted Testing
- Agentic QA Workflows
- Human Oversight of AI-Generated Tests
- CI/CD Integration
- Test Reporting

## Future Improvements

- Improve test isolation and execution stability
- Extend negative API test coverage
- Introduce additional browser configurations
- Expand AI-assisted exploratory testing
- Evaluate AI-generated test quality using defined QA criteria

## Author

**Marija Jovanovic**

QA Professional | Test Management | Software Testing | AI-Assisted Testing

ISTQB Certified Tester – Foundation Level
ISTQB Certified Tester – Advanced Level Test Manager

This project combines professional QA experience with practical training in modern test automation and AI-assisted software testing.
