# E-Commerce Automation Framework

A robust end-to-end test automation suite for the SauceDemo application, engineered using **TypeScript** and **Playwright**.

This project demonstrates scalable test automation practices including Page Object Model (POM) architecture, data-driven testing, visual regression handling, and network resilience strategies.

## Key Features

- **Page Object Model (POM)**: Encapsulated logic for Login, Inventory, Cart, and Checkout pages to ensure code reusability and maintainability.
- **Resilient Locators**: Implementation of robust selector strategies (e.g., `data-test` attributes) to minimize test flakiness.
- **Advanced Verification**: Functional assertions combined with visual regression testing to ensure UI integrity across different environments.
- **Network Resilience**: Configured with smart wait strategies (`domcontentloaded`) and automatic retries to handle network instability.

## Technical Stack

- **Framework**: Playwright
- **Language**: TypeScript
- **Assertion Library**: Jest/Expect
- **Reporting**: Playwright HTML Reporter

## Setup and Execution

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation
Clone the repository and install dependencies:

```bash
npm install
npx playwright install
```

### Running Tests

Execute the full regression suite in headless mode:

```bash
npx playwright test
```

Execute tests with visible browser (headed mode) for debugging:

```bash
npx playwright test --headed
```

Generate and view the HTML test report:

```bash
npx playwright show-report
```

## Project Structure

```text
playwright-demo/
├── pages/              # POM Classes (Encapsulated Page Logic)
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/              # Test Specifications
│   ├── login.spec.ts   # Authentication Scenarios
│   └── purchase.spec.ts # E2E Purchase Workflows
├── playwright.config.ts # Framework Configuration
└── tsconfig.json       # TypeScript Configuration
```
