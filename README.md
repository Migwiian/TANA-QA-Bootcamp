# Tana QA Bootcamp — Test Automation & QA Engineering

Repository documenting manual testing, exploratory notes, TypeScript fundamentals, and Playwright end-to-end UI and API test automation completed during the Tana QA Engineering Bootcamp.

---

## Repository Structure

```text
Tana_QA_Bootcamp/
├── src/
│   └── ts-basics/          # TypeScript fundamentals practice drills (types, tuples, functions, objects, unions)
├── tests/                  # Playwright UI & API test specs (Page Object Model, role-based locators)
├── pages/                  # Page Object Model (POM) classes
├── week-1-capstone/        # Demoblaze guest cart (DB-101) & checkout (DB-102) test plan & defect logs
├── week2_capstone/         # Week 2 Toolshop QA capstone deliverables
├── Postman-testing/        # API collection exports and negative test cases
├── playwright.config.ts    # Playwright test runner configuration
├── package.json            # Node.js dependencies and scripts
└── tsconfig.json           # TypeScript compiler configuration
```

---

## Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm**

---

## Setup & Execution

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd Tana_QA_Bootcamp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

4. **Run the Playwright test suite:**
   ```bash
   npx playwright test
   ```

5. **Run tests in UI mode or view the HTML report:**
   ```bash
   npx playwright test --ui
   npx playwright show-report
   ```

### Environment Configuration
`playwright.config.ts` hardcodes `baseURL` directly to the Toolshop `with-bugs` target environment and does not load `.env` variables. No `.env` file setup is required.

---

## Test Design & Coverage Highlights

- **Architecture:** Page Object Model (POM) separating page selectors/actions from test assertions.
- **Locators & Assertions:** Built with resilient role-based locators (`getByRole`, `getByLabel`) and web-first auto-waiting assertions (`expect(locator).toBeVisible()`) to prevent race conditions.
- **UI & API Coverage:** Covers product search/filtering flows, authentication/login validation, and API status/payload validation (including negative edge cases and defect documentation for mismatched error responses).
- **Optional Cucumber Scenario:** Not completed (omitted from the current submission in favor of native Playwright + TypeScript coverage).
