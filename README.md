# IT23601710 - Tamil Transliteration Test Suite

## 📋 Project Overview

This project contains automated end-to-end tests for the **Tamil Transliteration** web application ([tamil.changathi.com](https://tamil.changathi.com/)). The test suite validates the transliteration functionality that converts Romanized Tamil (Thanglish) text into Tamil script.

## 🎯 Test Coverage

The test suite includes comprehensive test cases covering:

| Category | Description |
|----------|-------------|
| **Positive Functional Tests** | Valid inputs across different domains |
| **Daily Usage** | Common everyday phrases and expressions |
| **Greetings** | Formal and informal greetings |
| **Mixed Language** | Thanglish combined with English words |
| **Slang** | Colloquial Tamil expressions |
| **Special Characters** | Punctuation and numbers handling |
| **Variable Lengths** | Short (≤30), Medium (31-299), and Long (≥300) inputs |

## 🛠️ Tech Stack

- **Test Framework**: [Playwright](https://playwright.dev/) - Modern end-to-end testing
- **Language**: TypeScript
- **Runtime**: Node.js

## 📦 Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

## 🚀 Getting Started

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/kokulguna-git/IT23601710.git
   cd IT23601710
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

### Running Tests

Run all tests:
```bash
npx playwright test
```

Run tests in headed mode (with browser visible):
```bash
npx playwright test --headed
```

Run a specific test file:
```bash
npx playwright test tests/IT23601710.spec.ts
```

Run tests with UI mode:
```bash
npx playwright test --ui
```

### View Test Report

After running tests, view the HTML report:
```bash
npx playwright show-report
```

## 📁 Project Structure

```
IT23601710/
├── tests/
│   └── IT23601710.spec.ts    # Main test specification file
├── playwright.config.ts       # Playwright configuration
├── package.json              # Project dependencies
├── tsconfig.json             # TypeScript configuration
└── README.md                 # This file
```

## 📝 Test Naming Convention

Tests follow this naming pattern:
```
{Type}_{Category}_{ID} - {Description} - {Length Category}
```

Example: `Pos_Fun_0001 - Simple greeting phrase - Short length`

## 👤 Author

**Student ID**: IT23601710

## 📄 License

This project is for educational purposes as part of coursework assessment.

---

*Built with ❤️ using Playwright and TypeScript*
