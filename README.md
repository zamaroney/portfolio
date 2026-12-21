# Zachary Maroney | SDET & QA Automation Engineer

Personal portfolio website showcasing my experience in Software Development Engineering in Test (SDET), QA Automation, test strategy, and software quality engineering.

**Live Website:** [zachary-maroney-portfolio.zamaroney.workers.dev](https://zachary-maroney-portfolio.zamaroney.workers.dev)

---

## About

I'm a Software Engineering professional specializing in QA Automation and Software Development Engineering in Test.

My professional experience includes developing Java-based automation frameworks, performing API and cross-platform testing, improving test coverage, investigating defects, and supporting production releases.

This portfolio highlights my professional experience, technical skills, testing methodologies, and approach to software quality.

## Technologies

### Frontend

- React
- JavaScript
- HTML5
- CSS3
- Vite

### Testing & Automation

- Playwright
- Automated UI Testing
- Responsive Testing
- End-to-End Testing

### CI/CD & Deployment

- GitHub Actions
- Cloudflare Workers
- Git
- npm

## Features

- Responsive portfolio design for desktop and mobile.
- Professional experience and career background.
- Technical skills and testing expertise.
- Education and certifications.
- Contact information.
- Automated browser testing with Playwright.

## Automated Testing

Playwright is used to validate the portfolio's functionality and user experience.

Current automated test coverage includes:

- Homepage title and hero content.
- Navigation functionality.
- Mobile navigation behavior.
- Professional experience content.
- Technical skills.
- Education and certifications.
- Contact links.
- Visibility of portfolio sections.

Run the automated tests locally:

```bash
npx playwright test
```

View the Playwright HTML report:

```bash
npx playwright show-report
```

## CI/CD Pipeline

GitHub Actions automates the build, testing, and deployment process.

The pipeline performs the following steps:

1. Checks out the repository.
2. Installs Node.js dependencies.
3. Installs Playwright browsers.
4. Builds the React application.
5. Executes automated Playwright tests.
6. Uploads the Playwright test report.
7. Deploys the production build to Cloudflare Workers when changes are pushed to `main`.

### Deployment Workflow

```text
Feature Branch
      |
      v
Pull Request
      |
      v
GitHub Actions
      |
      v
Build Application
      |
      v
Run Playwright Tests
      |
      v
Merge into Main
      |
      v
GitHub Actions
      |
      v
Cloudflare Workers Deployment
```

Cloudflare deployment credentials are stored securely as GitHub repository secrets:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

## Running Locally

### Prerequisites

- Node.js 22 or later
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <YOUR_REPOSITORY_URL>
```

Navigate into the project:

```bash
cd zachary-maroney-portfolio
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install chromium
```

Start the development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

### Available Commands

| Command                      | Description                      |
| ---------------------------- | -------------------------------- |
| `npm run dev`                | Start the development server     |
| `npm run build`              | Build the production application |
| `npm run preview`            | Preview the production build     |
| `npm run lint`               | Run code linting                 |
| `npx playwright test`        | Execute automated tests          |
| `npx playwright show-report` | View the test report             |

## Deployment

The application is hosted using **Cloudflare Workers Static Assets**.

Production deployments are automated through GitHub Actions and occur when changes are pushed to the `main` branch, provided the deployment workflow's build and test steps succeed.

## Author

**Zachary Maroney**

SDET | QA Automation Engineer

[Portfolio Website](https://zachary-maroney-portfolio.zamaroney.workers.dev)

---

_Built with React, tested with Playwright, and deployed through GitHub Actions and Cloudflare Workers._
